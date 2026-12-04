/* ==========================================================
   Al Salhia — site interactions
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Current year in footer
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile menu
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Highlight the active navigation link as sections scroll into view
  const links = [...document.querySelectorAll('.main-nav .nav-link')];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            link.classList.toggle(
              'active',
              link.getAttribute('href') === `#${entry.target.id}`
            );
          });
        });
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Projects carousel — scroll-snap gallery with arrows, dots and keyboard support
  const viewport = document.getElementById('carouselViewport');
  const track = document.getElementById('carouselTrack');
  const prev = document.getElementById('carouselPrev');
  const next = document.getElementById('carouselNext');
  const dotsBox = document.getElementById('carouselDots');
  const counter = document.getElementById('carouselCounter');

  if (viewport && track && prev && next && dotsBox && counter) {
    const slides = [...track.querySelectorAll('.carousel-slide')];
    let index = 0;

    const perView = () => (window.innerWidth <= 580 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
    const maxIndex = () => Math.max(0, slides.length - perView());

    function buildDots() {
      dotsBox.innerHTML = '';
      for (let i = 0; i <= maxIndex(); i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (i === index ? ' active' : '');
        dot.setAttribute('aria-label', `Go to project set ${i + 1}`);
        dot.setAttribute('aria-selected', String(i === index));
        dot.addEventListener('click', () => goTo(i));
        dotsBox.appendChild(dot);
      }
    }

    function update() {
      const base = slides[0].offsetLeft;
      let closest = 0;
      let smallest = Infinity;
      slides.forEach((slide, i) => {
        const distance = Math.abs(slide.offsetLeft - base - viewport.scrollLeft);
        if (distance < smallest) { smallest = distance; closest = i; }
      });
      index = Math.min(closest, maxIndex());
      [...dotsBox.children].forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-selected', String(i === index));
      });
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      prev.disabled = index === 0;
      next.disabled = index >= maxIndex();
    }

    function goTo(target) {
      index = Math.max(0, Math.min(target, maxIndex()));
      viewport.scrollTo({
        left: slides[index].offsetLeft - slides[0].offsetLeft,
        behavior: 'smooth'
      });
      update();
    }

    prev.addEventListener('click', () => goTo(index - 1));
    next.addEventListener('click', () => goTo(index + 1));
    viewport.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    viewport.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); goTo(index + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(index - 1); }
    });
    window.addEventListener('resize', () => {
      buildDots();
      goTo(Math.min(index, maxIndex()));
    });

    buildDots();
    update();
  }

  // Quote form — compose a ready-to-send text message to the business
  const form = document.getElementById('quoteForm');
  const note = document.getElementById('formNote');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = document.getElementById('qName').value.trim();
      const phone = document.getElementById('qPhone').value.trim();
      const service = document.getElementById('qService').value;
      const message = document.getElementById('qMessage').value.trim();

      const body = [
        'Hello Al Salhia, I would like a free quote.',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        message ? `Message: ${message}` : ''
      ].filter(Boolean).join('\n');

      if (note) {
        note.textContent = 'Opening your messaging app with the request ready to send.';
        note.style.color = '#a3b563';
      }

      window.location.href = `sms:+639630018809?body=${encodeURIComponent(body)}`;
    });
  }
});
