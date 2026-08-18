const screen = document.querySelector('.character-screen');
const title = document.querySelector('[data-character-title]');
const introToggle = document.querySelector('.intro-toggle');
const menu = document.querySelector('.character-menu');
const characterButtons = [...document.querySelectorAll('button[data-character]')];
const characterEmblem = document.querySelector('[data-character-emblem]');
const characterCTA = document.querySelector('[data-character-cta]');

function setCharacter(name) {
  const normalizedName = String(name || 'SHINOBI').toUpperCase();
  screen.dataset.character = normalizedName;
  title.textContent = normalizedName;
  characterEmblem?.setAttribute('aria-label', normalizedName === 'RONIN' ? 'В макете RONIN эмблема отсутствует' : `Эмблема ${normalizedName}`);
  characterButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.character === normalizedName)));
}

function syncCharacterCTA() {
  if (!characterCTA) return;
  characterCTA.href = window.matchMedia('(max-width: 767px)').matches ? 'shinobi.html#pricing' : 'shinobi.html';
}

function setMenu(open) {
  screen?.classList.toggle('menu-open', open);
  menu?.setAttribute('aria-hidden', String(!open));
  document.querySelectorAll('.character-burger').forEach((button) => button.setAttribute('aria-expanded', String(open)));
}

document.querySelectorAll('.character-burger').forEach((button) => button.addEventListener('click', () => setMenu(true)));
document.querySelector('.character-menu__close')?.addEventListener('click', () => setMenu(false));
menu?.addEventListener('click', (event) => {
  if (event.target === menu) setMenu(false);
});

introToggle?.addEventListener('click', () => introToggle.classList.toggle('is-active'));
document.querySelector('.intro-enter')?.addEventListener('click', () => {
  screen.dataset.screen = 'detail';
});

characterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setCharacter(button.dataset.character);
    screen.dataset.screen = 'detail';
    setMenu(false);
  });
});

syncCharacterCTA();
window.addEventListener('resize', syncCharacterCTA);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});
