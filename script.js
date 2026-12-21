const nav = document.getElementById('nav');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Nav: solid once past the hero
const hero = document.querySelector('.hero');
const onScroll = () => {
  nav.classList.toggle('is-solid', scrollY > hero.offsetHeight - 90);
  parallax();
};
addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
document.querySelector('.burger').addEventListener('click', () => nav.classList.toggle('is-open'));
document.querySelectorAll('.nav__links a').forEach(a => a.addEventListener('click', () => nav.classList.remove('is-open')));

// Reveal on scroll
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Services: hover / scroll-activated image swap
const items = [...document.querySelectorAll('.svc__list li')];
const imgs = [...document.querySelectorAll('.svc__media img')];
const badge = document.getElementById('svcBadge');
const activate = key => {
  items.forEach(li => li.classList.toggle('is-active', li.dataset.key === key));
  imgs.forEach(im => im.classList.toggle('is-active', im.dataset.key === key));
  badge.textContent = `${String(+key + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
};
items.forEach(li => {
  li.addEventListener('mouseenter', () => activate(li.dataset.key));
  li.addEventListener('click', () => activate(li.dataset.key));
});
if (matchMedia('(pointer: coarse)').matches) {
  const svcIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) activate(e.target.dataset.key);
  }), { rootMargin: '-45% 0px -45% 0px' });
  items.forEach(li => svcIO.observe(li));
}

// Band parallax
const band = document.querySelector('.band');
const bandMedia = document.querySelector('.band__media');
function parallax() {
  if (reduce) return;
  const r = band.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
  bandMedia.style.transform = `translate3d(0, ${p * -60}px, 0)`;
}
onScroll();

// Quote form (front-end only: connect to an email service or backend before launch)
document.getElementById('quote').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('ok').textContent = 'Thank you. We’ll be in touch shortly to arrange your free quotation.';
  e.target.reset();
});

document.getElementById('yr').textContent = new Date().getFullYear();
