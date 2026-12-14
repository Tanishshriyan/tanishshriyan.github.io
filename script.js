const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

$$('.archive-grid a').forEach(card => {
  const image = $('img', card);
  if (!image) return;
  const file = image.getAttribute('src');
  if (file && !file.startsWith('certificates/')) {
    const asset = `certificates/${file}`;
    image.src = asset;
    card.href = asset;
  }
});

const menuToggle = $('#menuToggle');
const siteNav = $('#siteNav');
menuToggle?.addEventListener('click', () => {
  const open = siteNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
$$('.site-nav a').forEach(link => link.addEventListener('click', () => {
  siteNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;
$$('.reveal').forEach((element, index) => {
  if (revealObserver) {
    element.style.transitionDelay = `${Math.min(index * 35, 220)}ms`;
    revealObserver.observe(element);
  } else element.classList.add('visible');
});

const navLinks = $$('.site-nav a');
const sections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
const sectionObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    }
  });
}, { rootMargin: '-35% 0px -55% 0px' }) : null;
sections.forEach(section => sectionObserver?.observe(section));

const copyEmail = $('#copyEmail');
copyEmail?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('#emailAddress').textContent.trim());
    copyEmail.textContent = 'Copied';
    setTimeout(() => { copyEmail.textContent = 'Copy email'; }, 1800);
  } catch {
    copyEmail.textContent = 'Select email above';
    setTimeout(() => { copyEmail.textContent = 'Copy email'; }, 1800);
  }
});
