const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];

const menuToggle = $('#menuToggle');
const mobileNav = $('#mobileNav');
menuToggle?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
$$('.mobile-nav a').forEach(link => link.addEventListener('click', () => {
  mobileNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$('.reveal').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 35, 280)}ms`;
  revealObserver.observe(element);
});

$$('.filter').forEach(button => button.addEventListener('click', () => {
  $$('.filter').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const filter = button.dataset.filter;
  $$('.project-card').forEach(card => card.classList.toggle('hidden', filter !== 'all' && !card.dataset.category.includes(filter)));
}));

const pages = $$('.certificate-page');
const nextCert = $('#nextCert');
const prevCert = $('#prevCert');
const bookCount = $('#bookCount');
const bookCover = $('.book-cover');
let currentPage = 0;
function updateBook() {
  bookCover.classList.toggle('open', currentPage > 0);
  pages.forEach((page, index) => page.classList.toggle('flipped', index < Math.max(currentPage - 1, 0)));
  bookCount.textContent = String(Math.min(currentPage + 1, pages.length)).padStart(2, '0');
  prevCert.disabled = currentPage === 0;
  nextCert.disabled = currentPage === pages.length;
}
nextCert?.addEventListener('click', () => { if (currentPage < pages.length) { currentPage += 1; updateBook(); } });
prevCert?.addEventListener('click', () => { if (currentPage > 0) { currentPage -= 1; updateBook(); } });
updateBook();

const glow = $('.cursor-glow');
window.addEventListener('pointermove', event => {
  if (window.matchMedia('(pointer:fine)').matches) glow.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
});

// Keep the timeline focused on education and current direction.
$$('.timeline-item').slice(1, 3).forEach(item => item.remove());
const degreeEntry = $('.timeline-item.current > div');
if (degreeEntry) {
  const detail = document.createElement('p');
  detail.className = 'degree-detail';
  detail.textContent = 'Current focus: cybersecurity · machine learning · AI agents · web development';
  degreeEntry.append(detail);
}

const hackathonStat = [...document.querySelectorAll('.hero-stats span')].find(item => item.textContent.includes('AI hackathon'));
if (hackathonStat) {
  hackathonStat.textContent = 'hackathons attended';
  hackathonStat.previousElementSibling.textContent = '05';
}

const orchestrateCard = [...document.querySelectorAll('.project-card')].find(card => card.querySelector('h3')?.textContent.includes('Orchestrate'));
if (orchestrateCard) {
  const results = document.createElement('div');
  results.className = 'orchestrate-results';
  results.innerHTML = '<div class="orchestrate-results-header"><span>Edition</span><span>Rank</span><span>Percentile</span></div>' + [
    ['Dec 2026', '#1395', '—'], ['Oct 2026', '#1774', 'Top 44%'], ['Sep 2026', '#1967', 'Top 65%'],
    ['Aug 2026', '#1056', 'Top 54%'], ['Jun 2026', '#942', 'Top 54%'], ['May 2026', '#904', 'Top 68%']
  ].map(([edition, rank, percentile]) => `<div class="orchestrate-result"><span>${edition}</span><strong>${rank}</strong><span>${percentile}</span></div>`).join('');
  orchestrateCard.querySelector('.project-content')?.insertBefore(results, orchestrateCard.querySelector('.project-arrow'));
}

const themeToggle = document.createElement('button');
themeToggle.className = 'theme-toggle';
themeToggle.type = 'button';
themeToggle.setAttribute('aria-label', 'Switch to light mode');
$('.header-actions')?.insertBefore(themeToggle, $('.header-button'));
const savedTheme = localStorage.getItem('tanish-theme');
if (savedTheme === 'light') document.body.dataset.theme = 'light';
function updateThemeToggle() {
  const light = document.body.dataset.theme === 'light';
  themeToggle.textContent = light ? '☾' : '☼';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
}
themeToggle.addEventListener('click', () => {
  const light = document.body.dataset.theme === 'light';
  document.body.dataset.theme = light ? 'dark' : 'light';
  localStorage.setItem('tanish-theme', light ? 'dark' : 'light');
  updateThemeToggle();
});
updateThemeToggle();
