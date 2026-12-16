// Idiomas del sitio. Todos los textos viven en remote-config/<idioma>.json y la lista de
// idiomas disponibles en remote-config/idiomas.json.
//
// En el HTML se marcan los elementos con:
//   data-i18n="seccion.clave"            reemplaza el texto
//   data-i18n-html="seccion.clave"       reemplaza el contenido admitiendo etiquetas (<strong>, <span>…)
//   data-i18n-attr="alt:clave; aria-label:otra.clave"   traduce atributos
//   data-lang-switch                      aquí se dibuja el selector de idioma
//
// Si a un idioma le falta un texto se usa el del idioma por defecto (español).

const CONFIG_DIR = 'remote-config';
const LANGUAGES_FILE = `${CONFIG_DIR}/idiomas.json`;
const STORAGE_KEY = 'klab-lang';
const LOADING_CLASS = 'i18n-loading';
const CHANGE_EVENT = 'klab:languagechange';

let languages = [];
let defaultCode = 'es';
let currentCode = 'es';
let dictionary = {};
let fallbackDictionary = {};
const dictionaryCache = new Map();
const loadedDictionaries = new Map();

async function fetchJson(path) {
  const response = await fetch(path, { cache: 'no-cache' });
  if (!response.ok) throw new Error(`No se pudo cargar ${path}`);
  return response.json();
}

async function loadDictionary(code) {
  if (!dictionaryCache.has(code)) {
    dictionaryCache.set(code, fetchJson(`${CONFIG_DIR}/${code}.json`).then(loaded => {
      loadedDictionaries.set(code, loaded);
      return loaded;
    }).catch(error => {
      dictionaryCache.delete(code);
      throw error;
    }));
  }
  return dictionaryCache.get(code);
}

function lookup(source, key) {
  return key.split('.').reduce((value, part) => (value == null ? undefined : value[part]), source);
}

function isAvailable(code) {
  return languages.some(language => language.code === code);
}

function readStoredLanguage() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function storeLanguage(code) {
  try {
    localStorage.setItem(STORAGE_KEY, code);
  } catch {
    // Sin almacenamiento (modo privado estricto): el idioma no se recuerda entre visitas.
  }
}

function pickInitialLanguage() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (fromUrl && isAvailable(fromUrl)) return fromUrl;

  const stored = readStoredLanguage();
  if (stored && isAvailable(stored)) return stored;

  const browser = (navigator.languages || [navigator.language || ''])
    .map(tag => tag.slice(0, 2).toLowerCase())
    .find(isAvailable);
  return browser || defaultCode;
}

/** Valor crudo de una clave (texto, lista u objeto), con respaldo en el idioma por defecto. */
export function translateRaw(key) {
  const value = lookup(dictionary, key);
  return value === undefined ? lookup(fallbackDictionary, key) : value;
}

/** Texto de una clave, reemplazando {marcadores} con params. */
export function t(key, params = {}) {
  const value = translateRaw(key);
  if (typeof value !== 'string') return key;
  return value.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match));
}

/** Une los textos de un elemento (curso, noticia, categoría) con los del idioma por defecto. */
export function translateEntry(group, id) {
  const fallback = lookup(fallbackDictionary, `${group}.${id}`) || {};
  const current = lookup(dictionary, `${group}.${id}`) || {};
  return { ...fallback, ...current };
}

/** Texto de una clave en un idioma que no es el actual (si ya se cargó), o null. */
export function translateIn(code, key) {
  const value = lookup(loadedDictionaries.get(code), key);
  if (typeof value === 'string') return value;
  const fallback = lookup(fallbackDictionary, key);
  return typeof fallback === 'string' ? fallback : null;
}

/** Códigos de los idiomas cuyos textos ya están cargados. */
export function getLoadedLanguages() {
  return [...loadedDictionaries.keys()];
}

export function getLanguage() {
  return currentCode;
}

export function getLocale() {
  const language = languages.find(item => item.code === currentCode);
  return (language && language.locale) || currentCode;
}

export function onLanguageChange(callback) {
  document.addEventListener(CHANGE_EVENT, callback);
}

function parseAttributeList(spec) {
  return spec.split(';')
    .map(pair => pair.split(':').map(part => part.trim()))
    .filter(([attribute, key]) => attribute && key);
}

export function applyTranslations(root = document) {
  root.querySelectorAll('[data-i18n]').forEach(element => {
    element.textContent = t(element.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-html]').forEach(element => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-attr]').forEach(element => {
    parseAttributeList(element.dataset.i18nAttr).forEach(([attribute, key]) => {
      element.setAttribute(attribute, t(key));
    });
  });
}

// Selector de idioma. data-lang-switch="inline" dibuja los idiomas como botones uno al lado
// del otro (menú del celular); cualquier otro valor, un botón con lista desplegable.
function renderInlineSwitcher(container) {
  container.innerHTML = `
    <div class="lang-inline" role="group" aria-label="${t('language.label')}">
      ${languages.map(language => `
        <button type="button" class="lang-inline-option" data-lang="${language.code}" lang="${language.code}"
          aria-pressed="${language.code === currentCode}">${language.name}</button>
      `).join('')}
    </div>
  `;
}

function renderDropdownSwitcher(container) {
  const current = languages.find(language => language.code === currentCode) || {};
  container.innerHTML = `
    <button type="button" class="lang-trigger" aria-haspopup="true" aria-expanded="false"
      aria-label="${t('language.label')}: ${current.name || ''}">
      <svg class="lang-trigger-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
      </svg>
      <span class="lang-trigger-code">${current.label || ''}</span>
      <svg class="lang-trigger-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <ul class="lang-menu" role="list">
      ${languages.map(language => `
        <li>
          <button type="button" class="lang-option" data-lang="${language.code}" lang="${language.code}"
            aria-current="${language.code === currentCode}">
            <span class="lang-option-name">${language.name}</span>
            <span class="lang-option-code">${language.label}</span>
          </button>
        </li>
      `).join('')}
    </ul>
  `;

  const trigger = container.querySelector('.lang-trigger');
  const setOpen = open => {
    container.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  };
  trigger.addEventListener('click', () => setOpen(!container.classList.contains('is-open')));
  container.addEventListener('keydown', event => {
    if (event.key === 'Escape' && container.classList.contains('is-open')) {
      setOpen(false);
      trigger.focus();
    }
  });
  container.addEventListener('focusout', event => {
    if (!container.contains(event.relatedTarget)) setOpen(false);
  });
}

function renderSwitchers() {
  document.querySelectorAll('[data-lang-switch]').forEach(container => {
    container.classList.add('lang-switch');
    container.classList.remove('is-open');
    if (container.dataset.langSwitch === 'inline') {
      renderInlineSwitcher(container);
    } else {
      renderDropdownSwitcher(container);
    }
  });
}

// Un solo listener para todos los selectores (se vuelven a dibujar al cambiar de idioma).
document.addEventListener('click', event => {
  const option = event.target.closest('[data-lang-switch] [data-lang]');
  if (option) {
    setLanguage(option.dataset.lang);
    return;
  }
  document.querySelectorAll('[data-lang-switch].is-open').forEach(container => {
    if (!container.contains(event.target)) {
      container.classList.remove('is-open');
      container.querySelector('.lang-trigger')?.setAttribute('aria-expanded', 'false');
    }
  });
});

async function activate(code) {
  dictionary = await loadDictionary(code);
  currentCode = code;
  document.documentElement.lang = code;
  applyTranslations();
  renderSwitchers();
}

export async function setLanguage(code) {
  if (!isAvailable(code)) return;
  if (code === currentCode) {
    renderSwitchers();
    return;
  }
  storeLanguage(code);
  await activate(code);
  document.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { language: code } }));
}

export async function initI18n() {
  try {
    const config = await fetchJson(LANGUAGES_FILE);
    languages = config.languages || [];
    defaultCode = config.default || defaultCode;
    fallbackDictionary = await loadDictionary(defaultCode);

    const initial = pickInitialLanguage();
    try {
      await activate(initial);
    } catch (error) {
      console.error(error);
      await activate(defaultCode);
    }

    // Se cargan también los demás idiomas: así el cambio es inmediato y el encabezado
    // puede medir el largo de sus textos en todos los idiomas (ver js/ui/header-fit.js).
    await Promise.allSettled(languages.map(language => loadDictionary(language.code)));
  } catch (error) {
    console.error('No se pudieron cargar los textos del sitio:', error);
  } finally {
    document.documentElement.classList.remove(LOADING_CLASS);
  }
}
