// Catálogo de cursos: aquí solo van los datos que no dependen del idioma.
// Los textos de cada curso están en remote-config/<idioma>.json → courses.<id>:
//   title, description   Tarjeta del catálogo
//   intro                Párrafo de presentación
//   modality             Modalidad, lugar y horario
//   instructor           Quién lo imparte
//   requirements         Requisitos previos
//   needs                Qué hay que traer o tener
//   topics               Temario: textos, o { label, text } para "Semana 1", "Día 2", etc.
//   includes             Otros detalles (interpretación, materiales, cupos…)
// Todos los textos son opcionales salvo title y description: lo que no se indique no se muestra.
//
//   id           Clave del curso en remote-config (sin espacios ni tildes)
//   category     id de una categoría de js/data/categories.js
//   duration     Horas totales
//   weeks        Número de semanas, o null
//   complexity   'low' | 'medium' | 'high'
//   free         true si es gratuito
//   certificate  true si entrega certificado de K-Lab
export const courses = [
  { id: 'red-social', category: 'web', duration: 24, weeks: 4, complexity: 'high', free: true, certificate: true },
  { id: 'desarrollo-web-moderno', category: 'web', duration: 24, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'servicios-web', category: 'web', duration: 12, weeks: 4, complexity: 'low', free: true, certificate: true },
  { id: 'servicios-web-frontend', category: 'web', duration: 24, weeks: 4, complexity: 'medium', free: true, certificate: true },
  { id: 'web-backend', category: 'web', duration: 20, weeks: null, complexity: 'medium', free: true, certificate: true },

  { id: 'imagenes-medicas', category: 'ia', duration: 12, weeks: 4, complexity: 'high', free: true, certificate: true },
  { id: 'prompts-llm', category: 'ia', duration: 12, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'ia-para-todos', category: 'ia', duration: 12, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'programacion-agentica', category: 'ia', duration: 24, weeks: 5, complexity: 'medium', free: true, certificate: true },
  { id: 'ia-agricultura', category: 'ia', duration: 12, weeks: 2, complexity: 'low', free: true },

  { id: 'arduino-basico', category: 'arduino', duration: 15, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'esp32-wifi', category: 'arduino', duration: 15, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'arduino-tinkercad', category: 'arduino', duration: 12, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'sensores-actuadores', category: 'arduino', duration: 32, weeks: null, complexity: 'high', free: true, certificate: true },

  { id: 'aws-fundamentos', category: 'aws', duration: 15, weeks: null, complexity: 'low', free: true },
  { id: 'aws-nivel-1', category: 'aws', duration: 15, weeks: null, complexity: 'low' },
  { id: 'aws-nivel-2', category: 'aws', duration: 11, weeks: null, complexity: 'medium' },

  { id: 'seguridad-informatica', category: 'seguridad', duration: 12, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'ciberseguridad', category: 'seguridad', duration: 6, weeks: null, complexity: 'low', free: true, certificate: true },

  { id: 'impresion-3d-basico', category: 'modelado', duration: 9, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'modelado-3d-conceptos', category: 'modelado', duration: 7, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'operacion-impresion-3d', category: 'modelado', duration: 3, weeks: null, complexity: 'low', free: true, certificate: true },
  { id: 'modelado-impresion-completo', category: 'modelado', duration: 14, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'modelado-3d-ia', category: 'modelado', duration: 9, weeks: null, complexity: 'low', free: true },
  { id: 'corte-laser', category: 'modelado', duration: 6, weeks: null, complexity: 'low' },

  { id: 'emprendimiento-digital', category: 'emprendimiento', duration: 12, weeks: 4, complexity: 'low', free: true, certificate: true },
  { id: 'startups', category: 'emprendimiento', duration: 12, weeks: null, complexity: 'medium', free: true, certificate: true },

  { id: 'raspberry-pi', category: 'iot', duration: 16, weeks: null, complexity: 'medium', free: true, certificate: true },
  { id: 'modi-master-kit', category: 'iot', duration: 15, weeks: 2, complexity: 'low', free: true, certificate: true }
];
