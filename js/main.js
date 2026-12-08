function initPills() {
  document.querySelectorAll('.pill').forEach((p) => {
    p.addEventListener('click', () => {
      document.querySelectorAll('.pill').forEach((x) => x.classList.remove('active'));
      p.classList.add('active');
      filterProducts(p.dataset.filter);
    });
  });
}

function filterProducts(filter) {
  document.querySelectorAll('.pcard').forEach((c) => {
    const cat = c.dataset.cat;
    const map = { burgers: 'burger', bifes: 'bife', linguicas: 'linguica', nuggets: 'nugget', todos: 'todos' };
    const target = map[filter] || filter;
    const show = target === 'todos' || cat === target;
    c.style.display = show ? '' : 'none';
  });
}

function initTabs() {
  document.querySelectorAll('.tab').forEach((t) => {
    t.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach((x) => x.classList.remove('active'));
      t.classList.add('active');
    });
  });
}

function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

function initCarouselDots() {
  const carousel = document.querySelector('.carousel');
  const dots = document.querySelectorAll('.dot');
  if (!carousel || !dots.length) return;
  carousel.addEventListener('scroll', () => {
    const idx = Math.round(carousel.scrollLeft / (carousel.scrollWidth / dots.length));
    dots.forEach((d, i) => d.classList.toggle('active', i === idx));
  });
  dots.forEach((d, i) => {
    d.addEventListener('click', () => {
      const card = carousel.children[i];
      if (card) carousel.scrollTo({ left: card.offsetLeft - 16, behavior: 'smooth' });
    });
  });
}

function initCounters() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseInt(el.dataset.count, 10);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          let v = 0;
          const step = Math.max(1, Math.ceil(target / 60));
          const timer = setInterval(() => {
            v += step;
            if (v >= target) { v = target; clearInterval(timer); }
            el.textContent = v.toLocaleString('pt-BR');
          }, 20);
          io.unobserve(el);
        }
      });
    });
    io.observe(el);
  });
}

function initFaq() {
  document.querySelectorAll('.faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      const a = q.nextElementSibling;
      if (!a || !a.classList.contains('faq-a')) return;
      const open = a.classList.contains('open');
      document.querySelectorAll('.faq-a').forEach((x) => { x.style.maxHeight = null; x.classList.remove('open'); });
      document.querySelectorAll('.faq-q').forEach((x) => x.classList.remove('open'));
      if (!open) { a.style.maxHeight = a.scrollHeight + 'px'; a.classList.add('open'); q.classList.add('open'); }
    });
  });
}

function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / h * 100) + '%';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initPills();
  initTabs();
  initReveal();
  initCarouselDots();
  initCounters();
  initFaq();
  initScrollProgress();
});