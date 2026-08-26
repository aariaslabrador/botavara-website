# Botavara Córdoba

Modelo de web app para **Botavara Córdoba — Terraza Club Náutico**, restaurante situado
en el Embalse de la Breña II (Almodóvar del Río, Córdoba).

Stack: [Vite](https://vite.dev), React + TypeScript y [Tailwind CSS v4](https://tailwindcss.com).

## Contenido

- Portada con escena ilustrada de atardecer (CSS/SVG, sin dependencias externas)
- Concepto / propuesta del restaurante
- Carta con categorías y precios de ejemplo
- Sección de ambiente (placeholders listos para sustituir por fotos reales)
- Ubicación con horarios, teléfono y mapa embebido
- Formulario de reservas que compone un mensaje de WhatsApp
- Botón flotante de WhatsApp

Todo el contenido editable (nombre, dirección, horarios, carta, textos) vive en
[`src/data/content.ts`](./src/data/content.ts).

## Próximos pasos sugeridos

- Sustituir las tarjetas de la sección "Ambiente" por fotografías reales del
  local (Instagram, sesión propia, etc.) en `src/components/Gallery.tsx`.
- Revisar y ajustar la carta y los precios definitivos.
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
