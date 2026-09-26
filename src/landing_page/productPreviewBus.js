let openHandler = null;

export function registerProductPreviewOpener(handler) {
  openHandler = handler;
  return () => {
    if (openHandler === handler) openHandler = null;
  };
}

export function openProductPreview() {
  openHandler?.();
}
