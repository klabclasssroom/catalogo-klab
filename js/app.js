import { onLanguageChange } from './i18n.js';
import { renderCategories, renderFilters, renderSummary, renderCourses } from './ui/render.js';
import { renderLatestNews } from './ui/news.js';
import { refreshCourseModal } from './ui/modal.js';
import { observeRevealItems } from './ui/animations.js';
import './ui/events.js';
import './ui/menu.js';
import './ui/header-fit.js';
import './ui/gallery.js';

function renderPage() {
  renderCategories();
  renderFilters();
  renderSummary();
  renderCourses();
  renderLatestNews();
  observeRevealItems();
}

// Inicial
renderPage();

// Al cambiar de idioma se vuelven a dibujar las partes generadas con JavaScript.
onLanguageChange(() => {
  renderPage();
  refreshCourseModal();
});
