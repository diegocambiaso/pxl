import { useRef, useState } from 'react';
import { Eye, PenLine } from 'lucide-react';
import { SafeHtml } from './SafeHtml';

interface MarkdownEditorProps {
  id: string;
  value: string;
  onChange: (next: string) => void;
  required?: boolean;
  maxLength?: number;
  writeLabel: string;
  previewLabel: string;
  wordsLabel: string;
  errorId?: string;
  describedBy?: string;
  placeholder?: string;
}

export function MarkdownEditor({
  id,
  value,
  onChange,
  required,
  maxLength = 50000,
  writeLabel,
  previewLabel,
  wordsLabel,
  errorId,
  describedBy,
  placeholder,
}: MarkdownEditorProps) {
  const [tab, setTab] = useState<'write' | 'preview'>('write');
  const taRef = useRef<HTMLTextAreaElement>(null);

  const insertWrap = (before: string, after = '', fallback = '') => {
    const el = taRef.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const selected = value.slice(start, end) || fallback;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next.slice(0, maxLength));
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + before.length + selected.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <div>
      <div className="px-md-toolbar">
        <div className="px-md-tools">
          <button
            type="button"
            className="px-md-tool-btn"
            onClick={() => setTab('write')}
            aria-pressed={tab === 'write'}
            style={{
              background: tab === 'write' ? 'var(--px-tint)' : 'transparent',
              borderColor: tab === 'write' ? 'var(--px-accent)' : 'transparent',
            }}
          >
            <PenLine size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} aria-hidden="true" />
            {writeLabel}
          </button>
          <button
            type="button"
            className="px-md-tool-btn"
            onClick={() => setTab('preview')}
            aria-pressed={tab === 'preview'}
            style={{
              background: tab === 'preview' ? 'var(--px-tint)' : 'transparent',
              borderColor: tab === 'preview' ? 'var(--px-accent)' : 'transparent',
            }}
          >
            <Eye size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} aria-hidden="true" />
            {previewLabel}
          </button>
          {tab === 'write' && (
            <>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Heading"
                onClick={() => insertWrap('\n## ', '\n', 'Subtítulo')}
              >
                H2
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Bold"
                onClick={() => insertWrap('**', '**', 'texto')}
              >
                B
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Italic"
                onClick={() => insertWrap('*', '*', 'texto')}
              >
                <em>I</em>
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Quote"
                onClick={() => insertWrap('\n> ', '\n', 'Cita editorial')}
              >
                “”
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="List"
                onClick={() => insertWrap('\n- ', '\n', 'Elemento')}
              >
                • List
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Link"
                onClick={() => insertWrap('[', '](https://)', 'fuente')}
              >
                Link
              </button>
            </>
          )}
        </div>
        <span className="px-hint">
          {wordCount} {wordsLabel} · {value.length}/{maxLength}
        </span>
      </div>

      {tab === 'write' ? (
        <textarea
          ref={taRef}
          id={id}
          className="px-textarea px-md-textarea"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          maxLength={maxLength}
          placeholder={placeholder}
          aria-describedby={describedBy}
          data-error={errorId}
        />
      ) : (
        <div
          className="px-card-subtle"
          style={{
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
            minHeight: 260,
            borderColor: 'var(--px-border-strong)',
          }}
        >
          {value.trim() ? <SafeHtml markdown={value} /> : <p className="px-muted">—</p>}
        </div>
      )}
    </div>
  );
}
