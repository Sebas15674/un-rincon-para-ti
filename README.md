# Un pequeño espacio para Laura de los Ángeles

Mini-aplicación web (Single Page Application) Mobile-First con estética nocturna editorial, micro-interacciones fluidas con Framer Motion y arquitectura modular lista para crecer.

## Personalización rápida

Todo el contenido editable vive en `src/data/`:

- **`src/data/config.js`**: Cambia `FRIEND_NAME` por el nombre real de tu amiga y ajusta los textos de bienvenida o las pestañas del dock.
- **`src/data/moodsData.js`**: Edita o agrega mensajes (y versículos con `reference`) en cualquiera de las 4 categorías del *Modo del Día*.
- **`src/data/lanternsData.js`**: Edita o agrega deseos/oraciones para las linternas flotantes y el mensaje final de cierre.

## Cómo agregar un nuevo módulo en el futuro

1. Crea una carpeta en `src/modules/TuModulo/index.jsx`.
2. Regístralo en `src/modules/index.js` dentro de `MODULE_REGISTRY`.
3. Añade su pestaña en `MODULES_CONFIG` dentro de `src/data/config.js` para que aparezca automáticamente en el dock flotante inferior.

## Desarrollo local

```bash
npm install
npm run dev
```

## Compilar y desplegar en GitHub Pages

El proyecto ya tiene `base: './'` configurado en `vite.config.js`.

```bash
npm run build
```

La carpeta generada `dist/` queda lista para subirse directamente a GitHub Pages (por ejemplo, publicando la rama `gh-pages` o mediante un workflow de GitHub Actions que publique `./dist`).
