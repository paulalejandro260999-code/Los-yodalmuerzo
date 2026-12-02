# Los Yodalmuerzos — Proyecto final Front-End

Sitio académico de viandas y platos caseros. Incluye ocho platos, reseñas de ejemplo, formulario de contacto, una sección que consume una API REST y carrito persistente.

## Archivos

- `index.html`: estructura semántica, navegación, menú, reseñas, contacto y SEO básico.
- `styles.css`: diseño visual responsive con Flexbox, CSS Grid y Media Queries.
- `script.js`: funcionalidades JavaScript, manipulación del DOM, carrito, LocalStorage y consumo de API REST mediante Fetch.
- `css/` e `img/`: carpetas de recursos y archivos del desarrollo del proyecto.
- `FUENTES-FOTOS.md`: documentación de fuentes utilizadas para las imágenes.

## Cómo abrir
1. Descargá y extraé el ZIP.
2. Abrí la carpeta `Los-Yodalmuerzos` en Visual Studio Code.
3. Abrí `index.html` con Live Server (recomendado) o en el navegador.
4. Necesitás conexión a internet para Google Fonts, Bootstrap, las fotografías remotas y DummyJSON.

## Funcionalidades para probar
- Agregá platos desde las tarjetas.
- Cambiá cantidades con `+` y `−` o eliminá productos.
- Recargá la página: el carrito debe mantenerse mediante `localStorage`.
- La sección “Inspiración del día” obtiene tres recetas desde `https://dummyjson.com/recipes` con `fetch()`.
- El botón “Finalizar consulta” copia el detalle del carrito al formulario; no procesa pagos.
- El formulario usa el endpoint Formspree ya configurado en la versión original. Hacé una prueba y confirmá que llega el correo.

## Publicar en GitHub Pages
1. Creá un repositorio público en GitHub.
2. Subí el contenido de esta carpeta (el archivo `index.html` debe quedar en la raíz).
3. Entrá en **Settings → Pages**.
4. En **Build and deployment**, elegí **Deploy from a branch**.
5. Seleccioná `main` y `/ (root)`, y guardá.
6. Esperá la URL que genera GitHub Pages y probá el sitio publicado.

## Aclaraciones académicas
- Los precios y reseñas son datos ficticios de demostración.
- Las reseñas con Luis Montero, Tomas Landaeta y Nahuel Ferreyra son ejemplos redactados para la maqueta, no testimonios verificados.
- Las recetas de la API son inspiración externa; no forman parte del menú ni del carrito de venta.
- No hay pasarela de pago ni confirmación real de pedidos.
