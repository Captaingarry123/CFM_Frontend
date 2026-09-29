import React, { useCallback, useEffect, useRef, useState } from 'react';
import { loadPdfJs } from '../../utils/pdfJsLoader';
import './secure-pdf-viewer.css';

const BLOCKED_KEYS = new Set(['s', 'p', 'o', 'u']);

function blockShortcut(event) {
  if (!event.ctrlKey && !event.metaKey) return;
  if (BLOCKED_KEYS.has(String(event.key || '').toLowerCase())) {
    event.preventDefault();
    event.stopPropagation();
  }
}

export default function SecurePdfViewer({ open, blob, title = 'Product Preview', onClose }) {
  const containerRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [scale, setScale] = useState(1.25);
  const [pageCount, setPageCount] = useState(0);

  const renderPdf = useCallback(async () => {
    if (!open || !blob || !containerRef.current) return;

    setLoading(true);
    setError('');
    setPageCount(0);
    containerRef.current.innerHTML = '';

    try {
      const pdfjs = await loadPdfJs();
      const data = await blob.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data, disableAutoFetch: false }).promise;
      setPageCount(pdf.numPages);

      const pagesEl = document.createElement('div');
      pagesEl.className = 'secure-pdf-viewer__pages';
      containerRef.current.appendChild(pagesEl);

      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d', { alpha: false });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        const pageWrap = document.createElement('div');
        pageWrap.className = 'secure-pdf-viewer__page';

        const watermark = document.createElement('div');
        watermark.className = 'secure-pdf-viewer__watermark';
        watermark.textContent = 'Confidential';

        const label = document.createElement('div');
        label.className = 'secure-pdf-viewer__page-label';
        label.textContent = `Page ${pageNumber} of ${pdf.numPages}`;

        pageWrap.appendChild(canvas);
        pageWrap.appendChild(watermark);
        pageWrap.appendChild(label);
        pagesEl.appendChild(pageWrap);

        await page.render({ canvasContext: context, viewport }).promise;
      }
    } catch (err) {
      console.error('[SecurePdfViewer] render failed', err);
      setError(err.message || 'Could not display this document.');
    } finally {
      setLoading(false);
    }
  }, [blob, open, scale]);

  useEffect(() => {
    if (!open) return undefined;
    renderPdf();
    return undefined;
  }, [open, renderPdf]);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      blockShortcut(event);
      if (event.key === 'Escape') onClose?.();
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="secure-pdf-viewer"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onContextMenu={(event) => event.preventDefault()}
    >
      <header className="secure-pdf-viewer__header">
        <div className="secure-pdf-viewer__brand">
          <img
            src="/logo_dex.png?v=2"
            alt="DexCentral"
            className="secure-pdf-viewer__logo"
            draggable={false}
          />
          <div className="secure-pdf-viewer__title-wrap">
            <p className="secure-pdf-viewer__kicker">Product Preview · View only</p>
            <h2 className="secure-pdf-viewer__title">{title}</h2>
          </div>
        </div>
        <div className="secure-pdf-viewer__actions">
          <div className="secure-pdf-viewer__zoom-group" role="group" aria-label="Zoom controls">
            <button
              type="button"
              className="secure-pdf-viewer__zoom-btn"
              onClick={() => setScale((prev) => Math.max(0.75, Number((prev - 0.15).toFixed(2))))}
              aria-label="Zoom out"
            >
              <i className="fa-solid fa-minus" aria-hidden />
            </button>
            <span className="secure-pdf-viewer__zoom-label">{Math.round(scale * 100)}%</span>
            <button
              type="button"
              className="secure-pdf-viewer__zoom-btn"
              onClick={() => setScale((prev) => Math.min(2.5, Number((prev + 0.15).toFixed(2))))}
              aria-label="Zoom in"
            >
              <i className="fa-solid fa-plus" aria-hidden />
            </button>
          </div>
          <button type="button" className="secure-pdf-viewer__close-btn" onClick={onClose}>
            <i className="fa-solid fa-xmark" aria-hidden />
            <span>Close</span>
          </button>
        </div>
      </header>

      <div className="secure-pdf-viewer__body" onContextMenu={(event) => event.preventDefault()}>
        {loading && (
          <div className="secure-pdf-viewer__loading">
            <div className="secure-pdf-viewer__loading-spinner" />
            <p>Loading secure preview…</p>
          </div>
        )}
        {!loading && error && (
          <div className="secure-pdf-viewer__error">
            <p>{error}</p>
          </div>
        )}
        <div ref={containerRef} />
        {!loading && !error && pageCount > 0 && (
          <p className="secure-pdf-viewer__footer-note">
            {pageCount} page{pageCount === 1 ? '' : 's'}
          </p>
        )}
      </div>
    </div>
  );
}
