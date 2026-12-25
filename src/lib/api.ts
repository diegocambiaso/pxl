import { auth } from './firebase';
import type { WebhookConfig } from '../types';

async function authHeaders(): Promise<HeadersInit> {
  const user = auth.currentUser;
  if (!user) throw new Error('Not authenticated');
  const token = await user.getIdToken();
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function triggerWebhookNotify(
  eventType: 'submission_created' | 'status_changed' | 'comment_added',
  submissionId: string,
): Promise<void> {
  try {
    const headers = await authHeaders();
    await fetch('/api/webhooks/notify', {
      method: 'POST',
      headers,
      body: JSON.stringify({ eventType, submissionId }),
    });
  } catch (err) {
    console.warn('Webhook notification request skipped:', err);
  }
}

export async function fetchWebhookConfig(): Promise<WebhookConfig> {
  const headers = await authHeaders();
  const res = await fetch('/api/admin/webhooks', { headers });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function saveWebhookConfig(config: WebhookConfig): Promise<WebhookConfig> {
  const headers = await authHeaders();
  const res = await fetch('/api/admin/webhooks', {
    method: 'PUT',
    headers,
    body: JSON.stringify(config),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function testWebhookConfig(payload: {
  provider: WebhookConfig['provider'];
  webhookUrl: string;
  telegramChatId: string;
}): Promise<{ ok: boolean; status?: number }> {
  const headers = await authHeaders();
  const res = await fetch('/api/admin/webhooks/test', {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.error || `HTTP ${res.status}`);
  }
  return body;
}
