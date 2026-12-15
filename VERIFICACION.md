# Verificación de la entrega V4

Fecha: 9 de noviembre de 2026.

- Construcción de diez páginas y módulos locales. Catorce comprobaciones automáticas: documentos, navegación, controles ARIA, recursos, ausencia de enlaces vacíos, ausencia de rastreadores o credenciales en HTML, presupuesto de medios y compatibilidad entre los botones de animación y los clips reales del nuevo GLB.
- Revisión de escritorio en navegador de 1363 px y de las siete páginas comerciales en marcos de 320, 375 y 768 px. Se corrigió el desbordamiento de la portada en el marco más pequeño; el contenido medido no excedió el ancho del marco. Se revisó visualmente el laboratorio ampliado en el marco de 375 px.
- Interacciones nuevas observadas: cambio de vista del panel ilustrativo, paleta Aurora, nombre de marca, sobre, deslizador comparativo, creador de ideas hasta el resumen, traslado del resumen al formulario, nuevos campos y preparación del mensaje con los datos correspondientes. No se envió ningún mensaje a WhatsApp.
- Buscador global verificado con resultado vacío, búsqueda de laboratorio y navegación mediante Enter. Controles de modelo, acabado Aurora, velocidad, pausa, ampliación y cierre observados.
- El navegador tiene WebGL desactivado: se verificó el renderizador compatible con la malla real del robot, su animación de baile y la tarjeta texturizada, en escritorio y vista móvil. La rama GPU WebGL está implementada, pero su apariencia no se pudo verificar en este navegador. Conviene revisarla también en un dispositivo con WebGL.
- Motion Bot: 463.988 bytes, unas 3.237 caras triangulares y catorce clips. Los botones usan Wave, Dance y Jump; Idle es el estado de reposo. El archivo es autocontenido y no necesita decodificadores externos. Las acciones de una sola ejecución regresan a Idle.
- Robot original: 8.001.392 bytes y 183.106 triángulos. El modo compatible presenta su imagen de referencia para evitar procesar la malla pesada en CPU. El GLB optimizado pasó en la revisión anterior el validador Khronos con cero errores y advertencias.
- Se conservan los seis videos optimizados y sus pósteres. En la revisión anterior se comprobaron reproducción bajo demanda, carruseles, filtros de demos, ampliación de imágenes, menú móvil y asistente de contacto.

La revisión local no acredita la disponibilidad permanente de destinos externos, el hardware NFC o las funciones de la plataforma independiente de cuentas y pagos. Las demostraciones visuales no son conexiones reales a datos operativos.
