/* ═══════════════════════════════════════════════════
   SOUTOURA NDIAYE BA — Portfolio Script
   Animations · Interactions · Effets premium
   ═══════════════════════════════════════════════════ */

'use strict';

/* ── Utilitaires ── */
const qs  = (s, el = document) => el.querySelector(s);
const qsa = (s, el = document) => [...el.querySelectorAll(s)];

/* ════════════════════════════════════════
   1. CUSTOM CURSOR
════════════════════════════════════════ */
(function initCursor() {
  const glow = qs('#cursorGlow');
  const dot  = qs('#cursorDot');
  let mx = -500, my = -500, gx = -500, gy = -500;
  let frame;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  function lerp(a, b, n) { return a + (b - a) * n; }

  function animGlow() {
    gx = lerp(gx, mx, 0.08);
    gy = lerp(gy, my, 0.08);
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';
    frame = requestAnimationFrame(animGlow);
  }
  animGlow();

  /* Effet hover sur les éléments interactifs */
  document.addEventListener('mouseover', e => {
    if (e.target.closest('a, button, .project-card, .about-card, .orb-card')) {
      dot.style.width  = '20px';
      dot.style.height = '20px';
      dot.style.background = 'var(--rose-deep)';
    }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest('a, button, .project-card, .about-card, .orb-card')) {
      dot.style.width  = '10px';
      dot.style.height = '10px';
      dot.style.background = 'var(--violet)';
    }
  });

  /* Masquer le curseur natif sur desktop */
  if (!('ontouchstart' in window)) {
    document.body.style.cursor = 'none';
    document.querySelectorAll('a, button').forEach(el => el.style.cursor = 'none');
  } else {
    glow.style.display = 'none';
    dot.style.display  = 'none';
  }
})();

/* ════════════════════════════════════════
   2. CANVAS PARTICULES — HERO
════════════════════════════════════════ */
(function initParticles() {
  const canvas = qs('#particlesCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x    = Math.random() * W;
      this.y    = Math.random() * H;
      this.r    = Math.random() * 2.5 + 0.5;
      this.dx   = (Math.random() - 0.5) * 0.4;
      this.dy   = (Math.random() - 0.5) * 0.4 - 0.2;
      this.alpha= Math.random() * 0.5 + 0.15;
      const colors = ['#f9a8d4','#c4b5fd','#a855f7','#f0abfc','#818cf8'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.y < -5 || this.x < -5 || this.x > W + 5) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle   = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  function init() {
    resize();
    particles = Array.from({length: 80}, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', () => { resize(); });
  init();
  loop();
})();

/* ════════════════════════════════════════
   3. NAVBAR — scroll + mobile toggle
════════════════════════════════════════ */
(function initNavbar() {
  const navbar  = qs('#navbar');
  const toggle  = qs('#navToggle');
  const links   = qs('#navLinks');
  const navItems= qsa('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
    updateActiveLink();
  }, { passive: true });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    toggle.classList.toggle('open');
    /* Animer les 3 barres */
    const spans = qsa('span', toggle);
    if (toggle.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  /* Fermer le menu au clic sur un lien */
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.classList.remove('open');
      qsa('span', toggle).forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });

  function updateActiveLink() {
    const sections = qsa('section[id]');
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navItems.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === `#${current}`);
    });
  }
})();

/* ════════════════════════════════════════
   4. SCROLL REVEAL
════════════════════════════════════════ */
(function initReveal() {
  const targets = qsa('[data-reveal]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseInt(el.dataset.delay || 0);
        setTimeout(() => el.classList.add('revealed'), delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  targets.forEach(t => observer.observe(t));
})();

/* ════════════════════════════════════════
   5. SKILL BARS — animation au scroll
════════════════════════════════════════ */
(function initSkillBars() {
  const bars = qsa('.skill-fill');
  let animated = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        bars.forEach((bar, i) => {
          setTimeout(() => {
            bar.style.width = bar.dataset.width + '%';
          }, i * 120);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  const skillsSection = qs('#skills');
  if (skillsSection) observer.observe(skillsSection);
})();

/* ════════════════════════════════════════
   6. HERO TYPING EFFECT — sous-titre
════════════════════════════════════════ */
(function initHeroAnimation() {
  /* Stagger d'apparition des éléments hero */
  const heroEls = [
    '.hero-eyebrow',
    '.hero-name',
    '.hero-subtitle',
    '.hero-desc',
    '.hero-tags',
    '.hero-ctas',
    '.hero-stats',
  ];

  heroEls.forEach((sel, i) => {
    const el = qs(sel);
    if (!el) return;
    el.style.opacity   = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition= `opacity 0.7s ${0.3 + i * 0.12}s ease, transform 0.7s ${0.3 + i * 0.12}s ease`;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity   = '1';
      el.style.transform = 'translateY(0)';
    }));
  });

  /* Avatar reveal */
  const avatar = qs('.hero-avatar-col');
  if (avatar) {
    avatar.style.opacity   = '0';
    avatar.style.transform = 'scale(0.85)';
    avatar.style.transition= 'opacity 1s 0.15s ease, transform 1s 0.15s ease';
    requestAnimationFrame(() => requestAnimationFrame(() => {
      avatar.style.opacity   = '1';
      avatar.style.transform = 'scale(1)';
    }));
  }
})();

/* ════════════════════════════════════════
   7. PARALLAX LÉGER — blobs & hero
════════════════════════════════════════ */
(function initParallax() {
  const blobs = qsa('.blob');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    blobs.forEach((b, i) => {
      const speed = [0.06, -0.04, 0.08, -0.05][i] || 0.05;
      b.style.transform = `translateY(${sy * speed}px)`;
    });
  }, { passive: true });
})();

/* ════════════════════════════════════════
   8. PROJECT CARDS — tilt 3D au hover
════════════════════════════════════════ */
(function initTilt() {
  const cards = qsa('.project-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx   = rect.left + rect.width  / 2;
      const cy   = rect.top  + rect.height / 2;
      const dx   = (e.clientX - cx) / (rect.width  / 2);
      const dy   = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) translateY(-10px) scale(1.01)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition= 'transform 0.5s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition= 'transform 0.1s linear';
    });
  });
})();

/* ════════════════════════════════════════
   9. FORMULAIRE CONTACT
════════════════════════════════════════ */
(function initContactForm() {
  const btn     = qs('#formSubmit');
  const success = qs('#formSuccess');
  const inputs  = qsa('#formName, #formEmail, #formSubject, #formMsg');

  if (!btn) return;

  btn.addEventListener('click', () => {
    /* Validation simplifiée */
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        valid = false;
        input.style.borderColor = '#f43f5e';
        setTimeout(() => input.style.borderColor = '', 1800);
      }
    });
    if (!valid) {
      btn.classList.add('shake');
      setTimeout(() => btn.classList.remove('shake'), 500);
      return;
    }

    /* Animation d'envoi */
    const span = btn.querySelector('span');
    span.textContent = 'Envoi en cours…';
    btn.style.opacity = '0.75';
    btn.style.pointerEvents = 'none';

    setTimeout(() => {
      inputs.forEach(i => i.value = '');
      span.textContent = 'Envoyer le message';
      btn.style.opacity = '1';
      btn.style.pointerEvents = '';
      success.classList.add('show');
      setTimeout(() => success.classList.remove('show'), 4000);
    }, 1400);
  });
})();

/* ════════════════════════════════════════
   10. SMOOTH SCROLL pour les ancres
════════════════════════════════════════ */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 70;
      window.scrollTo({
        top: target.offsetTop - navH,
        behavior: 'smooth'
      });
    });
  });
})();

/* ════════════════════════════════════════
   11. ORBS — glow pulsé au hover
════════════════════════════════════════ */
(function initOrbGlow() {
  qsa('.orb-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.boxShadow = '0 0 32px rgba(168,85,247,0.3), 0 16px 40px rgba(168,85,247,0.18)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.boxShadow = '';
    });
  });
})();

/* ════════════════════════════════════════
   12. GLOWING ACCENT LINES on scroll
════════════════════════════════════════ */
(function initGlowLines() {
  const timelineCards = qsa('.timeline-card');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.boxShadow = '0 0 0 1.5px rgba(168,85,247,0.3), 0 16px 40px rgba(168,85,247,0.14)';
      }
    });
  }, { threshold: 0.3 });
  timelineCards.forEach(c => obs.observe(c));
})();

/* ════════════════════════════════════════
   13. MOBILE — désactiver tilt & cursor
════════════════════════════════════════ */
if ('ontouchstart' in window) {
  document.querySelectorAll('.project-card').forEach(c => {
    c.addEventListener('touchstart', () => c.classList.add('touch-hover'));
    c.addEventListener('touchend',   () => setTimeout(() => c.classList.remove('touch-hover'), 400));
  });
}

/* ════════════════════════════════════════
   14. GLOW CURSOR — animation CSS keyframe
════════════════════════════════════════ */
const glowStyle = document.createElement('style');
glowStyle.textContent = `
  @keyframes cursorPulse {
    0%,100% { opacity: 0.7; transform: translate(-50%,-50%) scale(1); }
    50%      { opacity: 1;   transform: translate(-50%,-50%) scale(1.15); }
  }
  .cursor-glow { animation: cursorPulse 3s ease-in-out infinite; }

  /* Shake pour validation form */
  @keyframes shake {
    0%,100% { transform: translateX(0); }
    20%,60% { transform: translateX(-6px); }
    40%,80% { transform: translateX(6px); }
  }
  .shake { animation: shake 0.45s ease !important; }

  /* Touch hover projet mobile */
  .touch-hover .project-overlay { opacity: 1 !important; }
  .touch-hover .project-tag     { transform: translateY(0) !important; }
`;
document.head.appendChild(glowStyle);

console.log(
  '%c✦ Soutoura Ndiaye Ba — Portfolio %c\n   Créatrice Digitale · Dakar, Sénégal ',
  'background:linear-gradient(135deg,#ec4899,#7c3aed);color:white;padding:4px 12px;font-weight:bold;border-radius:4px 4px 0 0;',
  'background:#1a0533;color:#c4b5fd;padding:4px 12px;border-radius:0 0 4px 4px;'
);
