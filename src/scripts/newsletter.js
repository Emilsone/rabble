import { showToast } from './toast.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function initNewsletter() {
  const form = document.querySelector('[data-newsletter]');
  if (!form) return;

  const input = form.querySelector('input[type="email"]');

  input.addEventListener('input', () => form.classList.remove('has-error'));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = input.value.trim();

    if (!EMAIL_PATTERN.test(email)) {
      form.classList.add('has-error');
      input.focus();
      showToast('Please enter a valid email address.');
      return;
    }

    form.reset();
    showToast(`Thanks! Updates will be sent to ${email}.`);
  });
}
