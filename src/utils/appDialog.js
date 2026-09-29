/**
 * Portal-wide confirm / alert dialogs (replaces window.confirm & window.alert).
 */

let confirmHandler = null;
let alertHandler = null;

export function registerConfirmHandler(handler) {
  confirmHandler = handler;
}

export function registerAlertHandler(handler) {
  alertHandler = handler;
}

const normalizeOptions = (input) => {
  if (typeof input === 'string') {
    return { message: input };
  }
  return input || {};
};

export async function appConfirm(input) {
  const options = normalizeOptions(input);
  if (!confirmHandler) {
    console.warn('[appConfirm] Dialog provider not mounted');
    return false;
  }
  return confirmHandler({
    title: options.title || 'Confirm',
    message: options.message || '',
    confirmLabel: options.confirmLabel || 'Confirm',
    cancelLabel: options.cancelLabel || 'Cancel',
    tone: options.tone || 'primary',
  });
}

export async function appAlert(input) {
  const options = normalizeOptions(input);
  if (!alertHandler) {
    console.warn('[appAlert] Dialog provider not mounted');
    return;
  }
  await alertHandler({
    title: options.title || 'Notice',
    message: options.message || '',
    confirmLabel: options.confirmLabel || 'OK',
    tone: options.tone || 'primary',
  });
}
