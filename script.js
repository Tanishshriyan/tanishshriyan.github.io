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

const heroProfile = $('.hero-profile');
if (heroProfile) {
  heroProfile.innerHTML = `<div class="hero-workflow" aria-label="RansomGuard engineering workflow overview">
    <p class="workflow-kicker">Engineering workflow · RansomGuard</p>
    <div class="workflow-flow">
      <div class="workflow-step"><strong>Observe</strong><span>Filesystem activity<br>Process behaviour</span><small>System signals</small></div>
      <div class="workflow-step"><strong>Analyse</strong><span>Temporal fingerprinting<br>Feature extraction</span><small>Behavioural analysis</small></div>
      <div class="workflow-step"><strong>Detect</strong><span>ML-based risk scoring<br>Suspicious activity alert</span><small>Decision signal</small></div>
      <div class="workflow-step"><strong>Respond</strong><span>Process-level<br>containment</span><small>Operator action</small></div>
    </div>
    <p class="workflow-caption">Architecture overview · not an application screenshot</p>
  </div><div class="profile-note"><span>Currently</span><strong>B.Tech in Computer Science Engineering</strong><small>NMAM Institute of Technology · 2026–2029</small></div>`;
}

const hero = $('.hero');
if (hero) {
  const achievement = document.createElement('section');
  achievement.className = 'achievement-section section-line';
  achievement.id = 'achievement';
  achievement.setAttribute('aria-labelledby', 'achievement-title');
  achievement.innerHTML = `<div class="container achievement-grid">
    <article class="achievement-card"><div><span class="achievement-label">HackerRank Orchestrate · Personal best</span><h2 id="achievement-title">Highest recorded placement · May 2026</h2><strong>Top 68<span>%</span></strong><p>AI-agent development and competitive problem solving. The percentage is the documented best placement across the recorded editions; it is not a live leaderboard claim.</p></div><footer><span>Rank #904</span><span>May 2026 edition</span></footer></article>
    <div class="achievement-history"><h3>Recorded edition history</h3><div class="achievement-row best"><span>May 2026</span><span>#904</span><span>Top 68% · personal best</span></div><div class="achievement-row"><span>June 2026</span><span>#942</span><span>Top 54%</span></div><div class="achievement-row"><span>August 2026</span><span>#1056</span><span>Top 54%</span></div><div class="achievement-row"><span>September 2026</span><span>#1967</span><span>Top 65%</span></div><div class="achievement-row"><span>October 2026</span><span>#1774</span><span>Top 44%</span></div><div class="achievement-row"><span>December 2026</span><span>#1395</span><span>Result recorded · no certificate asset</span></div><p class="achievement-note">Five certificate assets are available in the archive below; December has a documented result but no uploaded certificate.</p></div>
  </div>`;
  hero.after(achievement);
}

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
if (orchestrateProject) {
  const description = orchestrateProject.querySelector('.project-description');
  if (description) description.textContent = 'Six recorded Orchestrate results across May, June, August, September, October, and December 2026; five editions have certificate assets in this repository.';
  const editionCount = orchestrateProject.querySelector('.orchestrate-mini strong');
  if (editionCount) editionCount.textContent = '06';
  const editionLabel = orchestrateProject.querySelector('.orchestrate-mini span');
  if (editionLabel) editionLabel.textContent = 'results';
}
