// Modern Web Guidance :user-invalid + ARIA live announcement synchronization

export function attachAriaValidationSync(root: HTMLElement = document.body): () => void {
  const linkError = (el: HTMLElement, shown: boolean) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.className = 'visually-hidden';
  document.body.appendChild(announcer);

  let announceTimer: number | undefined;
  let announcedField: Element | null = null;
  const flagged = new WeakSet<Element>();
  const announced = new WeakSet<Element>();
  const dirtyMap = new WeakMap<Element, { interacted: boolean; blurred: boolean }>();
  const nativeSupported = typeof CSS !== 'undefined' && CSS.supports?.('selector(:user-invalid)');

  const spokenText = (node: Element): string => {
    const copy = node.cloneNode(true) as Element;
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label')}: `);
    });
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
  };

  const announceError = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const errId = el.dataset.error;
    if (!errId) return;
    const error = document.getElementById(errId);
    if (!error) return;
    const labelEl = el.labels?.[0];
    const label = labelEl ? `${spokenText(labelEl)}: ` : '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const isFieldInvalid = (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement): boolean => {
    if (nativeSupported) {
      return el.matches(':user-invalid');
    }
    const st = dirtyMap.get(el);
    if (!st || !st.blurred || !st.interacted) return false;
    return !el.validity.valid;
  };

  const syncAria = (target: EventTarget | null, announce = false) => {
    const el = target as HTMLElement | null;
    if (!el || !el.matches?.('input, select, textarea')) return;
    const field = el as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    const invalid = isFieldInvalid(field);
    if (!nativeSupported) {
      const st = dirtyMap.get(field);
      if (st?.blurred && st?.interacted) {
        field.classList.toggle('user-invalid-fallback', !field.validity.valid);
        field.classList.toggle('user-valid-fallback', field.validity.valid);
      }
    }
    if (invalid) {
      if (announce && !announced.has(field)) {
        announceError(field);
        announced.add(field);
      }
      field.setAttribute('aria-invalid', 'true');
      linkError(field, true);
      flagged.add(field);
    } else if (flagged.has(field) || field.getAttribute('aria-invalid') !== 'true') {
      field.setAttribute('aria-invalid', 'false');
      linkError(field, false);
      flagged.delete(field);
      announced.delete(field);
      if (announcedField === field) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  root.querySelectorAll('input, select, textarea').forEach((el) => syncAria(el));

  const onBlur = (e: Event) => {
    const el = e.target as Element;
    if (!nativeSupported && el?.matches?.('input, select, textarea')) {
      const st = dirtyMap.get(el) || { interacted: false, blurred: false };
      st.blurred = true;
      dirtyMap.set(el, st);
    }
    syncAria(e.target, true);
  };

  const onInput = (e: Event) => {
    const el = e.target as Element;
    if (!nativeSupported && el?.matches?.('input, select, textarea')) {
      const st = dirtyMap.get(el) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyMap.set(el, st);
    }
    if ((el as HTMLElement)?.hasAttribute?.('aria-invalid')) syncAria(e.target);
  };

  const onChange = (e: Event) => {
    const el = e.target as Element;
    if (!nativeSupported && el?.matches?.('input, select, textarea')) {
      const st = dirtyMap.get(el) || { interacted: false, blurred: false };
      st.interacted = true;
      dirtyMap.set(el, st);
    }
    syncAria(e.target, true);
  };

  const onInvalid = (e: Event) => {
    const el = e.target as Element;
    if (!nativeSupported && el?.matches?.('input, select, textarea')) {
      dirtyMap.set(el, { interacted: true, blurred: true });
    }
    announced.add(el);
    syncAria(e.target);
  };

  root.addEventListener('blur', onBlur, true);
  root.addEventListener('input', onInput);
  root.addEventListener('change', onChange, true);
  root.addEventListener('invalid', onInvalid, true);

  return () => {
    window.clearTimeout(announceTimer);
    announcer.remove();
    root.removeEventListener('blur', onBlur, true);
    root.removeEventListener('input', onInput);
    root.removeEventListener('change', onChange, true);
    root.removeEventListener('invalid', onInvalid, true);
  };
}
