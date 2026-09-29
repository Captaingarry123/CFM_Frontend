import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { registerAlertHandler, registerConfirmHandler } from '../../utils/appDialog';

const ConfirmProvider = ({ children }) => {
  const [confirmState, setConfirmState] = useState(null);
  const [alertState, setAlertState] = useState(null);
  const confirmResolverRef = useRef(null);
  const alertResolverRef = useRef(null);

  useEffect(() => {
    registerConfirmHandler((options) => new Promise((resolve) => {
      confirmResolverRef.current = resolve;
      setConfirmState(options);
    }));

    registerAlertHandler((options) => new Promise((resolve) => {
      alertResolverRef.current = resolve;
      setAlertState(options);
    }));

    return () => {
      registerConfirmHandler(null);
      registerAlertHandler(null);
    };
  }, []);

  const closeConfirm = useCallback((result) => {
    setConfirmState(null);
    confirmResolverRef.current?.(result);
    confirmResolverRef.current = null;
  }, []);

  const closeAlert = useCallback(() => {
    setAlertState(null);
    alertResolverRef.current?.(true);
    alertResolverRef.current = null;
  }, []);

  useEffect(() => {
    if (!confirmState && !alertState) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (confirmState) closeConfirm(false);
        else if (alertState) closeAlert();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [alertState, closeAlert, closeConfirm, confirmState]);

  const renderDialog = (state, { onCancel, onConfirm, confirmOnly = false }) => {
    if (!state) return null;

    const tone = state.tone || 'primary';
    const confirmClass = tone === 'danger' ? 'modal-button modal-button-danger' : 'modal-button modal-button-primary';

    return createPortal(
      <div
        className="app-modal-overlay"
        role="presentation"
        onClick={confirmOnly ? closeAlert : () => closeConfirm(false)}
      >
        <div
          className="modal-container app-confirm-dialog"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-confirm-title"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="modal-header">
            <h2 id="app-confirm-title" className="modal-title">{state.title}</h2>
            {!confirmOnly ? (
              <button
                type="button"
                className="modal-close-button"
                aria-label="Close"
                onClick={onCancel}
              >
                <i className="fa-solid fa-xmark" aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <div className="modal-content-wrapper">
            <p className="app-confirm-message">{state.message}</p>
          </div>
          <div className="modal-footer">
            {!confirmOnly ? (
              <button type="button" className="modal-button modal-button-cancel" onClick={onCancel}>
                {state.cancelLabel || 'Cancel'}
              </button>
            ) : null}
            <button type="button" className={`${confirmClass}`} onClick={onConfirm}>
              {state.confirmLabel || (confirmOnly ? 'OK' : 'Confirm')}
            </button>
          </div>
        </div>
      </div>,
      document.body
    );
  };

  return (
    <>
      {children}
      {renderDialog(confirmState, {
        onCancel: () => closeConfirm(false),
        onConfirm: () => closeConfirm(true),
      })}
      {renderDialog(alertState, {
        confirmOnly: true,
        onConfirm: closeAlert,
      })}
    </>
  );
};

export default ConfirmProvider;
