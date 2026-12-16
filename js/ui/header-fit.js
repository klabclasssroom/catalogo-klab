import { onLanguageChange, getLanguage, getLoadedLanguages, translateIn } from '../i18n.js';

// Decide cómo se ve el encabezado según si su contenido cabe, en lugar de usar anchos fijos:
// los textos cambian de largo con el idioma y con el tamaño de letra del navegador.
//   (sin clase)   menú completo en la barra
//   .is-snug      menú completo, con logos y espacios más chicos
//   .is-compact   el menú pasa al botón ☰ (con logos y espacios normales)
//   .is-tight     además, el selector de idioma pasa dentro del menú ☰
//
// Se mide con los textos de todos los idiomas y se usa el modo que sirve para el más largo,
// así el encabezado se ve igual en español, inglés y coreano en una misma pantalla.
const LEVELS = [[], ['is-snug'], ['is-compact'], ['is-compact', 'is-tight']];
const ALL_CLASSES = [...new Set(LEVELS.flat())];

const topbar = document.querySelector('.topbar');
const nav = topbar && topbar.querySelector('.nav');
const menu = topbar && topbar.querySelector('.menu');
const menuToggle = topbar && topbar.querySelector('.menu-toggle');
const texts = topbar ? [...topbar.querySelectorAll('[data-i18n]')] : [];

const overflows = () => nav.scrollWidth > nav.clientWidth + 1;

function setLevel(level) {
  topbar.classList.remove(...ALL_CLASSES);
  topbar.classList.add(...LEVELS[level]);
}

// Primer modo, del más amplio al más compacto, en el que todo cabe.
function levelThatFits() {
  for (let level = 0; level < LEVELS.length - 1; level += 1) {
    setLevel(level);
    if (!overflows()) return level;
  }
  return LEVELS.length - 1;
}

function showTextsIn(code) {
  texts.forEach(element => {
    const text = translateIn(code, element.dataset.i18n);
    if (text !== null) element.textContent = text;
  });
}

function fitHeader() {
  const wasCompact = topbar.classList.contains('is-compact');
  const current = getLanguage();
  const others = getLoadedLanguages().filter(code => code !== current);

  // Todo ocurre antes de que el navegador pinte, así que no se ven los textos de prueba.
  let level = levelThatFits();
  others.forEach(code => {
    showTextsIn(code);
    level = Math.max(level, levelThatFits());
  });
  if (others.length) showTextsIn(current);
  setLevel(level);

  // Si se vuelve al menú completo, el desplegable no debe quedar abierto.
  if (wasCompact && !topbar.classList.contains('is-compact')) {
    menu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', 'false');
  }
}

if (nav) {
  let lastWidth = 0;
  new ResizeObserver(([entry]) => {
    const width = Math.round(entry.contentRect.width);
    if (width === lastWidth) return;
    lastWidth = width;
    fitHeader();
  }).observe(topbar);

  onLanguageChange(fitHeader);
  if (document.fonts) document.fonts.ready.then(fitHeader);
  fitHeader();
}
