# Dinámica de burbujas · 2026-12-14

Fuente: flyer de cuatro Box aportado por Kevin y su explicación en este chat. La cantidad de cada opción corresponde a **burbujas sorpresa**, no a una selección de productos concretos. Una burbuja puede esconder uno o más productos. Un comodín puede sumar una o dos burbujas, por lo que el resultado puede incluir productos adicionales. No se publican probabilidades, resultados simulados ni una cantidad fija de extras.

Golden es un producto premium incluido en las opciones que lo indican; es independiente de los comodines. Se conservan los importes .99 previamente confirmados, en lugar de volver a los precios redondeados del flyer.

| Box | Opción inicial | Segunda opción | Tercera opción |
| --- | --- | --- | --- |
| Potter | 10 burbujas · $24.99 | 10 + 1 Golden · $34.99 | 15 + 1 Golden · $44.99 |
| Beauty | 10 burbujas · $19.99 | 15 + 1 Golden · $29.99 | 20 + 2 Golden · $39.99 |
| Anime | 10 burbujas · $24.99 | 15 + 1 Golden · $34.99 | 20 + 1 Golden · $44.99 |
| Letter | 10 burbujas · $19.99 | 15 + 1 Golden · $29.99 | 20 + 2 Golden · $39.99 |

Cuatro infografías originales generadas con la herramienta integrada de imágenes, guardadas en `public/assets/dinamica/`: `potter-box.png`, `beauty-box.png`, `anime-box.png` y `letter-box.png`. No reutilizan el flyer como imagen ni representan productos reales. Conservan la identidad crema, verde bosque, violeta y dorado, con ilustración conceptual de una burbuja, un regalo y una tarjeta de comodín. Los prompts exactos constan en `DINAMICA-IMAGENES.json`.

La sección `#burbujas` explica los tres pasos, diferencia Golden y comodín y ofrece las cuatro imágenes ampliables. Cada imagen tiene resumen de opciones en HTML mediante `details`, accesible también sin JavaScript. Los enlaces «Elegir» conservan el recorrido hacia la Box correspondiente. El visor reutiliza el diálogo de imágenes existente y mantiene cierre por teclado y retorno del foco.

`public/box-options.js` mantiene precios, Golden y nueva cantidad `bubbles`. Selector, resumen y WhatsApp usan «burbujas sorpresa» e incluyen la explicación, sin prometer extras automáticos. Cajas mixtas conserva su modalidad de consulta, porque el flyer solo describe las cuatro Box nombradas.

Después de cambiar opciones, regenerar el HTML de la guía con `node scripts/build-bubble-section.cjs`. Si cambian precios o inclusiones, también hay que actualizar las infografías con la herramienta de imágenes y revisar visualmente sus textos. La guía no se presenta como inventario en tiempo real ni como un sorteo interactivo.
