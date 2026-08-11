/* =========================================================
   DUARTES BEAUTY — script.js
   1. Header com sombra ao rolar
   2. Menu mobile (hambúrguer)
   3. Animações de entrada (IntersectionObserver)
   4. Carrossel reutilizável (touch/swipe + setas + dots + autoplay)
      — funciona com 1 ou vários itens visíveis por vez, em qualquer tela
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initRevealOnScroll();
  initCarousels();
  initFooterYear();
});

/* ---------- 0. Ano do rodapé (sempre atualizado, sem precisar editar o HTML) ---------- */
function initFooterYear() {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------- 1. Header com sombra ---------- */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- 2. Menu mobile ---------- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // fecha o menu ao clicar em um link
  nav.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ---------- 3. Reveal on scroll ---------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => observer.observe(item));
}

/* ---------- 4. Carrossel reutilizável ---------- */
function initCarousels() {
  document.querySelectorAll('[data-carousel]').forEach(el => new Carousel(el));
}

class Carousel {
  constructor(root) {
    this.root = root;
    this.track = root.querySelector('[data-carousel-track]');
    this.slides = Array.from(this.track.children);
    this.prevBtn = root.querySelector('[data-carousel-prev]');
    this.nextBtn = root.querySelector('[data-carousel-next]');
    this.dotsWrap = root.querySelector('[data-carousel-dots]');
    this.autoplayDelay = Number(root.dataset.autoplay) || 0;

    this.index = 0;
    this.startX = 0;
    this.currentX = 0;
    this.isDragging = false;

    this.buildDots();
    this.bindEvents();
    this.goTo(0, true);
    this.startAutoplay();
  }

  // Só faz sentido "deslizar" quando o CSS não travou o track em grid
  // (algumas seções, como os pacotes no desktop, mostram tudo de uma vez).
  isSliding() {
    return getComputedStyle(this.track).display !== 'grid';
  }

  // Largura de um item visível (inclui o padding usado como respiro)
  slideWidth() {
    return this.slides[0]?.getBoundingClientRect().width || 0;
  }

  // Quanto dá pra deslizar no total (track menor que a área visível = 0)
  maxTranslate() {
    return Math.max(0, this.track.scrollWidth - this.root.clientWidth);
  }

  // Último "índice" alcançável, considerando quantos itens já ficam visíveis
  maxIndex() {
    const w = this.slideWidth();
    if (!w) return 0;
    return Math.max(0, Math.ceil(this.maxTranslate() / w));
  }

  buildDots() {
    if (!this.dotsWrap) return;
    this.slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.setAttribute('aria-label', `Ir para item ${i + 1}`);
      dot.addEventListener('click', () => this.goTo(i));
      this.dotsWrap.appendChild(dot);
    });
    this.dots = Array.from(this.dotsWrap.children);
  }

  bindEvents() {
    this.prevBtn?.addEventListener('click', () => this.goTo(this.index - 1));
    this.nextBtn?.addEventListener('click', () => this.goTo(this.index + 1));

    // Swipe / drag (touch e mouse)
    this.track.addEventListener('pointerdown', (e) => this.onPointerDown(e));
    this.track.addEventListener('pointermove', (e) => this.onPointerMove(e));
    this.track.addEventListener('pointerup', () => this.onPointerUp());
    this.track.addEventListener('pointerleave', () => this.onPointerUp());

    // Teclado (quando o carrossel está focado)
    this.root.setAttribute('tabindex', '0');
    this.root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.goTo(this.index - 1);
      if (e.key === 'ArrowRight') this.goTo(this.index + 1);
    });

    // Pausa autoplay ao interagir (mouse ou toque), retoma depois
    this.root.addEventListener('mouseenter', () => this.stopAutoplay());
    this.root.addEventListener('mouseleave', () => this.startAutoplay());
    this.root.addEventListener('focusin', () => this.stopAutoplay());
    this.root.addEventListener('focusout', () => this.startAutoplay());

    window.addEventListener('resize', () => this.goTo(this.index, true));
  }

  onPointerDown(e) {
    if (!this.isSliding()) return;
    this.isDragging = true;
    this.startX = e.clientX;
    this.track.style.transition = 'none';
    this.stopAutoplay();
  }

  onPointerMove(e) {
    if (!this.isDragging) return;
    this.currentX = e.clientX - this.startX;
    const base = -Math.min(this.index * this.slideWidth(), this.maxTranslate());
    this.track.style.transform = `translateX(${base + this.currentX}px)`;
  }

  onPointerUp() {
    if (!this.isDragging) return;
    this.isDragging = false;
    this.track.style.transition = '';

    const threshold = this.slideWidth() * 0.2;
    if (this.currentX > threshold) this.goTo(this.index - 1);
    else if (this.currentX < -threshold) this.goTo(this.index + 1);
    else this.goTo(this.index);

    this.currentX = 0;
  }

  goTo(i, silent = false) {
    if (!this.isSliding()) return; // no desktop o grid assume o layout (ex.: pacotes)

    const max = this.maxIndex();
    this.index = ((i % (max + 1)) + (max + 1)) % (max + 1);

    const translate = Math.min(this.index * this.slideWidth(), this.maxTranslate());
    this.track.style.transform = `translateX(-${translate}px)`;

    this.dots?.forEach((dot, di) => dot.classList.toggle('is-active', di === this.index));
    if (!silent) this.restartAutoplay();
  }

  // Avança automaticamente e volta pro início ao chegar no fim —
  // dá a sensação de loop contínuo, sem travar no último item.
  startAutoplay() {
    if (!this.autoplayDelay || !this.isSliding()) return;
    this.stopAutoplay();
    this.timer = setInterval(() => this.goTo(this.index + 1), this.autoplayDelay);
  }

  stopAutoplay() {
    clearInterval(this.timer);
  }

  restartAutoplay() {
    this.stopAutoplay();
    this.startAutoplay();
  }
}
