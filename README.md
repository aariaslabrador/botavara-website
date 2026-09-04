# Botavara Córdoba

Modelo de web app para **Botavara Córdoba — Terraza Club Náutico**, restaurante situado
en el Embalse de la Breña II (Almodóvar del Río, Córdoba).

Stack: [Vite](https://vite.dev), React + TypeScript y [Tailwind CSS v4](https://tailwindcss.com).

## Diseño

Identidad minimalista y premium: paleta reducida (papel, tinta y un único acento
terracota), tipografía Fraunces (títulos) + Manrope (texto), motivo náutico en
línea fina, y animaciones sutiles de aparición al hacer scroll.

## Contenido

- Portada, concepto, carta (con precios), eventos privados, ambiente, reseñas,
  ubicación/horarios con mapa embebido, y reservas vía WhatsApp
- Selector de idioma **ES / EN** en la barra de navegación (sin recargar página)
- Botón flotante de WhatsApp

Los datos del negocio (teléfono, dirección, horarios, precios) viven en
[`src/data/site.ts`](./src/data/site.ts). Los textos en ambos idiomas viven en
[`src/i18n/es.ts`](./src/i18n/es.ts) y [`src/i18n/en.ts`](./src/i18n/en.ts).

## Próximos pasos sugeridos

- Sustituir las tarjetas de la sección "Ambiente" por fotografías reales del
  local (Instagram, sesión propia, etc.) en `src/components/Gallery.tsx`.
- Añadir citas reales de reseñas de clientes en `src/i18n/es.ts` / `en.ts`
  (sección `reviews.quotes`), hoy son placeholders.
- Revisar y ajustar la carta y los precios definitivos en `src/data/site.ts`.
- Conectar el formulario de reservas a un sistema real si se necesita
  confirmación automática (hoy redirige a WhatsApp).

## Desarrollo

```bash
npm install
npm run dev      # entorno de desarrollo
npm run build    # build de producción (incluye chequeo de tipos)
npm run preview  # sirve el build de producción localmente
npm run lint      # oxlint
```

## Despliegue

`npm run build` genera una carpeta `dist/` con archivos estáticos y rutas
relativas (`base: './'` en `vite.config.ts`), lista para subir tal cual a
cualquier hosting (FTP, cPanel, etc.), incluso dentro de una subcarpeta.
