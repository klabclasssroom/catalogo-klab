import { dom } from '../dom.js';
import { activeFilter, setCurrentFilteredCourses } from '../state.js';
import { t, getLocale } from '../i18n.js';
import { levelLabel, getCategories, getCategoryById, getCourseCount, getCourses } from '../utils/course-utils.js';
import { observeRevealItems } from './animations.js';

const {
  categoryGrid,
  courseGrid,
  filterButtons,
  categorySummary,
  catalogStatus
} = dom;

const LEVEL_ORDER = { basico: 0, intermedio: 1, avanzado: 2 };

export function renderCategories() {
  categoryGrid.innerHTML = getCategories().map(cat => `
    <a href="#catalogo" class="category-card reveal" data-category="${cat.id}"
      aria-label="${t('categoriesSection.cardAria', { name: cat.name })}">
      <div class="category-topline">
        <div class="icon">${cat.icon}</div>
        <span class="count-pill">${t('categoriesSection.count', { count: getCourseCount(cat.id) })}</span>
      </div>
      <h3>${cat.name}</h3>
      <p>${cat.description}</p>
    </a>
  `).join('');
}

export function renderFilters() {
  const items = [{ id: 'all', short: t('catalog.all') }, ...getCategories()];
  filterButtons.innerHTML = items.map(item => `
    <button class="filter-btn ${item.id === activeFilter ? 'active' : ''}" data-filter="${item.id}">
      ${item.short}
    </button>
  `).join('');
}

export function renderSummary() {
  categorySummary.innerHTML = getCategories().map(cat => `
    <li>
      <button type="button" class="summary-item ${cat.id === activeFilter ? 'active' : ''}" data-category="${cat.id}">
        <span>${cat.name}</span> <strong>${getCourseCount(cat.id)}</strong>
      </button>
    </li>
  `).join('');
}

export function sortCourses(list) {
  const locale = getLocale();
  return [...list].sort((a, b) => {
    const nameA = getCategoryById(a.category).name;
    const nameB = getCategoryById(b.category).name;
    if (nameA !== nameB) return nameA.localeCompare(nameB, locale);
    return LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]
      || a.duration - b.duration
      || a.title.localeCompare(b.title, locale);
  });
}

export function renderCourses() {
  const courses = getCourses();
  const filtered = activeFilter === 'all'
    ? sortCourses(courses)
    : sortCourses(courses.filter(c => c.category === activeFilter));

  setCurrentFilteredCourses(filtered);

  catalogStatus.textContent = activeFilter === 'all'
    ? t('catalog.statusAll', { count: filtered.length })
    : t('catalog.statusFiltered', { count: filtered.length, name: getCategoryById(activeFilter).name });

  courseGrid.innerHTML = filtered.map((course, index) => {
    const cat = getCategoryById(course.category);
    return `
      <article class="course-card reveal">
        <div class="course-card-head">
          <span class="badge">${cat.short}</span>
          <span class="mini-pill level-${course.level}">${levelLabel(course.level)}</span>
        </div>
        <h3>${course.title}</h3>
        <p>${course.description}</p>
        <div class="meta">
          <span>⏱ ${t('catalog.hours', { count: course.duration })}</span>
          ${course.weeks ? `<span>📅 ${t('catalog.weeks', { count: course.weeks })}</span>` : ''}
        </div>
        <button class="btn-more-info" data-course-index="${index}">${t('catalog.moreInfo')}</button>
      </article>
    `;
  }).join('');

  observeRevealItems();
}
