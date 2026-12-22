# Jaqui Salinas — sitio principal

Página principal de Jaqueline Salinas Zarate (Puebla, México): reúne en un
solo lugar sus proyectos como terapeuta, asesora de seguros, modelo y
corredora, con las secciones **Todas mis páginas públicas**, **Sobre mí**,
**Páginas amigas** y **Contacto**.

## Estructura

- `index.html` — la página completa (secciones `proyectos`, `amigas`,
  `sobre-mi` y `contacto`); las imágenes van incrustadas en el documento.
- `style.css` — estilos del sitio.
- `i18n.js` — selector de idioma ES · EN · DE · PT · ZH; los textos
  traducibles están marcados con `data-i18n` (unos 50 en la página).

Sin dependencias ni paso de compilación: es HTML, CSS y JavaScript planos,
publicado con GitHub Pages.

## Probarlo localmente

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Mantenimiento

- Cuando nazca una página nueva de Jaqui, agregarla a la sección de
  proyectos de `index.html` y, si aplica, a Páginas amigas.
- Al cambiar un texto en español, actualizar la misma clave en `i18n.js`
  para los otros cuatro idiomas.
- Revisar en móvil la barra de navegación y el selector de idioma: son los
  elementos que primero se rompen cuando crece el menú.
- Los datos de contacto (WhatsApp y correo) viven en `index.html`; si
  cambian, buscarlos ahí y no en `i18n.js`.
