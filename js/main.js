document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // INJEÇÃO DE CONTEÚDO
  // ============================================================

  const resolve = (obj, path) => {
    return String(path).split('.').reduce((acc, key) => {
      if (acc && typeof acc === 'object' && Object.hasOwn(acc, key)) return acc[key];
      return null;
    }, obj);
  };

  const currentYear = new Date().getFullYear();

  const replacePlaceholders = (text) => {
    if (typeof text !== 'string') return text;
    return text.replace(/\{ano\}/g, currentYear);
  };

  const setText = (el, value) => {
    if (value === null) return;
    if (typeof value === 'string' || typeof value === 'number') {
      el.textContent = replacePlaceholders(String(value));
    }
  };

  if (typeof CONTEUDO !== 'undefined') {
    document.querySelectorAll('[data-content]').forEach(el => {
      setText(el, resolve(CONTEUDO, el.getAttribute('data-content')));
    });

    const navUl = document.querySelector('[data-content-nav]');
    if (navUl && Array.isArray(CONTEUDO.nav?.links)) {
      navUl.textContent = '';
      CONTEUDO.nav.links.forEach(link => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'header__nav-link';
        a.textContent = link.text;
        li.appendChild(a);
        navUl.appendChild(li);
      });
    }

    document.querySelectorAll('[data-content-tags]').forEach(ul => {
      const tags = resolve(CONTEUDO, ul.getAttribute('data-content-tags'));
      const lis = ul.querySelectorAll('li');
      if (Array.isArray(tags)) {
        tags.forEach((tag, i) => {
          if (lis[i]) lis[i].textContent = tag;
        });
      }
    });

    document.querySelectorAll('[data-content-col]').forEach(col => {
      const data = resolve(CONTEUDO, col.getAttribute('data-content-col'));
      if (data) {
        const title = col.querySelector('.footer__col-title');
        if (title && data.title) title.textContent = data.title;
        const list = col.querySelector('[data-content-links]');
        if (list && Array.isArray(data.links)) {
          list.textContent = '';
          data.links.forEach(link => {
            const li = document.createElement('li');
            if (link.href) {
              const a = document.createElement('a');
              a.href = link.href;
              a.textContent = link.text;
              li.appendChild(a);
            } else {
              li.textContent = link.text;
            }
            list.appendChild(li);
          });
        }
      }
    });
  }

  if (typeof CONFIG !== 'undefined') {
    document.querySelectorAll('[data-config]').forEach(el => {
      setText(el, resolve(CONFIG, el.getAttribute('data-config')));
    });

    document.querySelectorAll('[data-wpp]').forEach(link => {
      const type = link.getAttribute('data-wpp');
      const msg = CONFIG.msg_whatsapp?.[type];
      if (msg && CONFIG.whatsapp) {
        link.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
        link.target = '_blank';
        link.rel = 'noopener';
      }
    });

    document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
      if (CONFIG.email) link.href = `mailto:${CONFIG.email}`;
    });

    if (CONFIG.telefone) {
      const digits = CONFIG.telefone.replace(/\D/g, '');
      document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.href = `tel:+${digits}`;
      });
    }
  }

  // ============================================================
  // HEADER — EFEITO DE SCROLL
  // ============================================================

  const header = document.getElementById('header');

  const updateHeader = () => {
    header.classList.toggle('header--scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // ============================================================
  // MENU MOBILE
  // ============================================================

  const menuBtn = document.querySelector('[data-menu-btn]');
  const nav = document.querySelector('[data-nav]');

  let backdrop = null;
  let previousFocused = null;

  const closeMenu = () => {
    header.classList.remove('menu-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

    if (backdrop) {
      backdrop.remove();
      backdrop = null;
    }

    if (previousFocused) {
      previousFocused.focus();
      previousFocused = null;
    }
  };

  const openMenu = () => {
    header.classList.add('menu-open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    previousFocused = document.activeElement;

    backdrop = document.createElement('div');
    backdrop.className = 'menu-backdrop';
    Object.assign(backdrop.style, {
      position: 'fixed',
      inset: '0',
      background: 'rgba(0,0,0,0.5)',
      zIndex: '150',
      opacity: '0',
      transition: 'opacity 0.3s ease'
    });
    backdrop.addEventListener('click', closeMenu);
    header.appendChild(backdrop);

    const firstLink = nav.querySelector('a');
    requestAnimationFrame(() => {
      backdrop.style.opacity = '1';
      if (firstLink) firstLink.focus();
    });
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = header.classList.contains('menu-open');
    isOpen ? closeMenu() : openMenu();
  });

  const getNavLinks = () => nav.querySelectorAll('a');

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('menu-open')) {
      closeMenu();
    }

    if (e.key === 'Tab' && header.classList.contains('menu-open')) {
      const links = getNavLinks();
      const first = links[0];
      const last = links[links.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        if (last) last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        if (first) first.focus();
      }
    }
  });

  // ============================================================
  // SMOOTH SCROLL — COM OFFSET DO HEADER FIXO
  // ============================================================

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (!target) return;

    e.preventDefault();

    const headerHeight = header.offsetHeight;
    const targetPos = target.getBoundingClientRect().top + window.scrollY - headerHeight;

    window.scrollTo({
      top: targetPos,
      behavior: 'smooth'
    });
  });

  // ============================================================
  // ANIMAÇÕES DE SCROLL — INTERSECTION OBSERVER
  // ============================================================

  const animatedSections = document.querySelectorAll('section:not(.hero)');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      sectionObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedSections.forEach(section => sectionObserver.observe(section));

  // ============================================================
  // CONTADORES NUMÉRICOS
  // ============================================================

  const counters = document.querySelectorAll('[data-counter]');

  const animateCounter = (el) => {
    const raw = el.textContent.replace(/\s/g, '');
    const target = parseInt(raw.replace(/\D/g, ''), 10);
    if (Number.isNaN(target) || target === 0) return;

    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(target * eased);

      el.textContent = current.toLocaleString('pt-BR');

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      counterObserver.unobserve(entry.target);
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

});
