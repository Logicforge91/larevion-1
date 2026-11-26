const HASH_SETTLE_TIMEOUT = 8_000;

function getHashId() {
  const rawHash = window.location.hash.slice(1);
  if (!rawHash) return '';

  try {
    return decodeURIComponent(rawHash);
  } catch {
    return rawHash;
  }
}

export function scrollToHashTarget({ behavior = 'auto' } = {}) {
  const id = getHashId();
  if (!id) return undefined;

  const content = document.getElementById('content') ?? document.body;
  if (!('MutationObserver' in window)) {
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior });
    return undefined;
  }

  let observer;
  let timeoutId;

  const stopWatching = () => {
    observer?.disconnect();
    if (timeoutId !== undefined) window.clearTimeout(timeoutId);
  };

  const tryScroll = () => {
    const target = document.getElementById(id);
    if (!target || target.getAttribute('aria-busy') === 'true') return false;

    // Let the lazy section commit and the browser recalculate layout before
    // scrolling. This prevents a hash landing point from moving as chunks load.
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ block: 'start', behavior });
      });
    });
    stopWatching();
    return true;
  };

  if (tryScroll()) return stopWatching;

  observer = new MutationObserver(tryScroll);
  observer.observe(content, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-busy'] });
  timeoutId = window.setTimeout(stopWatching, HASH_SETTLE_TIMEOUT);
  return stopWatching;
}
