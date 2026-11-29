# La Carta Brava — Angular 22 + Simply Template + Supabase

Proyecto **Angular 22.3** (standalone, zoneless, signals, lazy-loaded routes) basado en las **94 páginas HTML** del template **Simply**, migrado de forma limpia sin jQuery (usando **Bootstrap 5**, **Bootstrap Icons**, **Swiper**, **GSAP 3** nativo con `ScrollTrigger` / `SplitText` / `ScrambleTextPlugin`) y listo para conectar con **Supabase**.

## Requisitos

- Node.js 22+ (probado con Node 26 y Angular CLI 22.3.0)
- npm 11+

## Primeros pasos

```bash
npm install
npm start
```

La aplicación se abre en `http://localhost:4200/`.

> En Windows con PowerShell restringido, puedes usar `npm.cmd start` o `npm.cmd run build`.

## Configuración de Supabase

1. Abre tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard) → **Project Settings → API**.
2. Edita las credenciales en:
   - `src/environments/environment.development.ts` (desarrollo)
   - `src/environments/environment.ts` (producción)
3. Ejecuta el script SQL inicial [`supabase/schema.sql`](supabase/schema.sql) en el **SQL Editor** de Supabase para crear las tablas `profiles`, `contact_messages` y `newsletter_subscribers` con sus políticas RLS.

## Estructura principal

- `src/app/core/supabase/supabase.service.ts` — Cliente singleton de Supabase con signals (`session`, `user`, `isAuthenticated`, `isConfigured`), Auth (`signInWithPassword`, `signUp`, `signInWithOAuth`, `resetPasswordForEmail`, `updatePassword`, `signOut`) y helpers de tablas (`from()`, `storage`, `submitContactMessage`, `subscribeNewsletter`).
- `src/app/core/guards/auth.guard.ts` — `authGuard` y `guestGuard`.
- `src/app/core/services/gsap-animations.service.ts` — Animaciones GSAP 3 con limpieza automática por ruta (`gsap.context()`).
- `src/app/core/services/template-interactions.service.ts` — Interacciones UI nativas (Bootstrap 5, Swiper, scroll reveal, filtros, lightbox, tienda, formularios conectados a Supabase).
- `src/app/layout/` — `SiteHeaderComponent` (6 variantes), `SiteFooterComponent` (4 variantes), `SearchOverlayComponent` y `BackToTopComponent`.
- `src/app/pages/` — Las 94 páginas del template Simply organizadas por dominio (`home`, `company`, `services`, `portfolio`, `blog`, `shop`, `auth`, `contact`, `elements`, `utility`), todas con carga diferida en `src/app/app.routes.ts`.
- `simply/` — Template HTML original conservado como referencia.

## Comandos útiles

```bash
npm start       # Servidor de desarrollo
npm run build   # Build de producción (dist/lacartabrava)
npm test        # Pruebas unitarias con Vitest
```
