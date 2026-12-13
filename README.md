# KatheKaths · propuesta

Actualización del 13/12/2026: selector guiado de tres pasos, avance automático al elegir y navegación para volver. Los importes se muestran con terminación .99, sin descuentos ni precios comparativos. Potter Box ofrece exactamente tres opciones: 10 productos ($24.99), 10 + 1 Golden ($34.99) y 15 + 1 Golden ($44.99). Golden se muestra directamente en el paso de productos y se incluye en la consulta de WhatsApp. Las demás cajas conservan sus presentaciones anteriores. No se añadió una barra de ofertas.

Datos de las opciones en `public/box-options.js`; flujo en `public/app.js`. Comprobación: `node scripts/qa-order.cjs` (Chrome/Playwright; se puede indicar `PLAYWRIGHT_PATH`). Prueba móvil y escritorio, teclado, movimiento reducido y consulta interceptada sin enviar mensajes. `QA_URL=https://kathekaths.pages.dev/` ejecuta el recorrido contra la versión publicada.

Repositorio: [ElKavin05/KatheKaths---Page](https://github.com/ElKavin05/KatheKaths---Page), rama de producción `main`. [Cloudflare Pages](https://kathekaths.pages.dev/) está conectado al repositorio y publica automáticamente los cambios de `main`. Carpeta de salida: `public/`. Kevin autorizó subir y desplegar esta actualización el 13/12/2026.

Vista previa recomendada: `node scripts/preview.cjs` abre http://127.0.0.1:5194/#elige y sirve únicamente `public/`, sin caché.

Landing estática independiente. Carpeta publicable: `public/`. Muestra con noindex. Conserva los activos autorizados del proyecto; cualquier publicación adicional debe corresponder al encargo vigente.

Logo proporcionado por Kevin; imágenes de Anime Box obtenidas de Cuanto con autorización indicada por el cliente, 2026-11-04 (300 × 300). Precios y disponibilidad observados en https://cuanto.app/kathekaths el 2026-11-04; comprobar antes de publicar. WhatsApp enlazado desde la tienda. No se modificaron los fondos de las imágenes. Falta imagen de alta resolución, revisar referencias a franquicias, confirmar condiciones y ubicación exacta. No se incluyen políticas genéricas.

Actualización: selector de caja, cantidad e idea con consulta a WhatsApp +507 6634-4468 confirmado por Kevin. Precios de referencia de Cuanto, sujetos a confirmación. Imagen `caja-ilustracion.png` generada con la herramienta integrada de imagen: caja de regalo conceptual en crema, violeta, verde y dorado; no representa contenido ni presentación reales. Las tres imágenes recuperadas previamente eran archivos idénticos. Se solicitan originales diferenciados para recrear sus piezas fielmente. Animaciones ligeras con reducción de movimiento.
