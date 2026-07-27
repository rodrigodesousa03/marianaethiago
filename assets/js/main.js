// ==========================================================================
// Mariana & Thiago — Wedding site
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNavbar();
  initCountdown();
  initReveal();
  initCarousel();
  initGifts();
  initInfoTabs();
  initBackToTop();
});

/* ---------------------------------------------------------------------- */
/* Preloader                                                              */
/* ---------------------------------------------------------------------- */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('is-hidden'), 400);
  });
}

/* ---------------------------------------------------------------------- */
/* Navbar: scroll state, mobile toggle, scroll progress                   */
/* ---------------------------------------------------------------------- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const progressBar = document.getElementById('scrollProgressBar');

  function onScroll() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 60);

    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = progress + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('is-open');
    navToggle.classList.toggle('is-open');
  });

  navLinks.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      navToggle.classList.remove('is-open');
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Countdown                                                              */
/* ---------------------------------------------------------------------- */
function initCountdown() {
  // Andirá, PR -> horário de Brasília (UTC-3)
  const WEDDING_DATE = new Date('2026-12-04T19:00:00-03:00').getTime();

  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    minutes: document.getElementById('cd-minutes'),
    seconds: document.getElementById('cd-seconds'),
  };

  function tick() {
    const now = Date.now();
    const diff = WEDDING_DATE - now;

    if (diff <= 0) {
      els.days.textContent = '00';
      els.hours.textContent = '00';
      els.minutes.textContent = '00';
      els.seconds.textContent = '00';
      clearInterval(timer);
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    els.days.textContent = String(days).padStart(2, '0');
    els.hours.textContent = String(hours).padStart(2, '0');
    els.minutes.textContent = String(minutes).padStart(2, '0');
    els.seconds.textContent = String(seconds).padStart(2, '0');
  }

  tick();
  const timer = setInterval(tick, 1000);
}

/* ---------------------------------------------------------------------- */
/* Scroll reveal animations                                               */
/* ---------------------------------------------------------------------- */
function initReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((item) => observer.observe(item));
}

/* ---------------------------------------------------------------------- */
/* Carousel                                                               */
/* ---------------------------------------------------------------------- */
function initCarousel() {
  const track = document.getElementById('carouselTrack');
  const slides = Array.from(track.children);
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');

  let index = 0;
  let autoplayTimer = null;
  const AUTOPLAY_MS = 5000;

  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === 0 ? ' is-active' : '');
    dot.setAttribute('aria-label', 'Ir para a foto ' + (i + 1));
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function render() {
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
  }

  function goTo(i) {
    index = (i + slides.length) % slides.length;
    render();
    restartAutoplay();
  }

  function next() { goTo(index + 1); }
  function prev() { goTo(index - 1); }

  function restartAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(next, AUTOPLAY_MS);
  }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Touch swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  track.addEventListener('touchend', (e) => {
    const delta = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(delta) > 40) delta > 0 ? prev() : next();
  }, { passive: true });

  render();
  restartAutoplay();
}

/* ---------------------------------------------------------------------- */
/* Gifts + Pix modal                                                      */
/* ---------------------------------------------------------------------- */

// TODO: quando a chave Pix estiver definida, preencher PIX_KEY abaixo.
// Enquanto estiver vazia, o modal mostra "chave em breve" para o convidado.
const PIX_KEY = '';

// Itens menores são "cota" de contribuição (o valor total é maior, e pode ser
// presenteado por vários convidados); itens maiores já representam o valor cheio.
const GIFTS = [
  { id: 'nordeste', name: 'Cota - Viagem para o Nordeste', desc: 'Ajude a construir a lua de mel dos sonhos pelas praias do Nordeste.', price: 150, icon: '🏖️', category: 'lua-de-mel' },
  { id: 'passagem', name: 'Passagens Aéreas', desc: 'Uma contribuição maior para as passagens da nossa lua de mel.', price: 900, icon: '🛫', category: 'lua-de-mel' },
  { id: 'internacional', name: 'Cota - Viagem Internacional', desc: 'Uma contribuição para conhecermos um novo país juntos.', price: 250, icon: '✈️', category: 'lua-de-mel' },
  { id: 'hospedagem', name: 'Pacote de Hospedagem', desc: 'Três noites em uma pousada charmosa durante a lua de mel.', price: 1200, icon: '🏨', category: 'lua-de-mel' },
  { id: 'jantar-lua-de-mel', name: 'Jantar à Luz de Velas', desc: 'Um jantar romântico para celebrar o início da nossa vida de casados.', price: 180, icon: '🍽️', category: 'lua-de-mel' },
  { id: 'lua-de-mel-completa', name: 'Lua de Mel Completa', desc: 'Para quem quiser presentear a viagem inteira, com todo o carinho.', price: 5000, icon: '🌅', category: 'lua-de-mel' },
  { id: 'massagem', name: 'Massagem Relaxante', desc: 'Um momento de relaxamento a dois depois de toda a correria do casamento.', price: 150, icon: '💆', category: 'bem-estar' },
  { id: 'day-spa', name: 'Day Spa a Dois', desc: 'Um dia inteiro de cuidados e bem-estar para o casal.', price: 280, icon: '🧖', category: 'bem-estar' },
  { id: 'spa-completo', name: 'Final de Semana de Spa', desc: 'Uma escapadinha completa de descanso para o casal.', price: 950, icon: '🌿', category: 'bem-estar' },
  { id: 'spa-resort', name: 'Fim de Semana em Spa Resort', desc: 'Uma estadia completa em um resort de bem-estar, com tudo incluso.', price: 2000, icon: '🧘', category: 'bem-estar' },
  { id: 'panelas', name: 'Jogo de Panelas', desc: 'Para equipar a cozinha do nosso novo lar.', price: 320, icon: '🍳', category: 'casa-nova' },
  { id: 'eletro', name: 'Cota - Eletrodomésticos', desc: 'Uma ajuda para os equipamentos da nossa casa nova.', price: 250, icon: '🧺', category: 'casa-nova' },
  { id: 'geladeira', name: 'Geladeira Nova', desc: 'Uma contribuição maior para equipar a cozinha da nossa casa nova.', price: 1500, icon: '🧊', category: 'casa-nova' },
  { id: 'enxoval', name: 'Enxoval de Cama', desc: 'Roupas de cama novinhas para o nosso quarto.', price: 350, icon: '🛏️', category: 'casa-nova' },
  { id: 'moveis-sala', name: 'Móveis para a Sala', desc: 'Uma ajuda para montar a sala do nosso novo lar.', price: 3000, icon: '🛋️', category: 'casa-nova' },
  { id: 'reforma-cozinha', name: 'Reforma da Cozinha', desc: 'Uma contribuição maior para deixarmos a cozinha do nosso jeito.', price: 4000, icon: '🔨', category: 'casa-nova' },
  { id: 'livre', name: 'Contribuição Livre', desc: 'Quer nos presentear com outro valor? Fique à vontade.', price: null, icon: '💛', category: 'livre' },
];

function formatBRL(value) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function initGifts() {
  const grid = document.getElementById('giftsGrid');
  const filters = document.getElementById('giftsFilters');
  const modal = document.getElementById('giftModal');
  const modalClose = document.getElementById('modalClose');
  const modalGiftName = document.getElementById('modalGiftName');
  const modalGiftValue = document.getElementById('modalGiftValue');
  const modalPixArea = document.getElementById('modalPixArea');

  function renderGifts(filter) {
    grid.innerHTML = '';
    const list = filter === 'todos' ? GIFTS : GIFTS.filter((g) => g.category === filter);

    list.forEach((gift) => {
      const card = document.createElement('div');
      card.className = 'gift-card';
      card.innerHTML = `
        <div class="gift-icon">${gift.icon}</div>
        <h3>${gift.name}</h3>
        <p>${gift.desc}</p>
        <div class="gift-price">${gift.price ? formatBRL(gift.price) : 'Valor livre'}</div>
        <button class="btn btn-primary gift-btn" data-id="${gift.id}">Presentear</button>
      `;
      grid.appendChild(card);
    });

    grid.querySelectorAll('.gift-btn').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.id));
    });
  }

  function openModal(id) {
    const gift = GIFTS.find((g) => g.id === id);
    if (!gift) return;

    modalGiftName.textContent = gift.name;
    modalGiftValue.textContent = gift.price ? formatBRL(gift.price) : 'Valor a combinar';

    if (PIX_KEY) {
      modalPixArea.innerHTML = `
        <p>Copie a chave Pix abaixo para presentear:</p>
        <p class="pix-key">${PIX_KEY}</p>
        <button class="btn btn-outline" id="copyPixBtn">Copiar chave Pix</button>
      `;
      document.getElementById('copyPixBtn').addEventListener('click', () => {
        navigator.clipboard.writeText(PIX_KEY);
        const btn = document.getElementById('copyPixBtn');
        btn.textContent = 'Copiado! 💛';
        setTimeout(() => (btn.textContent = 'Copiar chave Pix'), 2000);
      });
    } else {
      modalPixArea.innerHTML = `
        <p>A chave Pix e o QR Code para este presente estarão disponíveis em breve. Volte aqui mais perto da data ou fale diretamente com os noivos. 💛</p>
      `;
    }

    modal.classList.add('is-open');
  }

  function closeModal() {
    modal.classList.remove('is-open');
  }

  filters.querySelectorAll('.gift-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      filters.querySelectorAll('.gift-filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderGifts(btn.dataset.filter);
    });
  });

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  renderGifts('todos');
}

/* ---------------------------------------------------------------------- */
/* Informações Úteis: tabs                                                */
/* ---------------------------------------------------------------------- */
function initInfoTabs() {
  const tabsWrap = document.getElementById('infoTabs');
  if (!tabsWrap) return;

  const tabs = Array.from(tabsWrap.querySelectorAll('[data-tab]'));
  const panels = Array.from(document.querySelectorAll('.info-panel'));

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('is-active'));
      panels.forEach((p) => p.classList.remove('is-active'));

      tab.classList.add('is-active');
      const panel = panels.find((p) => p.dataset.panel === tab.dataset.tab);
      if (panel) panel.classList.add('is-active');
    });
  });
}

/* ---------------------------------------------------------------------- */
/* Back to top                                                            */
/* ---------------------------------------------------------------------- */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}
