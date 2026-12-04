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
