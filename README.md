# KatheKaths · propuesta

Dinámica incorporada el 14/12/2026: la cantidad elegida corresponde a **burbujas sorpresa**. Cada burbuja puede esconder uno o más productos y un comodín puede sumar 1 o 2 burbujas. Los Golden indicados son productos premium incluidos, independientes de los comodines. Se conservan los precios .99 y los Golden confirmados. Cajas mixtas sigue por consulta.

La nueva sección `#burbujas` explica el proceso y presenta cuatro infografías originales con la identidad de KatheKaths, disponibles para ampliar y consultar en texto sin JavaScript. Archivos en `public/assets/dinamica/`; procedencia y reglas en [Guía de burbujas](docs/GUIA-BURBUJAS.md), prompts exactos en `docs/DINAMICA-IMAGENES.json`. Generadas con la herramienta integrada de imágenes, no fotos de productos reales. El selector, resumen y WhatsApp usan la misma unidad de burbujas. `node scripts/build-bubble-section.cjs` regenera el contenido HTML a partir de los datos de opciones; ante cambios de precios también deben revisarse las infografías.

Opciones Golden ampliadas el 14/12/2026 por indicación de Kevin:

| Caja | Opción de 15 burbujas | Opción de 20 burbujas |
| --- | --- | --- |
| Beauty Box | 15 + 1 Golden · $29.99 | 20 + 2 Golden · $39.99 |
| Letter Box | 15 + 1 Golden · $29.99 | 20 + 2 Golden · $39.99 |
| Anime Box | 15 + 1 Golden · $34.99 | 20 + 1 Golden · $44.99 |

Las opciones de 10 burbujas y Potter Box conservan sus importes e inclusiones. Todas las opciones premium usan el mismo borde y etiqueta Golden de Potter, con cantidad y texto singular/plural correctos. `golden` en `public/box-options.js` expresa un número (1 o 2), utilizado en la ficha y en WhatsApp. El resumen y el mensaje conservan caja, opción, cantidad Golden y precio. La prueba de navegador verifica las seis nuevas opciones y sus mensajes sin enviarlos.

Revisión de la barra del 14/12/2026: Kevin confirmó que tipografía y mayúsculas aplican **solo a la barra de ofertas**. Fondo rojo, título sans serif más marcado, dos estrellas en extremos opuestos, fecha enmarcada y cuatro bloques con las etiquetas completas DÍAS, HORAS, MINUTOS y SEGUNDOS. Conserva el cierre confirmado del 25/12/2026 a las 23:59 de Panamá.

Actualización del 14/12/2026: etiquetas de precio más compactas, conservando verde, contorno e importes. Nieve decorativa en toda la ventana, sin bloquear la interacción y desactivada al reducir movimiento. Barra de «Ofertas de fin de año» con «Stock limitado» en rojo y cuenta regresiva hasta el **25 de diciembre de 2026 a las 11:59 p. m. de Panamá**, fecha confirmada por Kevin. `public/seasonal.js` centraliza la fecha en el atributo `data-deadline` de la barra; `public/seasonal.css` contiene estos ajustes. Es un plazo de campaña, no un contador de inventario. No se agregan porcentajes de descuento ni se inventan cantidades. Al terminar, desaparecen el contador y el aviso de stock, y la barra indica que la campaña finalizó. No reinicia al recargar.

La prueba `scripts/qa-order.cjs` incluye nieve sin bloqueo, precios compactos con colores conservados, fin y recarga del contador mediante reloj simulado, además de los recorridos de pedido. En este equipo puede usarse `PLAYWRIGHT_PATH` para apuntar a la instalación disponible de Playwright.

Actualización del 13/12/2026: selector guiado de tres pasos, avance automático al elegir y navegación para volver. Los importes se muestran con terminación .99, sin descuentos ni precios comparativos. Potter Box ofrece exactamente tres opciones: 10 productos ($24.99), 10 + 1 Golden ($34.99) y 15 + 1 Golden ($44.99). Golden se muestra directamente en el paso de productos y se incluye en la consulta de WhatsApp. Las demás cajas conservan sus presentaciones anteriores. La barra de ofertas se incorporó en la actualización posterior del 14/12/2026.

Datos de las opciones en `public/box-options.js`; flujo en `public/app.js`. Comprobación: `node scripts/qa-order.cjs` (Chrome/Playwright; se puede indicar `PLAYWRIGHT_PATH`). Prueba móvil y escritorio, teclado, movimiento reducido y consulta interceptada sin enviar mensajes. `QA_URL=https://kathekaths.pages.dev/` ejecuta el recorrido contra la versión publicada.

Repositorio: [ElKavin05/KatheKaths---Page](https://github.com/ElKavin05/KatheKaths---Page), rama de producción `main`. [Cloudflare Pages](https://kathekaths.pages.dev/) está conectado al repositorio y publica automáticamente los cambios de `main`. Carpeta de salida: `public/`. Kevin autorizó subir y desplegar esta actualización el 13/12/2026.

Vista previa recomendada: `node scripts/preview.cjs` abre http://127.0.0.1:5194/#elige y sirve únicamente `public/`, sin caché.

Landing estática independiente. Carpeta publicable: `public/`. Muestra con noindex. Conserva los activos autorizados del proyecto; cualquier publicación adicional debe corresponder al encargo vigente.

Logo proporcionado por Kevin; imágenes de Anime Box obtenidas de Cuanto con autorización indicada por el cliente, 2026-11-04 (300 × 300). Precios y disponibilidad observados en https://cuanto.app/kathekaths el 2026-11-04; comprobar antes de publicar. WhatsApp enlazado desde la tienda. No se modificaron los fondos de las imágenes. Falta imagen de alta resolución, revisar referencias a franquicias, confirmar condiciones y ubicación exacta. No se incluyen políticas genéricas.

Actualización: selector de caja, cantidad e idea con consulta a WhatsApp +507 6634-4468 confirmado por Kevin. Precios de referencia de Cuanto, sujetos a confirmación. Imagen `caja-ilustracion.png` generada con la herramienta integrada de imagen: caja de regalo conceptual en crema, violeta, verde y dorado; no representa contenido ni presentación reales. Las tres imágenes recuperadas previamente eran archivos idénticos. Se solicitan originales diferenciados para recrear sus piezas fielmente. Animaciones ligeras con reducción de movimiento.
