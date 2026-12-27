# Peso chileno a argentino

Calculadora web para pasar pesos chilenos (CLP) a pesos argentinos (ARS) usando el dólar oficial:

`ARS = CLP / pesos chilenos por dólar × pesos argentinos por dólar`

- En Configuración se edita cada cotización y se elige el dólar argentino: promedio, venta, tarjeta o un valor propio. Todo queda guardado en el navegador.
- Lee precios de etiquetas con una foto o con la cámara en vivo.
- El dólar oficial argentino se actualiza solo desde [DolarApi](https://dolarapi.com); si lo editas a mano, se respeta tu valor.
- Calcula el dólar que aplica tu tarjeta a partir de una compra real.
- Presupuesto en ARS, CLP o USD, con aviso al pasarse.
- Carrito con cantidades y total en pesos argentinos, chilenos y dólares.
- La lectura se hace en el propio dispositivo con [Tesseract.js](https://github.com/naptha/tesseract.js); las imágenes no se envían a ningún servidor.

Se puede instalar como app (PWA) y calcula sin conexión. No necesita compilación. La cámara en vivo necesita HTTPS.
