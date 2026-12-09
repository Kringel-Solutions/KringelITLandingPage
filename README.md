# Kringel IT Solutions

Landing estática en español e inglés, sin dependencias de ejecución ni framework. Mantiene la marca azul/marino y turquesa, Inter Tight y las fotos originales de los fundadores. El mensaje principal es visible desde la carga inicial, sin animación de revelado.

El fondo recupera el flujo luminoso de la versión original: `dist/flow.js` dibuja un canvas de 96 × 60 ampliado al viewport. La forma se adapta al scroll y conserva una oscilación suave al detenerse. Se comparte entre las secciones claras, con fondos translúcidos en los bloques secundarios y los bloques oscuros opacos. El render se limita a 30 fps, se suspende cuando la pestaña está oculta o el caso oscuro cubre la pantalla, y respeta `prefers-reduced-motion` con un fondo CSS estático. No anima ni oculta textos. Las páginas de privacidad no cargan este efecto.

El diagrama técnico se despliega con un `<details>` nativo: su control tiene fondo turquesa, icono de arquitectura, descripción del flujo sensores/SCADA/agentes y una indicación que cambia entre mostrar y cerrar en ambos idiomas. Funciona con teclado y sin JavaScript.

## Desarrollo

Requiere Node.js 18 o posterior.

```powershell
npm run build
npm run check
npm run dev
```

`build.mjs` contiene los textos de ambos idiomas y una plantilla compartida. Genera `dist/index.html` (español), `dist/en.html` (inglés), `dist/privacidad.html` y `dist/privacy.html`. Después de editar textos o plantilla, ejecutar `npm run build`. Los estilos y el comportamiento se editan directamente en `dist/styles.css` y `dist/main.js`.

La tipografía se aloja en `dist/assets/inter-tight-latin.woff2`; su licencia está junto al archivo. La imagen social es un PNG de 1200 × 630. Para regenerarla en Windows, ejecutar `./social-card.ps1`.

## Criterios comerciales

- Arquitectura y modernización, y procesos y automatización, tienen igual protagonismo.
- Ambas líneas muestran problemas reconocibles y entregables visibles.
- Las modalidades iniciales son diagnóstico de plataforma, diagnóstico de procesos y acompañamiento continuo.
- No hay precios publicados: alcance, tiempos y honorarios se acuerdan después de conversar.
- El caso agrícola está autorizado para publicación: arquitectura diseñada con un MVP actualmente utilizado por el cliente. El diagrama describe el diseño. No se atribuyen resultados cuantitativos sin medición.
- Las biografías describen la experiencia de los fundadores, sin presentarla como una lista de clientes contratados por Kringel.

## Contacto y agenda

Todos los CTA comerciales conducen a `#contact`. El botón de correo abre una consulta a `info@kringelsolutions.com` con asunto según idioma. La dirección permanece visible y hay una acción de copia cuando el navegador la admite. No se simulan reservas ni envíos.

Para agregar una agenda real, completar `bookingPage` en `dist/main.js` con una URL HTTPS. Al configurarla, aparece la alternativa de agenda en el bloque de contacto; el correo sigue disponible. Mientras la URL esté vacía, no se muestra ninguna promesa de reserva ni mensajes de “coming soon”.

El selector ES/EN conserva el ancla actual. Los documentos tienen metadatos por idioma, canonical y hreflang. El contenido, contacto por correo y selector de idioma funcionan sin JavaScript. El menú móvil y la copia de correo son mejoras progresivas.

## Publicación y pendientes externos

La web se publica en Vercel en `https://kringelsolutions.com`; `www` redirige al dominio principal. `vercel.json` indica que es un sitio estático: ejecuta `npm run build` y sirve `dist/`. El DNS del dominio se gestiona en Hostinger; sus registros MX y SPF sostienen el correo corporativo y no deben modificarse. Conservar el `project_id` de `.openai/hosting.json`. `npm run check` verifica las cuatro páginas, anclas, archivos locales, referencias de accesibilidad, sintaxis, metadatos, contacto, datos legales, PNG y manifiesto, además de la página 404, `robots.txt`, `sitemap.xml`, `security.txt` y las cabeceras de seguridad.

`vercel.json` añade cabeceras de seguridad. La CSP está en modo `Report-Only`: cuando producción no muestre violaciones en la consola, hay que renombrarla a `Content-Security-Policy`. `build.mjs` también genera `404.html`, `robots.txt`, `sitemap.xml` y `.well-known/security.txt`; la fecha `Expires` de este último se renueva cada año.

La única medición es Vercel Web Analytics: estadísticas agregadas, sin cookies ni almacenamiento local, cargadas desde `/_vercel/insights/script.js` e informadas en las páginas de privacidad. Solo recoge datos con Analytics activado en el proyecto de Vercel. La web no incorpora formularios, analítica de marketing, cookies de seguimiento ni almacenamiento local del navegador. Las páginas de privacidad describen los canales actuales y el alojamiento. La entidad legal (YungaSafe OÜ, código 17448791, Tallinn) coincide con el Registro Mercantil de Estonia. Por decisión de los fundadores, el sitio no publica el domicilio completo; el enlace al registro permite consultarlo. No se inventaron certificaciones, teléfono ni testimonios.

Quedan para cuando los fundadores dispongan de los datos: URL y disponibilidad de agenda. Fuera del repositorio queda pendiente endurecer DMARC (hoy `p=none`) y valorar CAA y DNSSEC en Hostinger. Si cambia el dominio, actualizar `origin` en `build.mjs`, regenerar las páginas y verificar sus metadatos.

## Verificación visual

La revisión en navegador incluye español e inglés, escritorio y móvil de 390 px, navegación hacia contacto, cambio de idioma conservando la sección, apertura y cierre del menú con Escape, copia de correo y despliegue del diagrama. La recepción del correo y una reserva real requieren los servicios externos correspondientes; no se enviaron consultas de prueba.
