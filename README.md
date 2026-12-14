# PruebaReact
Una página responsive con React 18, Material UI 5 y TypeScript 4.9. Se mantiene Create React App (`react-scripts` 5.0.1) del package.json facilitado. El nombre del paquete se ha pasado a minúsculas.

## Desarrollo
```bash
npm install
npm start
```
Puerto predeterminado: 3000. En Docker: `HOST=0.0.0.0 PORT=3000 npm start` y publicar el puerto correspondiente.

## Producción
```bash
npm run build
```
Sirve el contenido de `build/` con Nginx. No es `dist/` porque este proyecto utiliza CRA, no Vite.

No se incluyen node_modules ni package-lock.json. No se ha ejecutado la instalación ni la compilación; CRA puede presentar advertencias o incompatibilidades con Node 24.
