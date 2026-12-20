const certs = [
 {title:'On-the-Job Training',issuer:'SorSU – Office of the Registrar',date:'July 31, 2026',category:'Professional',image:'ojt.jpg'},
 {title:'Youth Development Worker',issuer:'DSWD Field Office V',date:'June 5, 2026',category:'Community',image:'youth-worker.webp'},
 {title:'Tara, Basa! Tutor Recognition',issuer:'DSWD Field Office V',date:'June 13, 2025',category:'Community',image:'tutor.webp'},
 {title:'Capacity Building for Tutors',issuer:'DSWD Field Office V',date:'April 4, 2025',category:'Community',image:'tutor-training.jpg'},
 {title:'Introduction to JavaScript',issuer:'Sololearn',date:'March 11, 2025',category:'Technology',image:'javascript.webp'},
 {title:'Introduction to CSS',issuer:'Sololearn',date:'March 10, 2025',category:'Technology',image:'css.webp'},
 {title:'Introduction to HTML',issuer:'Sololearn',date:'March 10, 2025',category:'Technology',image:'html.webp'},
 {title:'NSTP – Civic Welfare Training Services',issuer:'Sorsogon State University',date:'June 10, 2024',category:'Community',image:'nstp.jpg'},
 {title:'Techno Henyo Game Participation',issuer:'SorSU Computing Society',date:'May 8, 2024',category:'Activities',image:'techno-henyo.jpg'},
 {title:'Emergency First Aid Training',issuer:'Philippine Red Cross',date:'February 18, 2024',category:'Activities',image:'first-aid.webp'}
];
const grid = document.querySelector('#certificate-grid');
const dialog = document.querySelector('#certificate-dialog');
const dialogImg = document.querySelector('#dialog-img');
const title = document.querySelector('#dialog-title');
const details = document.querySelector('#dialog-details');
let currentFilter = 'All', currentIndex = 0, visible = certs, lastTrigger = null;
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver = null;
function renderCertificates(filter) {
 currentFilter = filter;
 visible = certs.filter(c => filter === 'All' || c.category === filter);
 grid.querySelectorAll('.certificate-card').forEach(card => revealObserver?.unobserve(card));
 grid.replaceChildren(...visible.map((c,i) => {
  const card = document.createElement('button');
  card.className = 'certificate-card'; card.type = 'button';
  card.setAttribute('aria-label', 'View certificate: ' + c.title);
  card.innerHTML = '<div class="certificate-cover"><img loading="lazy" decoding="async" alt="" src="assets/'+c.image+'"><span class="certificate-preview">View certificate</span></div><div class="certificate-info"><p class="small-label">'+c.category+'</p><h3>'+c.title+'</h3><p>'+c.issuer+'</p><p class="certificate-date">'+c.date+'</p></div>';
  card.addEventListener('click', () => { lastTrigger = card; currentIndex = i; showCertificate(); dialog.showModal(); document.body.style.overflow = 'hidden'; document.querySelector('#close-dialog').focus(); });
  return card;
 }));
 watchReveal(grid.querySelectorAll('.certificate-card'));
 document.querySelector('#filter-status').textContent = visible.length+' certificates shown.';
 document.querySelectorAll('.filter').forEach(button => {
  const active = button.dataset.filter === currentFilter;
  button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active));
 });
}
function showCertificate() {
 const c = visible[currentIndex];
 dialogImg.src = 'assets/'+c.image; dialogImg.alt = c.title+' certificate awarded to Robylyn Flores';
 title.textContent = c.title; details.textContent = c.issuer+' · '+c.date;
 document.querySelector('#prev-certificate').disabled = visible.length === 1;
 document.querySelector('#next-certificate').disabled = visible.length === 1;
}
function stepCertificate(step) { currentIndex = (currentIndex + step + visible.length) % visible.length; showCertificate(); }
document.querySelectorAll('.filter').forEach(b => b.addEventListener('click', () => renderCertificates(b.dataset.filter)));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.querySelector('#prev-certificate').addEventListener('click', () => stepCertificate(-1));
document.querySelector('#next-certificate').addEventListener('click', () => stepCertificate(1));
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') stepCertificate(-1); if (e.key === 'ArrowRight') stepCertificate(1); });
dialog.addEventListener('close', () => { document.body.style.overflow = ''; lastTrigger?.focus(); });
renderCertificates('All');
const themeButton = document.querySelector('#theme-toggle');
function setTheme(theme) {
 document.documentElement.dataset.theme = theme;
 const dark = theme === 'dark';
 themeButton.querySelector('span').textContent = dark ? '☀' : '☾';
 themeButton.setAttribute('aria-label', 'Switch to '+(dark?'light':'dark')+' mode');
 try { localStorage.setItem('robylyn-theme',theme); } catch {}
}
let theme = 'light';
try { theme = localStorage.getItem('robylyn-theme') || 'light'; } catch {}
setTheme(theme === 'dark' ? 'dark':'light');
themeButton.addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light':'dark'));
const menuButton = document.querySelector('#menu-toggle');
const nav = document.querySelector('#nav');
function toggleMenu(open) { nav.classList.toggle('open',open); menuButton.setAttribute('aria-expanded',String(open)); menuButton.setAttribute('aria-label',open?'Close menu':'Open menu'); menuButton.querySelector('span').textContent = open?'×':'☰'; }
menuButton.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if(e.key==='Escape' && nav.classList.contains('open')) {toggleMenu(false); menuButton.focus();} });
const sections = [...document.querySelectorAll('main section[id]')];
function updateNav() {
 const offset = window.innerHeight * .32;
 let current = sections[0].id;
 for(const section of sections) if(section.getBoundingClientRect().top <= offset) current=section.id;
 if(window.scrollY+window.innerHeight >= document.documentElement.scrollHeight-8) current='contact';
 nav.querySelectorAll('a').forEach(a => {const active=a.hash==='#'+current; a.classList.toggle('active',active); if(active)a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');});
}
window.addEventListener('scroll',updateNav,{passive:true}); updateNav();
// Animate elements once as they come into view; stagger grouped cards.
function watchReveal(elements) {
 if (!revealObserver || motionPreference.matches) return;
 elements.forEach((element, index) => {
  element.style.setProperty('--reveal-delay', Math.min(index % 3, 2) * 85 + 'ms');
  element.classList.add('reveal-pending');
  revealObserver.observe(element);
 });
}
function initializeReveal() {
 if (!('IntersectionObserver' in window) || motionPreference.matches) return;
 revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
   if (!entry.isIntersecting) return;
   entry.target.classList.remove('reveal-pending');
   entry.target.classList.add('reveal');
   revealObserver.unobserve(entry.target);
  });
 }, {threshold: 0.08, rootMargin: '0px 0px 0px 0px'});
 watchReveal(document.querySelectorAll('.section-head, .about-story, .education, .skill-card, .timeline-date, .timeline-card, .certificate-card, .contact-copy, .contact-details'));
}
initializeReveal();
motionPreference.addEventListener?.('change', event => {
 if (event.matches) {
  revealObserver?.disconnect();
  revealObserver = null;
  document.querySelectorAll('.reveal-pending').forEach(element => element.classList.remove('reveal-pending'));
 }
});
// Avoid leaving content invisible if a visitor tabs or follows an anchor quickly.
document.addEventListener('focusin', event => {
 const pending = event.target.closest?.('.reveal-pending');
 if (pending) {
  pending.classList.remove('reveal-pending');
  revealObserver?.unobserve(pending);
 }
});
const scrollProgress = document.querySelector('.scroll-progress');
let progressScheduled = false;
function updateScrollProgress() {
 progressScheduled = false;
 const range = document.documentElement.scrollHeight - window.innerHeight;
 const progress = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
 scrollProgress.style.transform = 'scaleX(' + progress + ')';
}
window.addEventListener('scroll', () => {
 if (!progressScheduled) {
  progressScheduled = true;
  requestAnimationFrame(updateScrollProgress);
 }
}, {passive:true});
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();
document.querySelector('#year').textContent = new Date().getFullYear();
