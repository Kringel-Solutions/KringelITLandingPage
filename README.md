# Kringel IT Solutions

Landing en inglés, sin frameworks ni compilación. La presentación usa Inter Tight, un brillo celeste dibujado en un canvas de 96×60, una navegación flotante y una sección oscura con la fotografía proporcionada en la referencia. El brillo tiene tamaño e intensidad limitados y se comparte entre el hero y el bloque de compromiso; su intensidad baja al entrar en el bloque y se desvanece cuando la sección oscura llega a la parte superior. Continúa moviéndose mientras esas secciones están visibles, aunque el visitante deje de desplazarse, y deja de dibujarse cuando queda completamente cubierto. El párrafo de compromiso es contenido estático visible desde la carga inicial, independiente del scroll; conserva una frase principal y detalles secundarios con acentos azules sobre una base clara. Sin JavaScript o con movimiento reducido, conserva su fondo blanco con matices estáticos. Las animaciones del hero y de la sección oscura se conservan. Los archivos de producción están en `dist/`.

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

Editar `dist/main.js` y completar la constante `bookingPage` con la URL HTTPS de Calendly, Cal.com, Microsoft Bookings u otra agenda. Todos los botones de reuniones pasarán a abrir esa página y el mensaje de agenda pendiente se actualizará automáticamente. Mientras la URL esté vacía, los botones abren un diálogo que explica la disponibilidad pendiente y ofrece el correo de la empresa y enlaces reales a los dos perfiles de LinkedIn. No se simulan reservas ni se recopilan datos.

El contacto de la empresa es `info@kringelsolutions.com`. Se muestra mediante enlaces `mailto:` en la sección de contacto, el pie de página y el diálogo de reuniones; estos enlaces no se interceptan como enlaces de agenda. El navbar de escritorio y el menú móvil usan “Client story” para enlazar al caso agrícola, conservando el destino `#case-study`.

## Contenido pendiente

- Agenda de reuniones y dominio propio.
- Resultados medidos o una implementación en producción del caso agrícola: la sección actual documenta la arquitectura diseñada, sin inventar métricas ni atribuir resultados a un cliente identificado.
- Logo definitivo. Las fotos originales de los fundadores ya están incorporadas; el símbolo vectorial actual sigue siendo una propuesta visual inicial.

## Publicación

El identificador de Sites está en `.openai/hosting.json`. Conservarlo al publicar nuevas versiones. `dist/` contiene la versión desplegable; `server.mjs` y `verify.mjs` solo sirven al desarrollo local. El sitio no incluye analítica, cookies de seguimiento ni formularios. Inter Tight se solicita a Google Fonts; las imágenes se sirven desde `dist/assets/`. El video y la imagen marítima anteriores fueron reemplazados. El canvas tiene un fondo CSS de respaldo. Con movimiento reducido, todos los textos son visibles, se desactiva el scroll fijado y el fondo queda estático. La animación se suspende cuando la pestaña está oculta y cuando el panel oscuro ha cubierto el fondo. La procedencia de las imágenes y el prompt de ImageGen se documentan en `IMAGE_ASSETS.md`.

La grilla inicial enlaza a las cuatro áreas de consultoría: estrategia y roadmaps, procesos y automatización, arquitectura y modernización con liderazgo técnico. Las tecnologías quedan como evidencia secundaria en los perfiles y detalles de experiencia. El Backend Modernization Assessment y Fractional Architect se presentan como modalidades de contratación; el desarrollo e integración se ofrecen como apoyo a la ejecución del plan acordado.

La sección `#case-study` presenta el problema de consultar históricos agrícolas repartidos en exportaciones SCADA, el enfoque orientado a eventos y las consultas mediante MCP y SQL. Incluye el diagrama vectorial con símbolos oficiales de Azure y MCP, una pregunta de ejemplo y acceso a la imagen de tamaño completo. Hay enlaces a la sección en las navegaciones de escritorio y móvil. El diagrama es una arquitectura propuesta; la sección no contiene ahorros, benchmarks ni resultados de producción no comprobados.
