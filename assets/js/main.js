/* CPT Enterprises — Interactive Enhancements */
(() => {
  const SUPPORT_EMAIL = 'prepcart.support@gmail.com';

  // Toast helper
  let toastEl = null;
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  // Mobile navigation toggle
  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileMenu = document.querySelector('[data-mobile-menu]');
  if (navToggle && mobileMenu) {
    const closeMenu = () => {
      mobileMenu.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // Interactive Phone Showcase Tabs
  const showcaseRoot = document.querySelector('[data-showcase]');
  if (showcaseRoot) {
    const tabs = showcaseRoot.querySelectorAll('[data-screen-src]');
    const screenImg = showcaseRoot.querySelector('[data-phone-img]');
    const screenCaption = showcaseRoot.querySelector('[data-phone-caption]');
    const screenTrigger = showcaseRoot.querySelector('[data-phone-screen]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const src = tab.getAttribute('data-screen-src');
        const alt = tab.getAttribute('data-screen-alt') || '';
        const caption = tab.getAttribute('data-screen-caption') || '';

        if (screenImg && src) {
          screenImg.style.opacity = '0.35';
          setTimeout(() => {
            screenImg.src = src;
            screenImg.alt = alt;
            screenImg.style.opacity = '1';
          }, 110);
        }
        if (screenCaption) {
          screenCaption.textContent = caption;
        }
        if (screenTrigger) {
          screenTrigger.setAttribute('data-lightbox-src', src || '');
          screenTrigger.setAttribute('data-lightbox-caption', caption);
        }
      });
    });
  }

  // Screenshot Lightbox
  let lightboxEl = null;
  function openLightbox(src, caption) {
    if (!src) return;
    if (!lightboxEl) {
      lightboxEl = document.createElement('div');
      lightboxEl.className = 'lightbox';
      lightboxEl.setAttribute('role', 'dialog');
      lightboxEl.setAttribute('aria-modal', 'true');
      lightboxEl.setAttribute('aria-label', 'Screenshot preview');
      lightboxEl.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>
        <div class="lightbox-inner">
          <img src="" alt="" />
          <div class="lightbox-caption"></div>
        </div>
      `;
      document.body.appendChild(lightboxEl);

      const close = () => {
        lightboxEl.classList.remove('open');
        document.body.style.overflow = '';
      };

      lightboxEl.querySelector('.lightbox-close').addEventListener('click', close);
      lightboxEl.addEventListener('click', (e) => {
        if (e.target === lightboxEl) close();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightboxEl.classList.contains('open')) close();
      });
    }

    const img = lightboxEl.querySelector('img');
    const cap = lightboxEl.querySelector('.lightbox-caption');
    img.src = src;
    img.alt = caption || 'App screenshot';
    cap.textContent = caption || '';
    lightboxEl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('[data-lightbox-src]').forEach((el) => {
    el.addEventListener('click', () => {
      openLightbox(
        el.getAttribute('data-lightbox-src'),
        el.getAttribute('data-lightbox-caption') || ''
      );
    });
  });

  // Copy support email buttons
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.getAttribute('data-copy-email') || SUPPORT_EMAIL;
      try {
        await navigator.clipboard.writeText(email);
        showToast(`Copied ${email}`);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(`Copied ${email}`);
      }
    });
  });

  // Support mailto composer
  const supportForm = document.querySelector('[data-support-form]');
  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const app = supportForm.querySelector('#support-app')?.value || 'PrepCart';
      const topic = supportForm.querySelector('#support-topic')?.value || 'General Question';
      const device = supportForm.querySelector('#support-device')?.value?.trim() || '';
      const message = supportForm.querySelector('#support-message')?.value?.trim() || '';

      const subject = `[${app}] ${topic}`;
      const bodyLines = [
        message || 'Hi CPT Enterprises team,',
        '',
        '---',
        `App: ${app}`,
        `Topic: ${topic}`,
      ];
      if (device) bodyLines.push(`Device / OS: ${device}`);

      const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      window.location.href = mailto;
      showToast('Opening your email app...');
    });
  }

  // Android Closed Beta request composer
  const betaForm = document.querySelector('[data-beta-form]');
  if (betaForm) {
    betaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = betaForm.querySelector('#beta-email')?.value?.trim() || '';
      const device = betaForm.querySelector('#beta-device')?.value?.trim() || '';
      const note = betaForm.querySelector('#beta-note')?.value?.trim() || '';

      const subject = '[PrepCart Beta] Android Closed Beta Request';
      const bodyLines = [
        'Hi CPT Enterprises,',
        '',
        'I would like to join the PrepCart Android Closed Beta!',
        '',
        `Google Play Email: ${email || '(enter your Google Play email)'}`,
      ];
      if (device) bodyLines.push(`Android Device: ${device}`);
      if (note) bodyLines.push(`Notes: ${note}`);

      const mailto = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
      window.location.href = mailto;
      showToast('Opening your email app...');
    });
  }
})();
