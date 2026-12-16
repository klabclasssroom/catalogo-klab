// Noticias y próximos cursos (se usan cuando KLAB_NEWS_CONFIG.sourceType es 'local').
// Aquí solo van los datos que no dependen del idioma. Los textos (titulo, resumen, duracion,
// modalidad, requisitos) están en remote-config/<idioma>.json → news.<id>.
//
//   id          Clave de la noticia en remote-config
//   fecha       Publicación (AAAA-MM-DD); ordena las noticias, la más reciente primero
//   inicio      Opcional (AAAA-MM-DD): desde ese día "Inscripción abierta" pasa a "En curso"
//   cierre      Opcional (AAAA-MM-DD): después, la noticia queda "Finalizado" y sale de la página principal
//   categoria   'course' | 'event' | 'news'   (textos en newsCard.categories)
//   estado      'open' | 'inProgress' | 'finished' | 'published'   (textos en newsCard.statuses)
export const news = [
  {
    id: 'robotica-tiki-mini',
    fecha: '2026-11-19',
    inicio: '2026-12-04',
    cierre: '2026-12-09',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/Df7hdqmsyX2/',
    imagen: 'Fotos/noticias/robotica-tiki-mini.jpg'
  },
  {
    id: 'emprendimiento-digital',
    fecha: '2026-11-14',
    inicio: '2026-12-02',
    cierre: '2026-12-10',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/DfuuS9eshKp/',
    imagen: 'Fotos/noticias/emprendimiento-digital.jpg'
  },
  {
    id: 'corte-laser',
    fecha: '2026-11-11',
    inicio: '2026-11-17',
    cierre: '2026-11-24',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/Dfnu-4eoz57/',
    imagen: 'Fotos/noticias/corte-grabado-laser-basico.jpg'
  },
  {
    id: 'impresion-resina',
    fecha: '2026-11-11',
    inicio: '2026-11-16',
    cierre: '2026-11-23',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/Dfnu7t-hVhu/',
    imagen: 'Fotos/noticias/impresion-3d-resina.jpg'
  },
  {
    id: 'hackathon-modi',
    fecha: '2026-11-05',
    inicio: '2026-11-14',
    cierre: '2026-11-15',
    categoria: 'event',
    estado: 'open',
    gratuito: false,
    certificado: false,
    link: 'https://www.instagram.com/p/DfXQmI1MIuo/',
    imagen: 'Fotos/noticias/hackathon-modi-kit-ia.jpg'
  },
  {
    id: 'impresion-3d-intermedio',
    fecha: '2026-10-21',
    inicio: '2026-11-02',
    cierre: '2026-11-10',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/DexT7qPM_7P/',
    imagen: 'Fotos/noticias/modelado-impresion-3d-intermedio.jpg'
  },
  {
    id: 'modi-kit',
    fecha: '2026-10-20',
    inicio: '2026-10-31',
    cierre: '2026-10-31',
    categoria: 'course',
    estado: 'open',
    gratuito: false,
    certificado: false,
    link: 'https://www.instagram.com/p/DeuDBmjpldF/',
    imagen: 'Fotos/noticias/modi-kit.jpg'
  },
  {
    id: 'impresion-3d-basico',
    fecha: '2026-10-02',
    inicio: '2026-10-07',
    cierre: '2026-10-15',
    categoria: 'course',
    estado: 'open',
    gratuito: true,
    certificado: false,
    link: 'https://www.instagram.com/p/DeAZgqmBcMV/',
    imagen: 'Fotos/noticias/modelado-impresion-3d-basico.jpg'
  }
];
