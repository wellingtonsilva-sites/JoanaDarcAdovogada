const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');
const mobile = window.matchMedia('(max-width: 52rem)');

function setMenu(open) {
  header.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

menu.addEventListener('click', (event) => {
  if (mobile.matches && event.target.closest('a')) setMenu(false);
});

header.addEventListener('keydown', (event) => {
  if (!mobile.matches || event.key !== 'Escape' || !header.classList.contains('menu-open')) return;
  setMenu(false);
  menuButton.focus();
});

mobile.addEventListener('change', () => setMenu(false));
menuButton.hidden = false;
header.classList.add('menu-ready');
