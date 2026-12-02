# Kringel IT Solutions

Landing en inglés, sin frameworks ni compilación. La presentación usa el video de montañas indicado en el prompt, Inter y una identidad de bordes rectos y azul. Se conservan las secciones de servicios, proceso, fundadores, preguntas frecuentes y contacto. Los archivos de producción están en `dist/`.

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

Editar `dist/main.js` y completar la constante `bookingPage` con la URL HTTPS de Calendly, Cal.com, Microsoft Bookings u otra agenda. Todos los botones de reuniones pasarán a abrir esa página y el mensaje de agenda pendiente se actualizará automáticamente. Mientras la URL esté vacía, los botones abren un diálogo que explica la disponibilidad pendiente y ofrece enlaces reales a los dos perfiles de LinkedIn. No se simulan reservas ni se recopilan datos.

## Contenido pendiente

- Agenda de reuniones y dominio propio.
- Caso de éxito: agregar al recibir problema, contribución, resultados y material compartible. No se incluye un caso inventado.
- Fotos de los fundadores y logo definitivo. Los monogramas y símbolo vectorial actuales son una propuesta visual inicial.

## Publicación

El identificador de Sites está en `.openai/hosting.json`. Conservarlo al publicar nuevas versiones. `dist/` contiene la versión desplegable; `server.mjs` y `verify.mjs` solo sirven al desarrollo local. El sitio no incluye analítica, cookies de seguimiento ni formularios. Las fuentes se solicitan a Google Fonts y el video al enlace CloudFront proporcionado. Si el video no carga, hay un fondo CSS de respaldo; con movimiento reducido se muestra ese fondo sin animaciones de entrada.
