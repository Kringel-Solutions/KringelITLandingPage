# Kringel IT Solutions

Landing en inglés, sin frameworks ni compilación. La presentación usa Inter Tight, un brillo celeste dibujado en un canvas de 96×60, texto revelado por scroll, una navegación flotante y una sección oscura con la fotografía proporcionada en la referencia. Se conservan los servicios, proceso, fundadores, preguntas frecuentes y contacto. Los archivos de producción están en `dist/`.

## Vista local

Requiere Node.js 18 o posterior:

```powershell
npm run dev
```

Abrir la dirección que imprime el servidor. Para verificar estructura, enlaces, archivos y sintaxis:

```powershell
npm run check
```

## Conectar la agenda

Editar `dist/main.js` y completar la constante `bookingPage` con la URL HTTPS de Calendly, Cal.com, Microsoft Bookings u otra agenda. Todos los botones de reuniones pasarán a abrir esa página y el mensaje de agenda pendiente se actualizará automáticamente. Mientras la URL esté vacía, los botones abren un diálogo que explica la disponibilidad pendiente y ofrece el email corporativo info@kringelsolutions.com. No se simulan reservas ni se recopilan datos.

## Contenido pendiente

- Agenda de reuniones y dominio propio.
- Caso de éxito: agregar al recibir problema, contribución, resultados y material compartible. No se incluye un caso inventado.
- Logo definitivo. Las fotos originales de los fundadores ya están incorporadas; el símbolo vectorial actual sigue siendo una propuesta visual inicial.

## Publicación

El identificador de Sites está en `.openai/hosting.json`. Conservarlo al publicar nuevas versiones. `dist/` contiene la versión desplegable; `server.mjs` y `verify.mjs` solo sirven al desarrollo local. El sitio no incluye analítica, cookies de seguimiento ni formularios. Inter Tight se solicita a Google Fonts; las imágenes se sirven desde `dist/assets/`. El video y la imagen marítima anteriores fueron reemplazados. El canvas tiene un fondo CSS de respaldo. Con movimiento reducido, todos los textos son visibles, se desactiva el scroll fijado y el fondo queda estático. La animación se suspende cuando la pestaña está oculta y cuando el panel oscuro ha cubierto el fondo. La procedencia de las imágenes y el prompt de ImageGen se documentan en `IMAGE_ASSETS.md`.

La grilla inicial enlaza a las cuatro áreas de consultoría: estrategia y roadmaps, procesos y automatización, arquitectura y modernización con liderazgo técnico. Las tecnologías quedan como evidencia secundaria en los perfiles y detalles de experiencia. El Backend Modernization Assessment y Fractional Architect se presentan como modalidades de contratación; el desarrollo e integración se ofrecen como apoyo a la ejecución del plan acordado.
