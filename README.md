# Catálogo de cursos K-Lab Costa Rica

Sitio del catálogo de cursos de K-Lab Costa Rica (TEC Campus San Carlos), publicado con GitHub Pages en
https://klabclasssroom.github.io/catalogo-klab/

Es un sitio estático (HTML, CSS y JavaScript sin dependencias): no hay que compilar nada. Cada cambio que se sube a `main` se publica solo en uno o dos minutos.

## Idiomas y textos (remote-config)

El sitio está en **español, inglés y coreano**; el selector de idioma está en el encabezado (en celular, dentro del menú ☰) y arriba a la derecha en `noticias.html` y `galeria.html`. El idioma elegido se recuerda en el navegador; también se puede forzar con `?lang=en` en el enlace.

**Todos los textos del sitio están en `remote-config/`**, un archivo por idioma:

```
remote-config/idiomas.json   Idiomas disponibles y cuál es el idioma por defecto
remote-config/es.json        Textos en español
remote-config/en.json        Textos en inglés
remote-config/ko.json        Textos en coreano
```

Cada archivo tiene las mismas claves, ordenadas por sección: `header`, `hero`, `company`, `catalog`, `modal`, `newsCard`, `location`, `contact`, `footer`… y al final `categories`, `courses` y `news` con los textos de cada categoría, curso y noticia. Para cambiar un texto basta con editarlo en los tres archivos.

En el HTML, los elementos apuntan a su texto con `data-i18n="seccion.clave"` (o `data-i18n-html` si el texto lleva etiquetas como `<strong>`, y `data-i18n-attr="alt:clave"` para atributos). Si a un idioma le falta un texto se muestra el del español.

Para agregar otro idioma: copiar `es.json` como `<código>.json`, traducirlo y agregarlo a la lista de `idiomas.json`.

## Tareas comunes

### Agregar o editar un curso del catálogo

1. En `js/data/courses.js` agregar los datos que no dependen del idioma:

```js
{ id: 'nombre-del-curso', category: 'ia', duration: 12, weeks: 4, complexity: 'low', free: true, certificate: true }
//  id          clave del curso en remote-config (sin espacios ni tildes)
//  category    id de una categoría de js/data/categories.js
//  duration    horas totales · weeks: número de semanas o null
//  complexity  'low' | 'medium' | 'high'
//  free        muestra "Curso totalmente gratuito"
//  certificate muestra el texto del certificado de K-Lab
```

2. En `remote-config/es.json`, `en.json` y `ko.json`, dentro de `courses`, agregar sus textos con la misma `id`:

```json
"nombre-del-curso": {
  "title": "Nombre del curso",
  "description": "Resumen corto para la tarjeta.",
  "intro": "Párrafo de presentación del curso.",
  "modality": "Virtual por Zoom, martes y jueves de 5:00 p.m. a 8:00 p.m.",
  "instructor": "Nombre de quien lo imparte",
  "requirements": "Conocimientos básicos de programación.",
  "needs": "Laptop personal.",
  "topics": [ { "label": "Semana 1", "text": "Tema de la semana" }, "o solo un texto" ],
  "includes": ["Interpretación coreano-español", "Cupo limitado"]
}
```

Solo `title` y `description` son obligatorios: lo que no se ponga no se muestra. El modal se arma solo con esos campos en `js/ui/modal.js`, así todos los cursos se ven con el mismo formato.

El nivel (Básico, Intermedio, Avanzado) se calcula a partir de `complexity` y `duration` en `js/utils/course-utils.js`.

### Publicar una noticia o un próximo curso

1. En `js/data/news.js` agregar los datos que no dependen del idioma:

| Campo | Para qué sirve |
|---|---|
| `id` | Clave de la noticia en remote-config |
| `fecha` | Fecha de publicación (`AAAA-MM-DD`); ordena las noticias, la más reciente primero |
| `inicio`, `cierre` | Opcionales (`AAAA-MM-DD`). Desde `inicio`, "Inscripción abierta" pasa a "En curso"; después de `cierre` la noticia queda "Finalizado" y deja de verse en la página principal (sigue en `noticias.html`) |
| `categoria` | `'course'`, `'event'` o `'news'` |
| `estado` | Normalmente `'open'` (Inscripción abierta, se resalta en verde) |
| `gratuito`, `certificado` | `true` para mostrar las etiquetas "Gratuito" y "Certificado K-Lab" |
| `link` | Destino del botón "Más información" |
| `imagen` | Afiche (guardarlo en `Fotos/noticias/`). Al tocarlo se abre en tamaño completo |

2. En los tres archivos de `remote-config/`, dentro de `news`, agregar sus textos con la misma `id`: `titulo`, `resumen`, `duracion`, `modalidad` y `requisitos`.

Las noticias también pueden venir de una hoja de Google publicada como CSV (en `js/config.js` poner `sourceType: 'csv'` y el enlace en `sourceUrl`), con las columnas de la tabla más `titulo`, `resumen`, etc. En ese caso los textos salen de la hoja, salvo que haya una noticia con la misma `id` en remote-config.

### Galería

Las fotos se cargan desde Google Drive mediante un Apps Script; el enlace está en `KLAB_GALLERY_CONFIG` dentro de `js/config.js`.

## Estructura

```
index.html          Página principal (arma sus secciones con partials/)
noticias.html       Todas las noticias
galeria.html        Galería completa
styles.css          Importa los estilos de css/
partials/           Secciones HTML de la página principal
css/                Estilos por sección
remote-config/       Todos los textos del sitio, un archivo por idioma
js/config.js        Fuentes de datos de noticias y galería
js/i18n.js          Carga los textos y el selector de idioma
js/data/            Datos de cursos, categorías y noticias (sin textos)
js/ui/              Renderizado e interacción (catálogo, modal, noticias, galería, menú)
js/utils/           Funciones auxiliares del catálogo
Fotos/, logos/      Imágenes del sitio
```

## Probar en local

Como el sitio carga módulos y partes HTML con `fetch`, hay que abrirlo con un servidor y no con doble clic sobre el archivo. Por ejemplo:

```
npx serve .
```
