import { useRef, useState } from 'react';
import { Bold, Eye, Heading2, Italic, Link2, List, PenLine, Quote } from 'lucide-react';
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
            className={`px-md-tool-btn ${tab === 'write' ? 'is-active' : ''}`}
            onClick={() => setTab('write')}
            aria-pressed={tab === 'write'}
          >
            <PenLine size={16} strokeWidth={1.5} aria-hidden="true" />
            {writeLabel}
          </button>
          <button
            type="button"
            className={`px-md-tool-btn ${tab === 'preview' ? 'is-active' : ''}`}
            onClick={() => setTab('preview')}
            aria-pressed={tab === 'preview'}
          >
            <Eye size={16} strokeWidth={1.5} aria-hidden="true" />
            {previewLabel}
          </button>
          {tab === 'write' && (
            <>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Heading"
                aria-label="Heading"
                onClick={() => insertWrap('\n## ', '\n', 'Subtítulo')}
              >
                <Heading2 size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Bold"
                aria-label="Bold"
                onClick={() => insertWrap('**', '**', 'texto')}
              >
                <Bold size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Italic"
                aria-label="Italic"
                onClick={() => insertWrap('*', '*', 'texto')}
              >
                <Italic size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Quote"
                aria-label="Quote"
                onClick={() => insertWrap('\n> ', '\n', 'Cita editorial')}
              >
                <Quote size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="List"
                aria-label="List"
                onClick={() => insertWrap('\n- ', '\n', 'Elemento')}
              >
                <List size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="px-md-tool-btn"
                title="Link"
                aria-label="Link"
                onClick={() => insertWrap('[', '](https://)', 'fuente')}
              >
                <Link2 size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
        <span className="px-hint px-mono">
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
        <div className="px-md-preview">
          {value.trim() ? <SafeHtml markdown={value} /> : <p className="px-muted">—</p>}
        </div>
      )}
    </div>
  );
}
