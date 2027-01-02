# Peso chileno a argentino

Calculadora web para pasar pesos chilenos (CLP) a pesos argentinos (ARS) usando el dólar oficial:

`ARS = CLP / pesos chilenos por dólar × pesos argentinos por dólar`

- En Configuración se editan las cotizaciones y se elige el dólar argentino: promedio, venta o un valor propio. Todo queda guardado en el navegador.
- Muestra aparte el costo con impuesto, para quien paga la tarjeta en pesos.
- Lee precios de etiquetas con una foto o con la cámara en vivo.
- El dólar oficial argentino se actualiza solo desde [DolarApi](https://dolarapi.com); si lo editas a mano, se respeta tu valor.
- Calcula el dólar que aplica tu tarjeta a partir de una compra real.
- Presupuesto en ARS, CLP o USD, con aviso al pasarse.
- Carrito con cantidades, descuentos y total en pesos argentinos, chilenos y dólares.
- Guarda cada carrito como una compra y resume lo gastado por día y en total.
- Comparte un resumen de las compras, guarda una copia en un archivo y la recupera.
- Permite anotar lo que cobró la tarjeta en cada compra y ajusta el dólar con ese dato.
- Lee el nombre del producto y, desde el carrito, abre la búsqueda en Mercado Libre Argentina.
- La lectura se hace en el propio dispositivo con [Tesseract.js](https://github.com/naptha/tesseract.js); las imágenes no se envían a ningún servidor.

Se puede instalar como app (PWA) y funciona sin conexión, también la cámara: el lector está en `reader/` y se guarda en el dispositivo al abrirla por primera vez. No necesita compilación. La cámara en vivo necesita HTTPS.

La versión se ve al final de Configuración. En cada publicación hay que subir `VERSION` y `RELEASED` en `index.html`.
