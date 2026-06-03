/* ============================================================
   BONSAI GROWTH — Main JavaScript
   - Dark / light mode toggle
   - Sticky nav scroll shadow
   - Mobile menu toggle
   - FAQ accordion
   - Scroll-reveal
   - Contact form (mailto fallback)
   ============================================================ */

(function () {
  'use strict';

  /* ── Theme Toggle ─────────────────────────────────────────── */
  const html = document.documentElement;
  const toggleBtn = document.querySelector('[data-theme-toggle]');

  // Always default to light mode regardless of system preference
  let currentTheme = 'light';
  html.setAttribute('data-theme', currentTheme);
  updateToggleIcon();

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', currentTheme);
      updateToggleIcon();
    });
  }

  function updateToggleIcon() {
    if (!toggleBtn) return;
    if (currentTheme === 'dark') {
      toggleBtn.setAttribute('aria-label', 'Switch to light mode');
      toggleBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
    } else {
      toggleBtn.setAttribute('aria-label', 'Switch to dark mode');
      toggleBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    }
  }

  /* ── Sticky Nav Shadow ────────────────────────────────────── */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    if (window.scrollY > 10) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── Mobile Menu ──────────────────────────────────────────── */
  const mobileToggle = document.querySelector('.nav__mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', !isOpen);
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileMenu.setAttribute('aria-hidden', String(isOpen));

      // Animate hamburger → X
      const spans = mobileToggle.querySelectorAll('span');
      if (!isOpen) {
        spans[0].style.transform = 'translateY(7px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close on nav link click
    mobileMenu.querySelectorAll('.nav__mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
        const spans = mobileToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  /* ── FAQ Accordion ────────────────────────────────────────── */
  const faqButtons = document.querySelectorAll('.faq__question');

  faqButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const answer = btn.nextElementSibling;
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';

      // Close all others
      faqButtons.forEach(other => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherAnswer = other.nextElementSibling;
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      // Toggle this one
      btn.setAttribute('aria-expanded', String(!isExpanded));
      answer.hidden = isExpanded;
    });
  });

  /* ── Scroll Reveal ────────────────────────────────────────── */
  // Tag the elements we want to animate in BEFORE building the observer,
  // otherwise it would observe an empty list and nothing would ever reveal.
  const revealTargets = [
    '.programs-banner',
    '.benefit-card',
    '.process__step',
    '.about__text',
    '.about__video',
    '.faq__item',
  ];
  revealTargets.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      if (i > 0) el.classList.add(`reveal-delay-${Math.min(i, 4)}`);
    });
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach(el => observer.observe(el));
  } else {
    // Fallback: just show everything
    reveals.forEach(el => el.classList.add('is-visible'));
  }

  /* ── Contact Form ─────────────────────────────────────────── */
  const contactForm = document.querySelector('.contact__form');
  const formSuccess = document.getElementById('form-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name    = contactForm.querySelector('#name').value.trim();
      const phone   = contactForm.querySelector('#phone').value.trim();
      const email   = contactForm.querySelector('#email').value.trim();
      const message = contactForm.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        // Basic validation highlight
        [{ id: 'name', val: name }, { id: 'email', val: email }, { id: 'message', val: message }].forEach(f => {
          const el = contactForm.querySelector('#' + f.id);
          if (!f.val) {
            el.style.borderColor = '#e05252';
          } else {
            el.style.borderColor = '';
          }
        });
        return;
      }

      // mailto fallback — works without a backend
      const subject = encodeURIComponent(`Bonsai Growth Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nPhone: ${phone || 'N/A'}\nEmail: ${email}\n\nMessage:\n${message}`
      );
      window.location.href = `mailto:info@bonsaigrowth.ca?subject=${subject}&body=${body}`;

      // Show success message
      if (formSuccess) {
        formSuccess.hidden = false;
        contactForm.reset();
        setTimeout(() => { formSuccess.hidden = true; }, 6000);
      }
    });
  }

  // Only NOW activate the reveal start-state — guarantees content is visible
  // if JS fails or is blocked (progressive enhancement).
  document.documentElement.classList.add('js-ready');

})();
