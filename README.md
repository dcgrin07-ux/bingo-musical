# Bingo Musical

Aplicación local en español para preparar cartones musicales y controlar un juego.

## Requisitos

- Node.js 20.19+ o 22.12+.
- Navegador moderno con IndexedDB, Canvas y Service Worker.

## Inicio

```sh
npm install
npm run dev
```

Para generar y servir la versión de producción:

```sh
npm run build
npm run preview
```

La PWA requiere servir la aplicación por HTTPS o localhost. Los datos se guardan en IndexedDB del navegador; exportá respaldos JSON para transferirlos a otro dispositivo.

El repositorio está configurado para publicar en GitHub Pages con GitHub Actions cada vez que se actualiza `main`.

## Incluye

- Biblioteca local de canciones con alta, edición, búsqueda, carga masiva y CSV.
- Proyectos, duplicación y respaldo JSON.
- Generación de combinaciones únicas, numeradas, sin repetir canciones dentro del cartón y con reparto aproximado equilibrado.
- Diseño general con fondo ajustable (encuadre, tamaño, posición y opacidad), tamaño físico del cartón, cuadrícula transparente y exportación de PNG, ZIP de PNG y PDF A4.
- Impresión directa de todos los cartones con 1, 2 o 4 por hoja; el PDF completo respeta la cantidad por página, orientación y márgenes.
- Modo Juego manual con progreso, desmarcado, reinicio y registro de verificaciones BINGO.
- Manifest, iconos suministrados y service worker con caché offline.

## Alcance actual

La edición de estilo se aplica al proyecto completo; el editor de cada cartón por separado, categorías/géneros y recorte manual de fondos todavía no están implementados. El importador CSV está pensado para filas sencillas con canción y artista.
