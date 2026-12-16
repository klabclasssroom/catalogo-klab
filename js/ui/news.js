import { news as localNews } from '../data/news.js';
import { t, getLocale, translateEntry } from '../i18n.js';

function getNewsConfig() {
  return window.KLAB_NEWS_CONFIG || {};
}

function formatDate(dateString) {
  if (!dateString) return t('newsCard.dateTbd');
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) return dateString;
  return new Intl.DateTimeFormat(getLocale(), {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}

function normalizeBoolean(value) {
  if (typeof value === 'boolean') return value;
  if (value === undefined || value === null) return false;
  return ['true', 'sí', 'si', '1', 'x', 'yes'].includes(String(value).trim().toLowerCase());
}

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let insideQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    const next = text[i + 1];

    if (char === '"' && insideQuotes && next === '"') {
      cell += '"';
      i += 1;
    } else if (char === '"') {
      insideQuotes = !insideQuotes;
    } else if (char === ',' && !insideQuotes) {
      row.push(cell.trim());
      cell = '';
    } else if ((char === '\n' || char === '\r') && !insideQuotes) {
      if (char === '\r' && next === '\n') i += 1;
      row.push(cell.trim());
      if (row.some(value => value !== '')) rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += char;
    }
  }

  row.push(cell.trim());
  if (row.some(value => value !== '')) rows.push(row);

  if (rows.length < 2) return [];

  const headers = rows[0].map(header => header.trim().toLowerCase());
  return rows.slice(1).map(values => headers.reduce((item, header, index) => {
    item[header] = values[index] || '';
    return item;
  }, {}));
}

// Equivalencias para aceptar en la hoja de Google tanto las claves como los textos en español.
const CATEGORY_ALIASES = {
  course: ['course', 'curso'],
  event: ['event', 'evento'],
  news: ['news', 'noticia', '']
};
const STATUS_ALIASES = {
  open: ['open', 'abierta', 'inscripción abierta', 'inscripcion abierta'],
  inProgress: ['inprogress', 'en curso'],
  finished: ['finished', 'finalizado'],
  published: ['published', 'publicado', '']
};

// Devuelve la clave de remote-config (newsCard.categories / newsCard.statuses) o null si es un texto libre.
function aliasKey(aliases, value = '') {
  const normalized = String(value).trim().toLowerCase();
  const match = Object.entries(aliases).find(([, words]) =>
    words.some(word => (word === '' ? normalized === '' : normalized === word || normalized.includes(word)))
  );
  return match ? match[0] : null;
}

function normalizeNewsItem(item, index = 0) {
  const id = item.id || `noticia-${index + 1}`;
  // Los textos salen de remote-config (news.<id>); si no hay, se usan los de la fila (hoja de Google).
  const texts = translateEntry('news', id);
  const pick = (...keys) => keys.map(key => texts[key] || item[key]).find(Boolean) || '';
  const categoria = item.categoria || item.category || '';
  const estado = item.estado || item.status || '';

  return {
    id,
    titulo: pick('titulo', 'title'),
    fecha: item.fecha || item.date || '',
    categoriaKey: aliasKey(CATEGORY_ALIASES, categoria),
    categoria,
    estadoKey: aliasKey(STATUS_ALIASES, estado),
    estado,
    resumen: pick('resumen', 'summary'),
    descripcion: pick('descripcion', 'description'),
    requisitos: pick('requisitos', 'requirements'),
    duracion: pick('duracion', 'duration'),
    modalidad: pick('modalidad', 'modality'),
    gratuito: normalizeBoolean(item.gratuito ?? item.free),
    certificado: normalizeBoolean(item.certificado ?? item.certificate),
    link: item.link || item.url || '#contacto',
    imagen: item.imagen || item.image || '',
    inicio: item.inicio || item.start || '',
    cierre: item.cierre || item.end || ''
  };
}

// Fecha local de hoy en formato AAAA-MM-DD, comparable con las fechas de las noticias.
function todayIso() {
  const now = new Date();
  const pad = value => String(value).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Ajusta el estado según las fechas: después del cierre queda "Finalizado" y,
// si la inscripción estaba abierta y el curso ya empezó, pasa a "En curso".
function withComputedStatus(item, today = todayIso()) {
  if (item.cierre && item.cierre < today) {
    return { ...item, estadoKey: 'finished', finalizado: true };
  }

  const started = item.inicio && item.inicio <= today;
  if (started && item.estadoKey === 'open') {
    return { ...item, estadoKey: 'inProgress', finalizado: false };
  }

  return { ...item, finalizado: false };
}

function sortNews(news) {
  return [...news].sort((a, b) => new Date(b.fecha || 0) - new Date(a.fecha || 0));
}

const STATUS_CLASSES = { open: 'is-open', finished: 'is-closed', inProgress: 'is-soon' };

function statusLabel(item) {
  return item.estadoKey ? t(`newsCard.statuses.${item.estadoKey}`) : item.estado;
}

function categoryLabel(item) {
  return item.categoriaKey ? t(`newsCard.categories.${item.categoriaKey}`) : item.categoria;
}

function renderNewsImage(item) {
  if (!item.imagen) return '';
  return `
    <a class="news-image-link" href="${item.imagen}" target="_blank" rel="noopener">
      <img class="news-image" src="${item.imagen}" alt="${t('newsCard.posterAlt', { title: item.titulo })}" loading="lazy">
    </a>
  `;
}

function renderNewsCard(item) {
  const statusClass = STATUS_CLASSES[item.estadoKey] || '';
  const link = item.link || '#contacto';

  return `
    <article class="news-card reveal visible">
      ${renderNewsImage(item)}
      <div class="news-card-topline">
        <span class="news-category">${categoryLabel(item)}</span>
        <span class="news-status ${statusClass}">${statusLabel(item)}</span>
      </div>
      <time datetime="${item.fecha || ''}">${formatDate(item.fecha)}</time>
      <h3>${item.titulo || t('newsCard.untitled')}</h3>
      <p>${item.resumen || item.descripcion || ''}</p>
      <dl class="news-meta">
        ${item.duracion ? `<div><dt>${t('newsCard.duration')}</dt><dd>${item.duracion}</dd></div>` : ''}
        ${item.modalidad ? `<div><dt>${t('newsCard.modality')}</dt><dd>${item.modalidad}</dd></div>` : ''}
        ${item.requisitos ? `<div><dt>${t('newsCard.requirement')}</dt><dd>${item.requisitos}</dd></div>` : ''}
      </dl>
      <div class="news-flags">
        ${item.gratuito ? `<span>${t('newsCard.free')}</span>` : ''}
        ${item.certificado ? `<span>${t('newsCard.certificate')}</span>` : ''}
      </div>
      <a class="btn btn-secondary" href="${link}">${t('newsCard.moreInfo')}</a>
    </article>
  `;
}

function prepareNews(items) {
  const today = todayIso();
  return sortNews(items.map((item, index) => withComputedStatus(normalizeNewsItem(item, index), today)));
}

export async function getNews() {
  const { sourceType, sourceUrl } = getNewsConfig();

  if (sourceType === 'local') {
    return prepareNews(localNews);
  }

  const url = `${sourceUrl}${sourceUrl.includes('?') ? '&' : '?'}t=${Date.now()}`;

  const response = await fetch(url, {
    cache: 'no-store'
  });

  if (!response.ok) {
    throw new Error(`No se pudo cargar Google Sheets: ${sourceUrl}`);
  }

  const csvText = await response.text();
  const rows = parseCsv(csvText);

  return prepareNews(rows);
}

export async function renderLatestNews(limit = 3) {
  const grid = document.getElementById('newsGrid');
  const empty = document.getElementById('newsEmpty');
  if (!grid) return;

  try {
    const news = await getNews();
    const visibleNews = news.filter(item => !item.finalizado).slice(0, limit);
    grid.innerHTML = visibleNews.map(renderNewsCard).join('');
    if (empty) {
      empty.hidden = visibleNews.length > 0;
      empty.textContent = t('newsSection.empty');
    }
  } catch (error) {
    console.error(error);
    grid.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.textContent = t('newsSection.error');
    }
  }
}

export async function renderAllNews() {
  const grid = document.getElementById('allNewsGrid');
  const empty = document.getElementById('allNewsEmpty');
  if (!grid) return;

  try {
    const news = await getNews();
    grid.innerHTML = news.map(renderNewsCard).join('');
    if (empty) {
      empty.hidden = news.length > 0;
      empty.textContent = t('newsSection.empty');
    }
  } catch (error) {
    console.error(error);
    grid.innerHTML = '';
    if (empty) {
      empty.hidden = false;
      empty.textContent = t('newsSection.error');
    }
  }
}
