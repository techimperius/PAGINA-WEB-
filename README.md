# Technological Imperius · Premium Studio V4

Web comercial rediseñada con la identidad de la tarjeta Imperius: azul, plata y blanco perlado, ampliada con cian, violeta y coral. Conserva los recursos de marca, TIMPI, datos comerciales y destinos proporcionados por el usuario.

## Experiencia

- Diez páginas estáticas: inicio, laboratorio, marketing, invitaciones, sistemas, galería, contacto, privacidad, condiciones y 404.
- Portada con escultura cromática propia, tipografía animada, órbitas y tarjetas flotantes. Paneles asimétricos con estilos diferentes para cada disciplina.
- Mini panel de sistemas con vistas Ventas, Inventario y Reservas, siempre identificado como simulación con datos ficticios.
- Tres paletas para probar una identidad, nombre de marca editable y comparador de dos presentaciones conceptuales mediante deslizador.
- Laboratorio con cuatro modelos: núcleo procedural, Motion Bot animado, tarjeta Imperius y robot original. Acabados, velocidad, giro por arrastre, pausa, restablecimiento y ampliación con controles accesibles.
- Motion Bot incluye saludo, baile y salto reales mediante animaciones del GLB. Sus 464 kB se cargan al seleccionarlo. En equipos sin WebGL, un renderizador 3D compatible proyecta las mallas, la tarjeta texturizada y el robot animado en Canvas2D. El robot original de 8 MB usa una imagen de referencia en ese modo ligero.
- Creador de ideas de tres pasos que lleva el resumen al formulario. Campos opcionales de objetivo, plazo y referencia visual, con indicador de avance.
- Buscador global con Ctrl/⌘ K, flechas y Enter. Carruseles con teclado, desplazamiento táctil y reproducción automática opcional. Transiciones entre páginas donde el navegador las admita.
- Seis videos bajo demanda, vistas ampliadas de imágenes y selección de demos con búsqueda y filtros. Enlaces al catálogo de 163 demos y a doce ejemplos de invitaciones.
- Sonido opcional, inicialmente desactivado; pausa global y respeto a la preferencia de movimiento reducido. Navegación móvil, foco visible y controles con etiquetas accesibles.
- El formulario prepara un mensaje para WhatsApp y lo muestra para revisión. No lo envía automáticamente. TIMPI ofrece atajos de contacto, sin simular un servicio de IA.

## Desarrollo

```bash
npm ci
npm run build
npm run check
```

La salida se genera en `dist/`. Las dependencias Three.js, GSAP, fuentes y recursos se sirven localmente, con versiones fijadas en `package-lock.json`. Los módulos 3D se cargan bajo demanda. Los textos y destinos están en `src/content.mjs`; las páginas en `src/templates.mjs` y `src/v4-sections.mjs`; las interacciones en `src/client`; el diseño en `web/assets/styles.css` y `web/assets/v4.css`.

## Netlify

Para conectar el repositorio: comando `npm run build`, publicación `dist`, directorio base vacío. `netlify.toml` contiene esa configuración.

El ZIP de publicación directa contiene `index.html` y recursos en su raíz. Descomprime el ZIP y arrastra a Netlify la carpeta que contiene `index.html`. Su configuración usa publicación `.` y ningún comando de construcción para evitar el error de una carpeta `dist` inexistente.

La publicación de revisión no sustituye automáticamente la web de Netlify. El catálogo conserva exactamente `https://catalgo-techimperius.netlify.app`. No se alteraron los destinos de las tarjetas físicas ni su programación NFC.

## Contenido y alcance

Se conservaron teléfono, redes, ejemplos, servicios y medios seleccionados. Los precios de invitaciones S/25, S/42 y S/55 se muestran como referencias sujetas a confirmación. Las campañas antiguas se presentan como portafolio, sin afirmar vigencia actual.

El directorio `platform/` del ZIP original corresponde a un proyecto Next independiente con autenticación y pagos. No forma parte de esta web estática. No se incluyen cuentas, cobros, SUNAT ni integraciones operativas ficticias. Los archivos originales adjuntos permanecen intactos.

El robot original fue optimizado anteriormente de 95,55 MB a 8,00 MB. Los seis videos pasaron de 145,40 MB a 33,84 MB, conservando duración, FPS y audio AAC, con H.264 y faststart. No se descargan todos al abrir la portada.

Los avisos de recursos y licencias se incluyen en `assets/THIRD_PARTY_NOTICES.md`. Motion Bot es un modelo de muestra de Quaternius / Tomás Laulhé, adaptado por Don McCurdy, distribuido bajo CC0. No sustituye a TIMPI ni se presenta como una creación original de Imperius.
