import { categories } from '../data/categories.js';
import { courses } from '../data/courses.js';
import { t, translateEntry } from '../i18n.js';

export const levelLabel = level => t(`levels.${level}`);

/** Categorías con sus textos en el idioma actual. */
export const getCategories = () => categories.map(cat => ({ ...cat, ...translateEntry('categories', cat.id) }));

export const getCategoryById = id => getCategories().find(c => c.id === id);
export const getCourseCount = id => courses.filter(c => c.category === id).length;
export const getCategoryTotal = () => categories.length;
export const getCourseTotal = () => courses.length;

export function getCourseLevel(course) {
  if (course.complexity === 'high' || course.duration >= 24) return 'avanzado';
  if (course.complexity === 'low' && course.duration <= 12) return 'basico';
  return 'intermedio';
}

/** Cursos con sus textos en el idioma actual y su nivel calculado. */
export const getCourses = () => courses.map(course => ({
  ...course,
  ...translateEntry('courses', course.id),
  level: getCourseLevel(course)
}));
