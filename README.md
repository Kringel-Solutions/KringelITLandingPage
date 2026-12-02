# Kringel IT Solutions

Landing en inglés, sin dependencias ni compilación. Los archivos de producción están en `dist/`.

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

Editar `dist/config.js` y completar `bookingUrl` con la URL HTTPS de Calendly, Cal.com, Microsoft Bookings u otra agenda. Los cuatro botones de contacto pasarán a abrir esa página y el mensaje de agenda pendiente se actualizará automáticamente. Mientras la URL esté vacía, los botones abren un diálogo que explica la disponibilidad pendiente y ofrece enlaces reales a los dos perfiles de LinkedIn. No se simulan reservas ni se recopilan datos.

## Contenido pendiente

- Agenda de reuniones y dominio propio.
- Caso de éxito: agregar al recibir problema, contribución, resultados y material compartible. No se incluye un caso inventado.
- Fotos de los fundadores y logo definitivo. Los monogramas y símbolo vectorial actuales son una propuesta visual inicial.

## Publicación

El identificador de Sites está en `.openai/hosting.json`. Conservarlo al publicar nuevas versiones. `dist/` contiene la versión desplegable; `server.mjs` y `verify.mjs` solo sirven al desarrollo local. El sitio no incluye analítica, cookies de seguimiento, formularios ni recursos externos.
