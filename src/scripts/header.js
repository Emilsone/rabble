export function initHeader() {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (!header || !toggle || !nav) return;

  const setMenuOpen = (isOpen) => {
    header.classList.toggle('is-menu-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    document.body.classList.toggle('no-scroll', isOpen);
  };

  toggle.addEventListener('click', () => {
    setMenuOpen(!header.classList.contains('is-menu-open'));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  const updateScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  updateScrolled();
  window.addEventListener('scroll', updateScrolled, { passive: true });
}
