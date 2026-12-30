# Bocanada · menú digital

Next.js 16 / React 19 con exportación estática en GitHub Pages.
El dominio existente es https://bocanada.flatlatte.com/; el CNAME, la carpeta
de salida `out/`, las rutas y el workflow de despliegue de `main` se conservan.

## Desarrollo local

Requiere Node.js 22 (la versión configurada en GitHub Actions).

```bash
npm ci
npm run dev
```

Abrir http://localhost:3000.

```bash
node --test tests/*.test.mjs
npm run lint
npm run build
```

## Actualizar el catálogo

- `data/products.js`: categorías, 25 productos, precios, variantes, opciones,
  pedidos anticipados y fotografías. Los importes se transcribieron de las
  capturas de Instagram entregadas el 30 de diciembre de 2026 (historias de
  distintas antigüedades). No son precios verificados como vigentes.
- `public/catalog/`: capturas facilitadas por la desarrolladora; la UI recorta
  visualmente el área de cada producto sin recrearlo con IA. Reemplazarlas
  con fotos originales de alta resolución cuando estén disponibles.
- `data/business.js`: redes y WhatsApp centralizados. El número por defecto
  es el que utilizaba el checkout anterior: 529212028916. El footer y la página
  de carrito anteriores usaban otro número; confirmar el correcto con el
  negocio antes de publicar o configurar NEXT_PUBLIC_WHATSAPP_NUMBER al compilar.
- `data/shippingZones.js`: tarifas conservadas del proyecto anterior, se
  muestran como estimadas. Verificar las colonias, los costos y la fórmula de
  envíos fuera de Coatza.
- `data/order.js`: cálculo de envío, fecha y generación del mensaje.
- `context/CartContext.js`: carrito persistente; restaura variantes y precios
  actuales del catálogo, no confía en los precios guardados previamente.

## Antes de fusionar a main

1. Validar cada producto, precio, presentación y disponibilidad con Bocanada.
   Especialmente la galletería fina (historia de 142 semanas), las historias
   de 41 semanas y la edición de temporada de cookie cake. Confirmar si se
   mantiene el recargo de listón y tag. No se inventaron precios para tiramisú.
2. Verificar el WhatsApp, el 50% de anticipo, las 24 horas de anticipación y
   las modalidades y tarifas de entrega.
3. Probar en móvil y escritorio; realizar una prueba de WhatsApp solamente
   con autorización del negocio.
4. Confirmar derechos y aprobación para publicar las fotografías de las
   capturas; sustituir las imágenes por originales de ser posible.
5. Al fusionar a `main`, GitHub Actions publica automáticamente la
   exportación estática en el dominio existente. La rama de trabajo no publica.

El checkout es una solicitud de pedido, no una pasarela de cobro. No se
promete disponibilidad inmediata ni se inventa stock. No se añadió una
integración de Sheets: el menú sigue siendo estático, centralizado y editable.
