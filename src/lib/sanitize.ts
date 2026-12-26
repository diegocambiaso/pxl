import { marked } from 'marked';
import type { Submission } from '../types';

marked.setOptions({
  breaks: true,
  gfm: true,
});

const ALLOWED_ELEMENTS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'br',
  'strong',
  'b',
  'em',
  'i',
  'del',
  'a',
  'ul',
  'ol',
  'li',
  'blockquote',
  'pre',
  'code',
  'hr',
];

const ALLOWED_ATTRIBUTES = ['href', 'title'];

let domPurifyPromise: Promise<typeof import('dompurify')['default']> | null = null;

function loadDOMPurify() {
  domPurifyPromise ??= import('dompurify').then((mod) => mod.default ?? (mod as unknown as typeof import('dompurify')['default']));
  return domPurifyPromise;
}

export function isSafeHttpUrl(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    return u.protocol === 'https:' || u.protocol === 'http:' || u.protocol === 'mailto:';
  } catch {
    return false;
  }
}

export function isSafeHttpsUrl(raw: string): boolean {
  try {
    const u = new URL(raw.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

export function renderMarkdownRawHtml(markdown: string): string {
  const result = marked.parse(markdown || '');
  return typeof result === 'string' ? result : '';
}

export async function safeSetHTML(el: HTMLElement, rawHtml: string): Promise<void> {
  if ('setHTML' in Element.prototype) {
    (el as unknown as { setHTML: (h: string, opts: unknown) => void }).setHTML(rawHtml, {
      sanitizer: {
        elements: ALLOWED_ELEMENTS,
        attributes: ALLOWED_ATTRIBUTES,
      },
    });
  } else {
    const DOMPurify = await loadDOMPurify();
    el.innerHTML = DOMPurify.sanitize(rawHtml, {
      ALLOWED_TAGS: [...ALLOWED_ELEMENTS, '#text'],
      ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
      ALLOW_ARIA_ATTR: false,
      ALLOW_DATA_ATTR: false,
      KEEP_CONTENT: false,
    });
  }

  // Harden rendered anchor links
  el.querySelectorAll('a').forEach((anchor) => {
    const href = anchor.getAttribute('href') || '';
    if (!isSafeHttpUrl(href)) {
      anchor.removeAttribute('href');
    } else {
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  });
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sanitizeInlineHtmlForExport(raw: string): string {
  return raw
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/\son\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/href\s*=\s*(["'])\s*javascript:[^"']*\1/gi, 'href="#"');
}

export function exportWordPressGutenbergHtml(sub: Submission): string {
  const lines: string[] = [];
  if (sub.excerpt.trim()) {
    lines.push('<!-- wp:paragraph {"className":"px-excerpt"} -->');
    lines.push(`<p class="px-excerpt"><strong>${escapeHtml(sub.excerpt.trim())}</strong></p>`);
    lines.push('<!-- /wp:paragraph -->', '');
  }

  const tokens = marked.lexer(sub.bodyMarkdown || '');
  for (const token of tokens) {
    if (token.type === 'heading') {
      const level = Math.min(Math.max(token.depth || 2, 2), 4);
      const rendered = sanitizeInlineHtmlForExport(marked.parseInline(token.text) as string);
      lines.push(`<!-- wp:heading {"level":${level}} -->`);
      lines.push(`<h${level} class="wp-block-heading">${rendered}</h${level}>`);
      lines.push('<!-- /wp:heading -->', '');
    } else if (token.type === 'paragraph') {
      const rendered = sanitizeInlineHtmlForExport(marked.parseInline(token.text) as string);
      lines.push('<!-- wp:paragraph -->');
      lines.push(`<p>${rendered}</p>`);
      lines.push('<!-- /wp:paragraph -->', '');
    } else if (token.type === 'blockquote') {
      const inner = sanitizeInlineHtmlForExport(marked.parse(token.text) as string);
      lines.push('<!-- wp:quote -->');
      lines.push(`<blockquote class="wp-block-quote">${inner}</blockquote>`);
      lines.push('<!-- /wp:quote -->', '');
    } else if (token.type === 'list') {
      const tag = token.ordered ? 'ol' : 'ul';
      const items = token.items
        .map((item: { text: string }) => `<li>${sanitizeInlineHtmlForExport(marked.parseInline(item.text) as string)}</li>`)
        .join('');
      lines.push(`<!-- wp:list${token.ordered ? ' {"ordered":true}' : ''} -->`);
      lines.push(`<${tag}>${items}</${tag}>`);
      lines.push('<!-- /wp:list -->', '');
    } else if (token.type === 'code') {
      lines.push('<!-- wp:code -->');
      lines.push(`<pre class="wp-block-code"><code>${escapeHtml(token.text)}</code></pre>`);
      lines.push('<!-- /wp:code -->', '');
    } else if (token.type === 'hr') {
      lines.push('<!-- wp:separator -->');
      lines.push('<hr class="wp-block-separator has-alpha-channel-opacity"/>');
      lines.push('<!-- /wp:separator -->', '');
    }
  }

  const isCommercial = sub.submissionType === 'sponsored' || sub.submissionType === 'advertising';
  const expLang = sub.contentLanguage || 'es';
  const expCopy =
    expLang === 'it'
      ? {
          materials: 'Materiali e fonti',
          sponsored: `Contenuto sponsorizzato realizzato in collaborazione con ${sub.brandOrClient || sub.ownerName}.`,
          aiSynthetic:
            'Avviso IA: Questo contenuto include risorse visive o multimediali generate o modificate con IA, soggette a verifica editoriale.',
          aiAssisted:
            'Avviso IA: Sono stati utilizzati strumenti di IA come supporto; tutti i dati e i testi sono stati rivisti e verificati da esseri umani.',
        }
      : expLang === 'en'
        ? {
            materials: 'Materials & sources',
            sponsored: `Sponsored content produced in collaboration with ${sub.brandOrClient || sub.ownerName}.`,
            aiSynthetic:
              'AI notice: This piece includes visual or multimedia assets generated or substantially modified with AI, subject to editorial review.',
            aiAssisted:
              'AI notice: Generative AI tools were used as editorial support; all facts and copy were reviewed and verified by humans.',
          }
        : {
            materials: 'Materiales y fuentes',
            sponsored: `Contenido patrocinado elaborado en colaboración con ${sub.brandOrClient || sub.ownerName}.`,
            aiSynthetic:
              'Aviso de IA: Esta pieza incluye recursos visuales o multimedia generados o modificados con IA, sujetos a verificación editorial.',
            aiAssisted:
              'Aviso de IA: Se utilizaron herramientas de IA como apoyo y todo el contenido fue revisado y verificado por humanos.',
          };

  if (sub.externalLinks.length > 0) {
    lines.push('<!-- wp:heading {"level":3} -->');
    lines.push(`<h3 class="wp-block-heading">${expCopy.materials}</h3>`);
    lines.push('<!-- /wp:heading -->');
    const relAttr = isCommercial ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
    const items = sub.externalLinks
      .filter((l) => isSafeHttpsUrl(l.url))
      .map(
        (l) =>
          `<li><a href="${escapeHtml(l.url)}" target="_blank" rel="${relAttr}">${escapeHtml(l.label)}</a> (${escapeHtml(l.kind)})</li>`,
      )
      .join('');
    lines.push('<!-- wp:list -->');
    lines.push(`<ul>${items}</ul>`);
    lines.push('<!-- /wp:list -->', '');
  }

  if (sub.submissionType === 'sponsored') {
    lines.push('<!-- wp:paragraph {"className":"px-disclosure-sponsored"} -->');
    lines.push(`<p class="px-disclosure-sponsored"><em>${escapeHtml(expCopy.sponsored)}</em></p>`);
    lines.push('<!-- /wp:paragraph -->', '');
  }

  if (sub.aiDisclosure !== 'none') {
    const label =
      sub.aiDisclosure === 'includes_synthetic_media'
        ? expCopy.aiSynthetic
        : expCopy.aiAssisted;
    const extra = sub.aiDisclosureDetails ? ` ${escapeHtml(sub.aiDisclosureDetails)}` : '';
    lines.push('<!-- wp:paragraph {"className":"px-disclosure-ai"} -->');
    lines.push(`<p class="px-disclosure-ai"><em>${label}${extra}</em></p>`);
    lines.push('<!-- /wp:paragraph -->', '');
  }

  return lines.join('\n').trim();
}

export function exportMarkdownWithFrontmatter(sub: Submission): string {
  const quoteYaml = (s: string) => `"${(s || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, ' ')}"`;
  const frontmatter = [
    '---',
    `title: ${quoteYaml(sub.title)}`,
    `excerpt: ${quoteYaml(sub.excerpt)}`,
    `author: ${quoteYaml(sub.ownerName)}`,
    `email: ${quoteYaml(sub.ownerEmail)}`,
    `track: ${sub.track}`,
    `type: ${sub.submissionType}`,
    `modality: ${sub.modality}`,
    `category: ${quoteYaml(sub.category)}`,
    `language: ${sub.contentLanguage}`,
    `target_editions: [${sub.targetEditions.map(quoteYaml).join(', ')}]`,
    `allow_cross_edition_translation: ${sub.allowCrossEditionTranslation}`,
    `brand_or_client: ${quoteYaml(sub.brandOrClient || '')}`,
    `embargo: ${sub.hasEmbargo ? quoteYaml(`${sub.embargoDateTime || ''} [${sub.embargoTimezone || 'UTC'}]`) : 'false'}`,
    `ai_disclosure: ${sub.aiDisclosure}`,
    `ai_disclosure_details: ${quoteYaml(sub.aiDisclosureDetails || '')}`,
    `tags: [${sub.tags.map(quoteYaml).join(', ')}]`,
    `status: ${sub.status}`,
    '---',
    '',
  ];
  const linksSection =
    sub.externalLinks.length > 0
      ? [
          '',
          '---',
          '### External Links / Material',
          ...sub.externalLinks.map((l) => `- [${l.label}](${l.url}) (${l.kind})`),
        ]
      : [];
  return [...frontmatter, sub.bodyMarkdown || '', ...linksSection].join('\n');
}

export function slugifyFilename(title: string, ext: string): string {
  const base = (title || 'pixelco-submission')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return `${base || 'pixelco-submission'}.${ext}`;
}
