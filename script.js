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
const certificationIntro = $('#certifications .section-intro');
if (certificationIntro) certificationIntro.remove();
const certificationTitle = $('#certifications-title');
if (certificationTitle) certificationTitle.textContent = 'Certificates';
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

const ransomProject = $('.project-featured .project-main');
if (ransomProject) {
  const caseStudy = document.createElement('details');
  caseStudy.className = 'case-study';
  caseStudy.innerHTML = `<summary>Open technical case study</summary><div class="case-study-grid">
    <section class="case-study-block"><h4>Overview</h4><p>RansomGuard explores early ransomware detection on Windows by connecting filesystem and process observations to behavioral scoring and operator response. The public repository describes it as a serious prototype, not a production endpoint security product.</p></section>
    <section class="case-study-block"><h4>Implementation</h4><ul><li>Filesystem and process monitoring</li><li>Temporal behavioral analysis and feature extraction</li><li>ML-based suspicious activity scoring</li><li>FastAPI dashboard, alerts, and response actions</li><li>PID-tracked process-level containment</li></ul></section>
    <section class="case-study-block"><h4>Architecture</h4><p>Monitor events → build behavioral fingerprint → score activity → persist events and alerts → surface an operator decision → contain a tracked process when policy allows.</p></section>
    <section class="case-study-block"><h4>Machine-learning contract</h4><p class="feature-contract">V3 validated classifier contract: 18 features<br>Telemetry schema: 85 fields<br><br>These are separate layers. The wider 85-field telemetry schema is not presented as an 85-feature validated classifier.</p></section>
    <section class="case-study-block"><h4>Evaluation</h4><p>Evaluation records are kept separate by experiment: model evaluation, locked test partition, operational timing, and benign-workload checks. This portfolio does not combine those categories or publish unsupported accuracy, latency, or overhead figures.</p></section>
    <section class="case-study-block"><h4>Limitations</h4><p>The current implementation is Windows-focused and prototype-scoped. The repository explicitly notes limits around kernel-mode visibility, zero-day guarantees, and enterprise hardening.</p></section>
  </div>`;
  ransomProject.append(caseStudy);
}

const phishingProject = [...$$('.project')].find(project => project.querySelector('h3')?.textContent.includes('Phishing'));
if (phishingProject) {
  const workflow = document.createElement('div');
  workflow.className = 'phishing-workflow';
  workflow.setAttribute('aria-label', 'Phishing detection workflow');
  workflow.innerHTML = '<div class="phishing-step"><strong>1 · URL</strong><span>Submitted link</span></div><div class="phishing-step"><strong>2 · Features</strong><span>URL feature extraction</span></div><div class="phishing-step"><strong>3 · Model</strong><span>ML prediction</span></div><div class="phishing-step"><strong>4 · Rules</strong><span>Risk-enhanced recall</span></div><div class="phishing-step"><strong>5 · Dashboard</strong><span>Flask API result</span></div>';
  phishingProject.querySelector('.project-main')?.insertBefore(workflow, phishingProject.querySelector('.tags'));
}

const orchestrateProject = [...$$('.project')].find(project => project.querySelector('h3')?.textContent.includes('Orchestrate'));
orchestrateProject?.remove();
$$('.archive-grid small').forEach(item => { item.textContent = 'Participation certificate'; });
const archiveHeading = $('.archive-heading h3');
if (archiveHeading) archiveHeading.textContent = 'Competition certificate archive';
const archiveNote = $('.archive-note');
if (archiveNote) archiveNote.textContent = 'Five genuine certificate assets are available here.';
