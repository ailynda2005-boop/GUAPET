# GUAPET: copia actualizada del proyecto

Exportación del código actual al 13 de diciembre de 2026. No se ha modificado el diseño, el contenido ni la lógica de la página original.

## Abrir y ejecutar

1. Descomprime el ZIP y abre la carpeta `GUAPET` en Antigravity o en tu editor.
2. Instala Bun y usa una versión reciente de Node.js (22.12 o superior).
3. En una terminal dentro de la carpeta, ejecuta `bun install --frozen-lockfile`.
4. Copia `.env.example` como `.env`. Configura las conexiones que vayas a utilizar; la plantilla no incluye credenciales.
5. Ejecuta `bun run dev` y abre la dirección que muestre la terminal. No abras los archivos directamente con doble clic.
6. Para comprobar las pruebas: `bun run test --maxWorkers=2`.
7. Para generar la versión de despliegue: `bun run build`.

También puedes usar npm (`npm install`, `npm run dev`, `npm run build`), aunque Bun conserva las versiones del archivo `bun.lock`.

## GitHub y Antigravity

Abre la carpeta raíz completa, no únicamente `src`. Para GitHub crea un repositorio y sube el contenido de `GUAPET`, incluidos los archivos ocultos de configuración. No subas `.env`, credenciales, `node_modules` ni archivos generados. Esta copia tiene exclusiones añadidas a `.gitignore` para evitarlo. GitHub almacena el código; GitHub Pages no ejecuta por sí solo esta aplicación con renderizado de servidor.

La configuración actual utiliza TanStack Start, React y Vite, con Nitro y destino Cloudflare por defecto. Para otro alojamiento revisa el destino de Nitro; no se ha cambiado la configuración original de despliegue. Un equipo o alojamiento nuevo necesita sus propias variables de entorno y permisos de los servicios.

## Qué incluye

- Todas las páginas y componentes actuales: Inicio, Productos, detalle, Nosotros, Mayoristas, Contacto, Carrito, Blog y Referencias.
- Los veinte artículos, sus fuentes, fichas e imágenes actuales.
- Estilos, imágenes y renders originales del proyecto.
- Encuéntranos, dirección proporcionada por la propietaria y enlace Cómo llegar.
- Configuración, archivo de versiones de dependencias, pruebas, tipos generados y archivos de esquema disponibles.
- Las diez fotografías del documento original se han guardado además en `public/__l5e/assets-v1/`, respetando sus direcciones actuales para que estén disponibles fuera de Lovable.

## Conexiones y límites de esta copia

- No contiene claves privadas ni la clave gestionada de Google Maps. En un dominio nuevo hay que configurar una clave autorizada para Maps Embed en `VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY`; sin ella aparece el mensaje de configuración pendiente y se conserva Cómo llegar. El código actual no carga el mapa en localhost.
- Los datos alojados, cuentas y configuración de Lovable Cloud no se trasladan al descargar el código. No se incluye una exportación de datos ni de usuarios. Los nombres de variables de la plantilla se conservan como los espera el código.
- El chatbot con conversaciones guardadas y los perfiles no están integrados en las páginas actuales. Se incluyen los componentes preparatorios que existen, no una función terminada.
- Los videos siguen como espacios pendientes; no hay archivos de video generados.
- El correo, WhatsApp, Instagram y precios de ejemplo que el código marca pendientes necesitan confirmación de la propietaria. La exportación no los inventa ni los cambia.
- Las tipografías de Google y los enlaces a fuentes requieren conexión a internet.

## Comprobaciones

Las once pruebas existentes y la comprobación de tipos pasaron durante la exportación. Las diez fotografías añadidas coinciden en tamaño con los registros del proyecto y proceden del documento original. La instalación limpia con `bun install --frozen-lockfile` y la compilación con `bun run build` finalizaron correctamente. No se ha probado la web en un alojamiento externo ni se asume que un servicio externo funcione sin configuración.
