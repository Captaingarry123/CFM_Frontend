let openHandler = null;
let walkthroughVisible = true;

try {
  const cached = localStorage.getItem('dex_walkthrough_visible');
  if (cached !== null) {
    walkthroughVisible = cached === 'true';
  }
} catch {
  // Ignore storage access errors
}

export function setWalkthroughGlobalVisibility(visible) {
  walkthroughVisible = Boolean(visible);
  try {
    localStorage.setItem('dex_walkthrough_visible', String(walkthroughVisible));
  } catch {
    // Ignore storage access errors
  }
}

export function isWalkthroughGlobalVisible() {
  return walkthroughVisible;
}

export function registerProductPreviewOpener(handler) {
  openHandler = handler;
  return () => {
    if (openHandler === handler) openHandler = null;
  };
}

export function openProductPreview() {
  if (!walkthroughVisible) return;
  openHandler?.();
}
