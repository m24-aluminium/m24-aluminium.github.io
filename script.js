// Header on scroll
const header = document.querySelector('header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

// Mobile menu
document.querySelector('.burger').addEventListener('click', () => header.classList.toggle('open'));
document.querySelectorAll('.nav ul a').forEach(a => a.addEventListener('click', () => header.classList.remove('open')));

// Reveal on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), {threshold:.12, rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Hero parallax tilt
const facade = document.querySelector('.facade');
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('mousemove', e => {
    const x = (e.clientX / innerWidth - .5) * 10, y = (e.clientY / innerHeight - .5) * 8;
    facade.style.transform = `translate(${x}px, ${y}px)`;
  });
}

// Quote form (front-end only — connect to an email service or backend before launch)
document.getElementById('quote').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('ok').style.display = 'block';
  e.target.querySelectorAll('input, textarea').forEach(i => i.value = '');
});

document.getElementById('yr').textContent = new Date().getFullYear();
