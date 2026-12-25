import { useEffect, useRef } from 'react';
import { renderMarkdownRawHtml, safeSetHTML } from '../lib/sanitize';

export function SafeHtml({ markdown }: { markdown: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let active = true;
    const raw = renderMarkdownRawHtml(markdown);
    void safeSetHTML(el, raw).then(() => {
      if (!active && ref.current) {
        // noop; next effect updates
      }
    });
    return () => {
      active = false;
    };
  }, [markdown]);

  return <div ref={ref} className="px-prose" />;
}
