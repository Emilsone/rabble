const QUEUED_TOAST_KEY = 'rabble:queued-toast';

let hideTimer;

export function showToast(message) {
  const toast = document.querySelector('[data-toast]');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');

  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
}

export function queueToast(message) {
  try {
    sessionStorage.setItem(QUEUED_TOAST_KEY, message);
  } catch {
    // Without storage the message is skipped; the redirect still happens.
  }
}

export function showQueuedToast() {
  try {
    const message = sessionStorage.getItem(QUEUED_TOAST_KEY);
    if (!message) return;

    sessionStorage.removeItem(QUEUED_TOAST_KEY);
    showToast(message);
  } catch {
    // Storage unavailable: nothing was queued.
  }
}