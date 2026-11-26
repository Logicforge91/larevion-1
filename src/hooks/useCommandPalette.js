import { useCallback, useEffect, useRef, useState } from 'react';

export function useCommandPalette() {
  const [open, setOpen] = useState(false);
  const returnFocusRef = useRef(null);

  const restoreFocus = useCallback(() => {
    const target = returnFocusRef.current;
    returnFocusRef.current = null;
    if (typeof HTMLElement !== 'undefined' && target instanceof HTMLElement && target.isConnected) {
      window.requestAnimationFrame(() => target.focus({ preventScroll: true }));
    }
  }, []);

  const openCommandPalette = useCallback(() => {
    if (!open && typeof document !== 'undefined') returnFocusRef.current = document.activeElement;
    setOpen(true);
  }, [open]);

  const closeCommandPalette = useCallback(() => {
    setOpen(false);
    restoreFocus();
  }, [restoreFocus]);

  useEffect(() => {
    const handleShortcut = (event) => {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return;

      const target = event.target;
      const isEditing = target instanceof HTMLElement && (
        target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)
      );
      if (isEditing && !open) return;

      event.preventDefault();
      if (open) closeCommandPalette();
      else openCommandPalette();
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape' && open) {
        event.preventDefault();
        closeCommandPalette();
      }
    };

    window.addEventListener('keydown', handleShortcut);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('keydown', handleShortcut);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [closeCommandPalette, open, openCommandPalette]);

  return { commandPaletteOpen: open, openCommandPalette, closeCommandPalette };
}
