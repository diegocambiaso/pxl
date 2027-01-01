import express from 'express';
import dns from 'node:dns/promises';
import net from 'node:net';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ALLOWED_PROVIDERS = new Set(['slack', 'discord', 'telegram', 'generic']);
const ALLOWED_EVENTS = new Set(['submission_created', 'status_changed', 'comment_added']);

let firebaseConfig = {
  projectId: process.env.GOOGLE_CLOUD_PROJECT || '',
  firestoreDatabaseId: 'pixelco-portal-db',
};
try {
  const cfgPath = path.join(__dirname, 'firebase-applet-config.json');
  if (fs.existsSync(cfgPath)) {
    firebaseConfig = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  }
} catch (err) {
  console.warn('Could not load firebase-applet-config.json:', err.message);
}

let adminAuth = null;
let adminDb = null;
try {
  const app = getApps().length
    ? getApps()[0]
    : initializeApp({ projectId: firebaseConfig.projectId || undefined });
  adminAuth = getAuth(app);
  adminDb = getFirestore(app, firebaseConfig.firestoreDatabaseId || 'pixelco-portal-db');
} catch (err) {
  console.warn('Firebase Admin initialization warning:', err.message);
}

function isPrivateIp(ip) {
  if (net.isIPv4(ip)) {
    const parts = ip.split('.').map(Number);
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a === 169 && b === 254) return true; // link-local / metadata
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 192 && b === 0) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true; // multicast / reserved
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === '::' || lower === '::1') return true;
    if (lower.startsWith('fc') || lower.startsWith('fd')) return true; // ULA
    if (lower.startsWith('fe80') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
      return true; // link-local
    }
    if (lower.startsWith('ff')) return true; // multicast
    if (lower.startsWith('::ffff:')) {
      const mapped = lower.slice(7);
      if (net.isIPv4(mapped)) return isPrivateIp(mapped);
      const hexParts = mapped.split(':');
      if (hexParts.length === 2) {
        const hi = parseInt(hexParts[0], 16);
        const lo = parseInt(hexParts[1], 16);
        if (!Number.isNaN(hi) && !Number.isNaN(lo)) {
          const ipv4 = `${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`;
          return isPrivateIp(ipv4);
        }
      }
      return true;
    }
    return false;
  }
  return true;
}

async function validateWebhookUrl(rawUrl) {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    throw new Error('Webhook URL is required.');
  }
  if (rawUrl.length > 1024) {
    throw new Error('Webhook URL is too long.');
  }
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error('Invalid webhook URL format.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Webhook URL must use HTTPS.');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Webhook URL must not include embedded credentials.');
  }
  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    !host ||
    host === 'localhost' ||
    host === 'metadata.google.internal' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    throw new Error('Webhook host is not allowed.');
  }
  if (net.isIP(host)) {
    if (isPrivateIp(host)) {
      throw new Error('Webhook IP address is not allowed.');
    }
    return parsed.toString();
  }
  let addresses;
  try {
    addresses = await dns.lookup(host, { all: true });
  } catch {
    throw new Error('Webhook hostname could not be resolved.');
  }
  if (!addresses || addresses.length === 0) {
    throw new Error('Webhook hostname resolved to no addresses.');
  }
  for (const entry of addresses) {
    if (isPrivateIp(entry.address)) {
      throw new Error('Webhook resolves to a restricted network address.');
    }
  }
  return parsed.toString();
}

function sanitizeText(value, maxLen = 280) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLen);
}

function formatWebhookPayload(provider, messageObj, telegramChatId) {
  const { headline, lines } = messageObj;
  const plainText = [headline, ...lines].join('\n');
  if (provider === 'slack') {
    return {
      text: plainText,
      blocks: [
        { type: 'section', text: { type: 'mrkdwn', text: `*${headline}*\n${lines.join('\n')}` } },
      ],
    };
  }
  if (provider === 'discord') {
    return {
      content: `**${headline}**\n${lines.join('\n')}`.slice(0, 1950),
    };
  }
  if (provider === 'telegram') {
    const body = { text: plainText.slice(0, 4000) };
    if (telegramChatId) body.chat_id = String(telegramChatId).trim();
    return body;
  }
  return {
    event: messageObj.eventType,
    headline,
    details: messageObj.details,
    timestamp: new Date().toISOString(),
    text: plainText,
  };
}

async function dispatchWebhook(config, messageObj) {
  const safeUrl = await validateWebhookUrl(config.webhookUrl);
  const provider = ALLOWED_PROVIDERS.has(config.provider) ? config.provider : 'generic';
  const payload = formatWebhookPayload(provider, messageObj, config.telegramChatId);

  const response = await fetch(safeUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
    redirect: 'error',
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) {
    throw new Error(`Webhook responded with HTTP ${response.status}`);
  }
  return { status: response.status };
}

async function verifyCaller(req, res) {
  if (!adminAuth || !adminDb) {
    res.status(503).json({ error: 'Server authentication service unavailable.' });
    return null;
  }
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Missing Authorization bearer token.' });
    return null;
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken) {
    res.status(401).json({ error: 'Empty bearer token.' });
    return null;
  }
  let decoded;
  try {
    decoded = await adminAuth.verifyIdToken(idToken);
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
    return null;
  }
  const emailLower = (decoded.email || '').toLowerCase();
  const emailVerified = decoded.email_verified === true;
  // Super admin identified by a custom claim set with scripts/set-super-admin.mjs (no email in code).
  const isBootstrapAdmin = emailVerified && decoded.superAdmin === true;

  let isEditor = isBootstrapAdmin;
  let isAdmin = isBootstrapAdmin;
  let scopes = isBootstrapAdmin ? ['all'] : [];

  if (emailVerified && emailLower && !isBootstrapAdmin) {
    try {
      const editorSnap = await adminDb.collection('editors').doc(emailLower).get();
      if (editorSnap.exists) {
        const data = editorSnap.data() || {};
        isEditor = true;
        scopes = Array.isArray(data.scopes) ? data.scopes : [];
        isAdmin = data.role === 'admin' && scopes.includes('all');
      }
    } catch (err) {
      console.error('Failed to look up editor record:', err.message);
      res.status(503).json({ error: 'Unable to verify editorial permissions right now.' });
      return null;
    }
  }

  return {
    uid: decoded.uid,
    email: emailLower,
    emailVerified,
    name: decoded.name || emailLower || 'Pixelco user',
    isEditor,
    isAdmin,
    scopes,
  };
}

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/admin/webhooks', async (req, res) => {
  const caller = await verifyCaller(req, res);
  if (!caller) return;
  if (!caller.isAdmin) {
    res.status(403).json({ error: 'Administrator access required.' });
    return;
  }
  try {
    const snap = await adminDb.collection('adminConfig').doc('webhooks').get();
    if (!snap.exists) {
      res.json({
        enabled: false,
        provider: 'slack',
        webhookUrl: '',
        telegramChatId: '',
        events: {
          submissionCreated: true,
          statusChanged: true,
          commentAdded: true,
        },
      });
      return;
    }
    const data = snap.data() || {};
    res.json({
      enabled: Boolean(data.enabled),
      provider: ALLOWED_PROVIDERS.has(data.provider) ? data.provider : 'slack',
      webhookUrl: typeof data.webhookUrl === 'string' ? data.webhookUrl : '',
      telegramChatId: typeof data.telegramChatId === 'string' ? data.telegramChatId : '',
      events: {
        submissionCreated: data.events?.submissionCreated !== false,
        statusChanged: data.events?.statusChanged !== false,
        commentAdded: data.events?.commentAdded !== false,
      },
      updatedBy: data.updatedBy || '',
      updatedAt: data.updatedAt || '',
    });
  } catch (err) {
    console.error('GET /api/admin/webhooks error:', err.message);
    res.status(503).json({ error: 'Could not read webhook settings.' });
  }
});

app.put('/api/admin/webhooks', async (req, res) => {
  const caller = await verifyCaller(req, res);
  if (!caller) return;
  if (!caller.isAdmin) {
    res.status(403).json({ error: 'Administrator access required.' });
    return;
  }
  const body = req.body || {};
  const enabled = Boolean(body.enabled);
  const provider = ALLOWED_PROVIDERS.has(body.provider) ? body.provider : null;
  if (!provider) {
    res.status(400).json({ error: 'Invalid webhook provider.' });
    return;
  }
  const telegramChatId = sanitizeText(body.telegramChatId || '', 128);
  let webhookUrl = typeof body.webhookUrl === 'string' ? body.webhookUrl.trim() : '';

  if (enabled || webhookUrl) {
    try {
      webhookUrl = await validateWebhookUrl(webhookUrl);
    } catch (err) {
      res.status(400).json({ error: err.message });
      return;
    }
  }

  const nextConfig = {
    enabled,
    provider,
    webhookUrl,
    telegramChatId,
    events: {
      submissionCreated: body.events?.submissionCreated !== false,
      statusChanged: body.events?.statusChanged !== false,
      commentAdded: body.events?.commentAdded !== false,
    },
    updatedBy: caller.email,
    updatedAt: new Date().toISOString(),
  };

  try {
    await adminDb.collection('adminConfig').doc('webhooks').set(nextConfig);
    res.json(nextConfig);
  } catch (err) {
    console.error('PUT /api/admin/webhooks error:', err.message);
    res.status(503).json({ error: 'Could not save webhook settings.' });
  }
});

app.post('/api/admin/webhooks/test', async (req, res) => {
  const caller = await verifyCaller(req, res);
  if (!caller) return;
  if (!caller.isAdmin) {
    res.status(403).json({ error: 'Administrator access required.' });
    return;
  }
  try {
    const body = req.body || {};
    let config;
    if (body.webhookUrl) {
      config = {
        provider: ALLOWED_PROVIDERS.has(body.provider) ? body.provider : 'generic',
        webhookUrl: String(body.webhookUrl).trim(),
        telegramChatId: sanitizeText(body.telegramChatId || '', 128),
      };
    } else {
      const snap = await adminDb.collection('adminConfig').doc('webhooks').get();
      if (!snap.exists || !snap.data()?.webhookUrl) {
        res.status(400).json({ error: 'No webhook URL configured yet.' });
        return;
      }
      config = snap.data();
    }

    const result = await dispatchWebhook(config, {
      eventType: 'test',
      headline: 'Pixelco · Prueba de webhook editorial',
      lines: [
        `Enviado por: ${sanitizeText(caller.email, 120)}`,
        'Ediciones conectadas: pixelcoblog.com · pixelco.it',
        'La integración de alertas está funcionando correctamente.',
      ],
      details: {
        actor: caller.email,
        editions: ['pixelcoblog.com', 'pixelco.it'],
      },
    });
    res.json({ ok: true, status: result.status });
  } catch (err) {
    res.status(400).json({ error: err.message || 'Webhook delivery failed.' });
  }
});

app.post('/api/webhooks/notify', async (req, res) => {
  const caller = await verifyCaller(req, res);
  if (!caller) return;

  const eventType = String(req.body?.eventType || '');
  const submissionId = String(req.body?.submissionId || '').trim();
  if (!ALLOWED_EVENTS.has(eventType) || !/^[a-zA-Z0-9_-]{1,128}$/.test(submissionId)) {
    res.status(400).json({ error: 'Invalid eventType or submissionId.' });
    return;
  }
  if (!caller.emailVerified) {
    res.status(403).json({ error: 'Verified email required.' });
    return;
  }

  try {
    const subSnap = await adminDb.collection('submissions').doc(submissionId).get();
    if (!subSnap.exists) {
      res.status(404).json({ error: 'Submission not found.' });
      return;
    }
    const sub = subSnap.data() || {};
    const subEditions = Array.isArray(sub.targetEditions) ? sub.targetEditions : [];
    const subIsCommercial =
      sub.submissionType === 'sponsored' || sub.submissionType === 'advertising';
    const editorInScope =
      caller.isEditor &&
      (caller.scopes.includes('all') ||
        (caller.scopes.includes('es') && subEditions.includes('pixelcoblog.com')) ||
        (caller.scopes.includes('it') && subEditions.includes('pixelco.it')) ||
        (caller.scopes.includes('commercial') && subIsCommercial));
    if (sub.ownerId !== caller.uid && !editorInScope) {
      res.status(403).json({ error: 'Forbidden.' });
      return;
    }
    if (eventType === 'status_changed' && !editorInScope) {
      res.status(403).json({ error: 'Editorial access required for status_changed.' });
      return;
    }

    const cfgSnap = await adminDb.collection('adminConfig').doc('webhooks').get();
    if (!cfgSnap.exists) {
      res.json({ dispatched: false, reason: 'not_configured' });
      return;
    }
    const cfg = cfgSnap.data() || {};
    if (!cfg.enabled || !cfg.webhookUrl) {
      res.json({ dispatched: false, reason: 'disabled' });
      return;
    }
    const eventEnabled =
      (eventType === 'submission_created' && cfg.events?.submissionCreated !== false) ||
      (eventType === 'status_changed' && cfg.events?.statusChanged !== false) ||
      (eventType === 'comment_added' && cfg.events?.commentAdded !== false);
    if (!eventEnabled) {
      res.json({ dispatched: false, reason: 'event_disabled' });
      return;
    }

    const labelMap = {
      submission_created: 'Nuevo envío recibido',
      status_changed: 'Estado actualizado',
      comment_added: 'Nuevo comentario',
    };
    const editions = Array.isArray(sub.targetEditions) ? sub.targetEditions.join(', ') : '';
    const lines = [
      `Título: ${sanitizeText(sub.title, 200)}`,
      `Canal: ${sanitizeText(sub.track, 40)} · Tipo: ${sanitizeText(sub.submissionType, 40)} · Estado: ${sanitizeText(sub.status, 40)}`,
      `Edición(es): ${sanitizeText(editions, 80)}`,
    ];
    if (sub.brandOrClient) {
      lines.push(`Marca / Cliente: ${sanitizeText(sub.brandOrClient, 120)}`);
    }
    if (sub.hasEmbargo && sub.embargoDateTime) {
      lines.push(`EMBARGO: ${sanitizeText(sub.embargoDateTime, 40)} (${sanitizeText(sub.embargoTimezone || 'UTC', 60)})`);
    }
    lines.push(`Autor / Actor: ${sanitizeText(caller.name, 100)}`);

    await dispatchWebhook(cfg, {
      eventType,
      headline: `Pixelco · ${labelMap[eventType]}`,
      lines,
      details: {
        submissionId,
        title: sub.title,
        track: sub.track,
        submissionType: sub.submissionType,
        status: sub.status,
        targetEditions: sub.targetEditions || [],
        hasEmbargo: Boolean(sub.hasEmbargo),
        embargoInstantIso: sub.embargoInstantIso || null,
      },
    });
    res.json({ dispatched: true });
  } catch (err) {
    console.error('POST /api/webhooks/notify error:', err.message);
    res.json({ dispatched: false, reason: 'delivery_error' });
  }
});

const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath, { maxAge: '1h' }));

app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    res.status(404).json({ error: 'Not found' });
    return;
  }
  const indexHtml = path.join(distPath, 'index.html');
  if (fs.existsSync(indexHtml)) {
    res.sendFile(indexHtml);
  } else {
    res.status(503).send('Application build not found.');
  }
});

const port = Number(process.env.PORT) || 8080;
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
app.listen(port, host, () => {
  console.log(`Pixelco portal server running at http://localhost:${port}`);
});
