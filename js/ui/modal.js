import { dom } from '../dom.js';
import { t } from '../i18n.js';
import { levelLabel, getCategoryById, getCourses } from '../utils/course-utils.js';

// Datos clave del curso, en el orden en que se muestran (labelKey apunta a remote-config → modal).
const DETAIL_FIELDS = [
  { key: 'modality', icon: '📍', labelKey: 'modal.modality' },
  { key: 'instructor', icon: '👤', labelKey: 'modal.instructor' },
  { key: 'requirements', icon: '📚', labelKey: 'modal.requirements' },
  { key: 'needs', icon: '💻', labelKey: 'modal.needs' }
];

// Curso abierto en el modal, para volver a dibujarlo si cambia el idioma.
let openCourseId = null;

function renderDetails(course) {
  const rows = DETAIL_FIELDS
    .filter(field => course[field.key])
    .map(field => `<p>${field.icon} <strong>${t(field.labelKey)}:</strong> ${course[field.key]}</p>`);

  return rows.length ? `<div class="modal-section">${rows.join('')}</div>` : '';
}

function renderTopic(topic) {
  if (typeof topic === 'string') return `<li>${topic}</li>`;
  return `<li><strong>${topic.label}:</strong> ${topic.text}</li>`;
}

function renderTopics(topics = []) {
  if (!topics.length) return '';
  return `
    <div class="modal-section">
      <h4>🔍 ${t('modal.topics')}</h4>
      <ul>${topics.map(renderTopic).join('')}</ul>
    </div>
  `;
}

function renderHighlights(course) {
  const items = (course.includes || []).map(item => `✅ ${item}`);
  if (course.free) items.push(`🎉 ${t('modal.free')}`);
  if (course.certificate) items.push(`📄 ${t('modal.certificate')}`);
  if (!items.length) return '';

  return `
    <div class="modal-section">
      <ul class="modal-highlights">${items.map(item => `<li>${item}</li>`).join('')}</ul>
    </div>
  `;
}

function renderModalContent(course) {
  const cat = getCategoryById(course.category);

  dom.courseModalContent.innerHTML = `
    <div class="course-card-head" style="margin-bottom:1rem;">
      <span class="badge" style="background:linear-gradient(135deg, var(--primary), #3B5FC0);">${cat.short}</span>
      <span class="mini-pill level-${course.level}">${levelLabel(course.level)}</span>
    </div>
    <h2 id="courseModalTitle">${course.title}</h2>
    <p class="modal-description">${course.description}</p>
    <div class="modal-meta">
      <div><strong>⏱ ${t('modal.duration')}:</strong> ${t('modal.durationValue', { count: course.duration })}</div>
      ${course.weeks ? `<div><strong>📅 ${t('modal.extension')}:</strong> ${t('catalog.weeks', { count: course.weeks })}</div>` : ''}
      <div><strong>📂 ${t('modal.category')}:</strong> ${cat.name}</div>
    </div>
    ${course.intro ? `<p class="modal-extra">${course.intro}</p>` : ''}
    ${renderDetails(course)}
    ${renderTopics(course.topics)}
    ${renderHighlights(course)}
    <a href="#contacto" class="btn btn-primary" style="margin-top:1.5rem;" onclick="closeCourseModal()">${t('modal.requestInfo')}</a>
  `;
}

/* ===== Modal ===== */
export function openCourseModal(course) {
  openCourseId = course.id;
  renderModalContent(course);

  dom.courseModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  dom.courseModalClose.focus();
}

/** Vuelve a dibujar el curso abierto con el idioma actual. */
export function refreshCourseModal() {
  if (!openCourseId) return;
  const course = getCourses().find(item => item.id === openCourseId);
  if (course) renderModalContent(course);
}

export function closeCourseModal() {
  openCourseId = null;
  dom.courseModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

window.closeCourseModal = closeCourseModal;
