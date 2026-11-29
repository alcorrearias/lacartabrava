# Simply HTML → Angular 22
Migración inicial de las 94 páginas HTML a componentes standalone y rutas Angular.

## Requisitos
- Node.js compatible con Angular CLI 22
- npm

## Ejecutar
```bash
npm install
npm start
```
Abrir http://localhost:4200

## Compilar
```bash
npm run build
```

## Alcance
- Se conservan CSS, imágenes, fuentes, videos y bibliotecas originales.
- Cada página tiene un componente standalone y una ruta.
- Bootstrap, jQuery, GSAP y Swiper se cargan como bibliotecas heredadas.
- Los scripts inline se retiraron de los templates para evitar su ejecución dentro de Angular.
- Los enlaces HTML internos y la inicialización de plugins jQuery/GSAP requieren validación y ajustes para navegación SPA.
- Carrito, checkout, autenticación y formularios son demostraciones originales, sin backend ni pasarela de pagos.
