// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const navbar = document.getElementById('navbar');
menuBtn.addEventListener('click', () => {
  const open = navbar.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? '✕' : '☰';
});
navbar.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navbar.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
  menuBtn.textContent = '☰';
}));

// Scroll reveal
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
// Fallback: reveal anything already in view even if IntersectionObserver is delayed
function revealInView(){document.querySelectorAll('.reveal:not(.visible)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*0.92&&r.bottom>0)el.classList.add('visible');});}
addEventListener('scroll',revealInView,{passive:true});
addEventListener('resize',revealInView);
requestAnimationFrame(revealInView); setTimeout(revealInView,600);

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.navbar a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => spy.observe(s));

document.getElementById('year').textContent = new Date().getFullYear();
