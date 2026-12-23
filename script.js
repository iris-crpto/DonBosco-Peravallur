/* ==========================================================================
   Don Bosco Matric. Hr. Sec. School, Peravallur — Shared JavaScript
   Handles: Mobile Drawer, Hero Carousel, Facility/Gallery Filters,
   Working Lightbox (X, arrows, Esc, backdrop, spinner), Copy Email,
   Contact/Complain Tabs + Web3Forms validation, and Back-to-Top button.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initBackToTop();
  initCopyEmail();
  initHeroSlider();
  initFilterBars();
  initGalleryLightbox();
  initContactTabsAndForms();
});

/* ---------- 1. Mobile Hamburger Menu ---------- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    setOpen(!drawer.classList.contains('open'));
  });

  drawer.addEventListener('click', (e) => {
    if (e.target === drawer) setOpen(false);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1080 && drawer.classList.contains('open')) setOpen(false);
  });
}

/* ---------- 2. Back-to-Top (only visible after scrolling) ---------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const onScroll = () => {
    btn.classList.toggle('visible', window.scrollY > 320);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- 3. Copy Email Button (fixes desktop mailto dead-end) ---------- */
function initCopyEmail() {
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    const email = btn.getAttribute('data-copy-email') || 'donboscomatric@yahoo.com';
    const originalHTML = btn.innerHTML;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      btn.classList.add('copied');
      btn.textContent = 'Copied!';
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = originalHTML;
      }, 2000);
    });
  });
}

/* ---------- 4. Hero Carousel (Next/Prev + Indicator Dots + Autoplay) ---------- */
function initHeroSlider() {
  const slider = document.querySelector('.hero');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('.hero-slide'));
  const dots = Array.from(slider.querySelectorAll('.hero-dot'));
  const prevBtn = slider.querySelector('.hero-arrow.prev');
  const nextBtn = slider.querySelector('.hero-arrow.next');
  if (slides.length <= 1) return;

  let current = 0;
  let timer = null;

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => {
      const isActive = i === current;
      s.classList.toggle('active', isActive);
      s.setAttribute('aria-hidden', String(!isActive));
      if (isActive) {
        s.removeAttribute('inert');
      } else {
        s.setAttribute('inert', '');
      }
    });
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
  };
  goTo(0);

  const restart = () => {
    if (timer) clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 6500);
  };

  prevBtn?.addEventListener('click', () => { goTo(current - 1); restart(); });
  nextBtn?.addEventListener('click', () => { goTo(current + 1); restart(); });
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => { goTo(idx); restart(); });
  });

  slider.addEventListener('mouseenter', () => timer && clearInterval(timer));
  slider.addEventListener('mouseleave', restart);
  restart();
}

/* ---------- 5. Filter Pills (Facilities & Gallery) ---------- */
function initFilterBars() {
  document.querySelectorAll('[data-filter-group]').forEach((bar) => {
    const group = bar.getAttribute('data-filter-group');
    const items = Array.from(document.querySelectorAll(`[data-filter-item="${group}"]`));
    const buttons = Array.from(bar.querySelectorAll('.filter-pill'));

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-pressed', String(b === btn));
        });
        items.forEach((item) => {
          const cat = item.getAttribute('data-category') || '';
          const show = filter === 'all' || cat.split(' ').includes(filter);
          item.classList.toggle('hidden', !show);
        });
      });
    });
  });
}

/* ---------- 6. Working Gallery Lightbox ---------- */
function initGalleryLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const imgEl = document.getElementById('lightboxImg');
  const stage = lightbox.querySelector('.lightbox-stage');
  const titleEl = document.getElementById('lightboxTitle');
  const counterEl = document.getElementById('lightboxCounter');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  const allTriggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));
  if (!allTriggers.length) return;

  let activeList = [];
  let current = 0;

  const getVisibleTriggers = () => {
    return allTriggers.filter((btn) => {
      const card = btn.closest('.media-card');
      return !card || !card.classList.contains('hidden');
    });
  };

  const showImage = (index) => {
    if (!activeList.length) return;
    current = (index + activeList.length) % activeList.length;
    const item = activeList[current];
    const src = item.getAttribute('data-lightbox-src');
    const caption = item.getAttribute('data-lightbox-title') || 'School Photo';

    stage.classList.add('loading');
    imgEl.alt = caption;
    titleEl.textContent = caption;
    counterEl.textContent = `${current + 1} / ${activeList.length}`;

    const loader = new Image();
    loader.onload = () => {
      imgEl.src = src;
      stage.classList.remove('loading');
    };
    loader.onerror = () => {
      stage.classList.remove('loading');
    };
    loader.src = src;
  };

  const open = (clickedBtn) => {
    activeList = getVisibleTriggers();
    const startIdx = Math.max(0, activeList.indexOf(clickedBtn));
    showImage(startIdx);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn?.focus();
  };

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  allTriggers.forEach((btn) => {
    btn.addEventListener('click', () => open(btn));
  });

  closeBtn?.addEventListener('click', close);
  prevBtn?.addEventListener('click', () => {
    if (!lightbox.classList.contains('open')) return;
    showImage(current - 1);
  });
  nextBtn?.addEventListener('click', () => {
    if (!lightbox.classList.contains('open')) return;
    showImage(current + 1);
  });

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') showImage(current - 1);
    if (e.key === 'ArrowRight') showImage(current + 1);
  });
}

/* ---------- 7. Contact / Complain Tabs & Web3Forms Validation ---------- */
function initContactTabsAndForms() {
  const tabs = document.querySelectorAll('[data-form-tab]');
  const heading = document.getElementById('formHeading');
  const subtitle = document.getElementById('formSubtitle');
  const formType = document.getElementById('formType');
  const subjectSelect = document.getElementById('subject');
  const form = document.getElementById('contactForm');
  const alertBox = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');
  let activeSubmitLabel = 'Send Message';

  const clearValidation = () => {
    if (alertBox) {
      alertBox.className = 'form-alert';
      alertBox.textContent = '';
    }
    form?.querySelectorAll('.invalid').forEach((el) => el.classList.remove('invalid'));
    form?.querySelectorAll('.field-error.visible').forEach((el) => el.classList.remove('visible'));
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.getAttribute('data-form-tab');
      tabs.forEach((t) => {
        t.classList.toggle('active', t === tab);
        t.setAttribute('aria-selected', String(t === tab));
      });
      clearValidation();
      if (mode === 'complain') {
        activeSubmitLabel = 'Submit Feedback';
        if (heading) heading.textContent = 'Complain / Feedback';
        if (subtitle) subtitle.textContent = 'Share your concern or suggestion directly with the school management.';
        if (formType) formType.value = 'Complain / Feedback';
        if (subjectSelect) subjectSelect.value = 'Feedback / Suggestion';
      } else {
        activeSubmitLabel = 'Send Message';
        if (heading) heading.textContent = 'Contact Us — Send a Message';
        if (subtitle) subtitle.textContent = 'Have a question about admissions, academics, or campus visits? Send us a message.';
        if (formType) formType.value = 'Contact Us';
        if (subjectSelect) subjectSelect.value = 'General Inquiry';
      }
      if (submitBtn) submitBtn.textContent = activeSubmitLabel;
    });
  });

  if (!form) return;

  const showError = (id, show) => {
    const input = document.getElementById(id);
    const err = document.getElementById(`${id}Error`);
    if (input) input.classList.toggle('invalid', show);
    if (err) err.classList.toggle('visible', show);
  };

  const validateField = (id) => {
    const el = document.getElementById(id);
    if (!el) return true;
    const val = el.value ? el.value.trim() : '';
    let isValid = true;
    if (id === 'fullName') isValid = val.length >= 2;
    if (id === 'email') isValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
    if (id === 'phone') {
      const digits = val.replace(/\D/g, '');
      isValid = /^[0-9+\-\s()]+$/.test(val) && digits.length >= 7 && digits.length <= 15;
    }
    if (id === 'message') isValid = val.length >= 10;
    if (id === 'humanCheck') isValid = el.checked;
    showError(id, !isValid);
    return isValid;
  };

  ['fullName', 'email', 'phone', 'message'].forEach((id) => {
    const el = document.getElementById(id);
    el?.addEventListener('blur', () => validateField(id));
    el?.addEventListener('input', () => {
      if (el.classList.contains('invalid')) validateField(id);
    });
  });
  document.getElementById('humanCheck')?.addEventListener('change', () => validateField('humanCheck'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    alertBox.className = 'form-alert';
    alertBox.textContent = '';

    // Honeypot anti-spam check
    const botField = form.querySelector('input[name="botcheck"]');
    if (botField && botField.checked) {
      return;
    }

    const checks = ['fullName', 'email', 'phone', 'message', 'humanCheck'].map(validateField);
    const valid = checks.every(Boolean);

    if (!valid) {
      alertBox.className = 'form-alert error';
      alertBox.textContent = 'Please correct the highlighted required fields before submitting.';
      return;
    }

    const accessKey = form.querySelector('input[name="access_key"]')?.value || '';
    if (accessKey.includes('YOUR_WEB3FORMS_ACCESS_KEY')) {
      alertBox.className = 'form-alert success';
      alertBox.textContent = 'Demo mode: Form validation passed! Add your Web3Forms access key in contact.html to send live emails to donboscomatric@yahoo.com.';
      form.reset();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const formData = new FormData(form);
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        alertBox.className = 'form-alert success';
        alertBox.textContent = 'Thank you! Your message has been sent to Don Bosco Matric. Hr. Sec. School, Peravallur.';
        form.reset();
      } else {
        throw new Error(data.message || 'Submission failed.');
      }
    } catch {
      alertBox.className = 'form-alert error';
      alertBox.textContent = 'Could not send your message right now. Please call 044 2671 2406 or copy donboscomatric@yahoo.com.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = activeSubmitLabel;
    }
  });
}
