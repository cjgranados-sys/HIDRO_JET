# HIDROJET — Fumigadoras a Presión para Exportación

Sitio web corporativo y catálogo digital desarrollado para **HIDROJET**, marca especializada en equipos de fumigación a presión (manuales y eléctricos de 1L a 12L) orientados a agricultura, jardinería, hogar y distribución mayorista.

🌐 **Web publicada:** [https://cjgranados-sys.github.io/HIDRO_JET/](https://cjgranados-sys.github.io/HIDRO_JET/)

---

## 📄 Estructura del sitio (5 páginas)

- **Inicio (`index.html`):** Portada con vídeo interactivo controlado mediante scroll (con versión optimizada de 390px para móvil), sección de los 7 pilares técnicos, manifiesto de marca y escenarios de uso.
- **Productos (`productos.html`):** Catálogo completo de los 8 equipos manuales y eléctricos con acceso directo a cotización y red de distribuidores autorizados en Colombia.
- **Soporte Técnico (`soporte.html`):** Servicios de respaldo técnico, documentación descargable por familia de equipo, acordeón interactivo de diagnóstico rápido y canales de asistencia directa.
- **Nosotros (`nosotros.html`):** Presentación de la marca, historia, 4 pilares de calidad, galería de escenarios de uso y cifras clave.
- **Contacto (`contacto.html`):** Formulario funcional de cotización conectado a FormSubmit (`POST`), datos de contacto directo, mapa interactivo de ubicación y descarga de catálogo PDF.

---

## ✨ Características técnicas destacadas

- **Diseño 100 % responsivo:** Adaptado a móvil, tablet vertical, tablet horizontal y escritorio sin desbordamiento horizontal.
- **Vídeo controlado por scroll:** Sincronizado con `requestAnimationFrame` optimizado (se detiene automáticamente al alcanzar el fotograma objetivo) y carga bajo demanda (`preload="none"`).
- **JavaScript modular y seguro:** Un único archivo `js/index.js` organizado en funciones IIFE independientes con comprobaciones de existencia en el DOM y eventos pasivos (`{ passive: true }`).
- **Accesibilidad (a11y):** HTML5 semántico, gestión dinámica de `aria-expanded` y `aria-label` en menú móvil y acordeón, tamaños tipográficos mínimos de `14px`, foco visible y soporte para `prefers-reduced-motion`.
- **SEO y rendimiento:** Meta tags Open Graph y Twitter Cards, `<link rel="preconnect">` para Google Fonts, imágenes en formato `.webp` con `loading="lazy"` y `<picture>`, y soporte multimedia WebM/MP4.

---

## 🛠️ Tecnologías utilizadas

- **HTML5** (semántico, formularios reales con FormSubmit, `<picture>`, `aria-*`)
- **CSS3** (Custom Properties, Flexbox, CSS Grid, Nesting, `@keyframes`, Media Queries)
- **JavaScript ES6+** (Vanilla JS, IIFEs, `requestAnimationFrame`, `matchMedia`)

---

## 📁 Estructura de carpetas

```text
HIDRO_JET/
├── index.html
├── productos.html
├── soporte.html
├── nosotros.html
├── contacto.html
├── css/
│   └── index.css
├── js/
│   └── index.js
├── assets/
│   └── (imágenes .webp, iconos .svg, vídeos y catálogo .pdf)
└── README.md