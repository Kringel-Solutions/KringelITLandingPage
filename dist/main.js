(() => {
  'use strict';
  // Add the founders' real HTTPS scheduling URL when available.
  const bookingPage = '';
  const menu = document.querySelector('.nav-burger');
  const navigation = document.querySelector('#mobile-menu');
  if (menu && navigation) {
    const closeMenu = () => {
      navigation.hidden = true;
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', menu.dataset.openLabel);
    };
    menu.addEventListener('click', () => {
      const open = menu.getAttribute('aria-expanded') !== 'true';
      navigation.hidden = !open;
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? menu.dataset.closeLabel : menu.dataset.openLabel);
    });
    navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
    document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); }
    });
    window.matchMedia('(min-width:981px)').addEventListener('change', closeMenu);
  }
  const copyButton = document.querySelector('.copy-email');
  if (copyButton && navigator.clipboard?.writeText) {
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      const status = document.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText('info@kringelsolutions.com');
        status.textContent = copyButton.dataset.copiedLabel;
        copyButton.textContent = copyButton.dataset.copiedLabel;
        setTimeout(() => { copyButton.textContent = copyButton.dataset.copyLabel; }, 2500);
      } catch { status.textContent = copyButton.dataset.errorLabel; }
    });
  }
  for (const link of document.querySelectorAll('.language-switch a:not([aria-current])')) {
    link.addEventListener('click', () => {
      const destination = new URL(link.href);
      destination.hash = location.hash;
      link.href = destination.href;
    });
  }
  try {
    const url = new URL(bookingPage);
    if (url.protocol === 'https:' && !url.username && !url.password) {
      for (const link of document.querySelectorAll('[data-booking]')) {
        link.href = url.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.closest('.booking-option').hidden = false;
      }
    }
  } catch { /* Email remains the active contact channel until a calendar is configured. */ }
})();
