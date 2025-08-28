(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Mobile navigation toggle
  const hamburger = $('#hamburger');
  const navbar = $('#navbar');
  
  if (hamburger && navbar) {
    // Create backdrop element
    const backdrop = document.createElement('div');
    backdrop.className = 'mobile-backdrop';
    backdrop.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      z-index: 30;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    `;
    document.body.appendChild(backdrop);
    
    const toggle = () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      navbar.classList.toggle('open');
      backdrop.style.opacity = expanded ? '0' : '1';
      backdrop.style.visibility = expanded ? 'hidden' : 'visible';
      
      // Prevent body scroll when menu is open
      if (!expanded) {
        document.body.style.overflow = 'hidden';
      } else {
        document.body.style.overflow = '';
      }
    };
    
    const closeMenu = () => {
      hamburger.setAttribute('aria-expanded', 'false');
      navbar.classList.remove('open');
      backdrop.style.opacity = '0';
      backdrop.style.visibility = 'hidden';
      document.body.style.overflow = '';
    };
    
    hamburger.addEventListener('click', toggle);
    
    // Close menu when clicking backdrop
    backdrop.addEventListener('click', closeMenu);
    
    // Close menu after clicking a link
    $$('#navbar a').forEach((a) => a.addEventListener('click', closeMenu));
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navbar.classList.contains('open')) {
        closeMenu();
      }
    });
    
    // Close menu on window resize if screen becomes larger
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && navbar.classList.contains('open')) {
        closeMenu();
      }
    });
  }

  // Smooth scroll offset for sticky header
  $$('#navbar a[href^="#"], .f-links a[href^="#"], .logo[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      const target = id && id.startsWith('#') ? $(id) : null;
      if (!target) return;
      e.preventDefault();
      const header = $('.site-header');
      const offset = header ? header.getBoundingClientRect().height + 8 : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // Update year
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Robust image fallback handling
  const imgs = $$('img[data-fallback]');
  imgs.forEach((img) => {
    img.addEventListener('error', () => {
      const fallback = img.getAttribute('data-fallback');
      if (fallback && img.src !== fallback) img.src = fallback;
    }, { once: true });
  });

  // Simple form handling (demo only)
  const contactForm = $('.contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('button[type="submit"]');
      if (btn) {
        const original = btn.textContent;
        btn.disabled = true;
        btn.textContent = 'Submitting...';
        setTimeout(() => {
          btn.textContent = 'Request Sent ✅';
          const note = document.createElement('p');
          note.className = 'form-note';
          note.textContent = 'Thanks! We will contact you shortly.';
          contactForm.appendChild(note);
          setTimeout(() => { btn.disabled = false; btn.textContent = original; }, 2000);
        }, 900);
      }
      contactForm.reset();
    });
  }

  // Count-up animation for stats when visible
  const statEls = $$('.stats .num[data-count]');
  if (statEls.length) {
    const animateCount = (el) => {
      const target = Number(el.getAttribute('data-count')) || 0;
      const suffix = el.getAttribute('data-suffix') || '';
      const durationMs = 1200;
      const startTs = performance.now();
      const formatter = new Intl.NumberFormat('en-US');
      const step = (ts) => {
        const progress = Math.min(1, (ts - startTs) / durationMs);
        const value = Math.floor(progress * target);
        el.textContent = formatter.format(value);
        if (progress < 1) requestAnimationFrame(step);
        else {
          el.textContent = formatter.format(target) + suffix;
        }
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    statEls.forEach((el) => obs.observe(el));
  }

  // Appointment form mock submission
  const appointmentForm = $('#appointment-form');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submit = appointmentForm.querySelector('button[type="submit"]');
      if (!submit) return;
      const original = submit.textContent;
      submit.disabled = true;
      submit.textContent = 'Booking...';
      setTimeout(() => {
        submit.textContent = 'Appointment Requested ✅';
        const toast = document.createElement('div');
        toast.textContent = 'We have received your request and will confirm shortly.';
        toast.style.marginTop = '10px';
        toast.className = 'form-note';
        appointmentForm.appendChild(toast);
        setTimeout(() => { submit.disabled = false; submit.textContent = original; }, 2200);
      }, 900);
      appointmentForm.reset();
    });
  }

  // FAQ: allow only one open at a time
  const faqItems = $$('.faq-item');
  if (faqItems.length) {
    faqItems.forEach((d) => {
      d.addEventListener('toggle', () => {
        if (d.open) {
          faqItems.forEach((other) => {
            if (other !== d) other.open = false;
          });
        }
      });
    });
  }

  const newsletter = $('.newsletter');
  if (newsletter) {
    newsletter.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletter.querySelector('input[type="email"]');
      if (input) {
        const value = input.value.trim();
        if (!value) return;
        input.value = '';
        input.placeholder = 'Thanks for subscribing! 🎉';
      }
    });
  }
})();


