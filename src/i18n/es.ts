import type { Dictionary } from './types'

const es: Dictionary = {
  nav: {
    concept: 'Concepto',
    menu: 'Carta',
    events: 'Eventos',
    ambience: 'Ambiente',
    reviews: 'Reseñas',
    info: 'Info',
    reserve: 'Reservas',
    reserveShort: 'Reservar',
  },
  hero: {
    eyebrow: 'Terraza · Club Náutico',
    claim: 'La mejor puesta de sol de Córdoba',
    lead: 'Cocina mediterránea, brasa y cócteles frente al agua, en el Embalse de la Breña II.',
    ctaReserve: 'Reservar mesa',
    ctaMenu: 'Ver la carta',
  },
  concept: {
    eyebrow: 'Nuestro concepto',
    title: 'Cocina mediterránea frente al agua',
    paragraphs: [
      'Botavara nace en el Club Náutico del Embalse de la Breña II, en Almodóvar del Río, con una idea simple: producto fresco, brasa bien hecha y las mejores vistas de Córdoba.',
      'De lunes a domingo abrimos nuestra terraza para comidas, cenas y sobremesas largas, con música suave y el agua como telón de fondo.',
    ],
    pillars: [
      { title: 'Producto fresco', text: 'Selección diaria de mercado, pescado y carnes de brasa.' },
      { title: 'Vistas al embalse', text: 'Terraza abierta con el agua como protagonista.' },
      { title: 'Sobremesa larga', text: 'Música suave y cócteles hasta que se apague el sol.' },
    ],
  },
  menu: {
    eyebrow: 'La carta',
    title: 'Sabores frente al agua',
    lead: 'Una selección de nuestra carta. La carta completa y actualizada está en nuestra carta digital.',
    categories: {
      parrilla: 'Entrantes a la Parrilla',
      cocina: 'Entrantes de Cocina',
    },
    items: {
      'pan-brasa': { name: 'Pan a la Brasa' },
      'pan-ajo-brasa': { name: 'Pan con Ajo a la Brasa' },
      provolone: { name: 'Provolone', description: 'Queso fundido con tomate natural, jamón y orégano' },
      'papas-arrugadas': { name: 'Papas Arrugadas', description: 'Al estilo canario' },
      'morcilla-cebolla': { name: 'Morcilla de Cebolla', description: 'Con patatas fritas' },
      'chorizo-criollo': { name: 'Chorizo Criollo', description: 'Con salsa chimichurri y patatas fritas' },
      'empanada-criolla': { name: 'Empanada Criolla', description: 'Empanadilla casera de carne de ternera' },
      cachopo: { name: 'Cachopo' },
    },
    fullMenuCta: 'Ver carta completa',
  },
  events: {
    eyebrow: 'Eventos privados',
    title: 'Celebra frente al agua',
    lead: 'Bodas, cumpleaños y eventos de empresa con la terraza y el atardecer como escenario. Diseñamos el evento a medida, desde un aperitivo íntimo hasta una celebración para grandes grupos.',
    items: [
      { title: 'Bodas y aniversarios', text: 'Ceremonias y celebraciones junto al agua, con menús personalizados.' },
      { title: 'Cumpleaños y despedidas', text: 'Espacios reservados en terraza para grupos, con música y cóctel.' },
      { title: 'Eventos de empresa', text: 'Comidas, cenas y presentaciones corporativas con vistas al embalse.' },
    ],
    cta: 'Consultar disponibilidad',
  },
  gallery: {
    eyebrow: 'Ambiente',
    title: 'El lugar donde se pone el sol',
    lead: 'Vista previa del ambiente. Próximamente, fotografías reales de la terraza.',
    linkLabel: 'nuestro Instagram',
    items: [
      { title: 'Atardecer en el embalse', description: 'El sol cae sobre el agua justo frente a la terraza.' },
      { title: 'Terraza sobre el agua', description: 'Mesas al aire libre con vistas despejadas al club náutico.' },
      { title: 'Brasa en directo', description: 'Carnes y pescados a la parrilla, a la vista de los comensales.' },
      { title: 'Cócteles y música en vivo', description: 'Sesiones suaves de música para alargar la sobremesa.' },
    ],
  },
  reviews: {
    eyebrow: 'Reseñas',
    title: 'Lo que dicen quienes nos visitan',
    ratingLabel: 'en TripAdvisor',
    rankingLabel: 'de 18 restaurantes en Almodóvar del Río',
    quotes: [
      {
        text: 'Reseña real de un cliente — a completar con una cita textual de Google o TripAdvisor.',
        source: 'Reseña pendiente de añadir',
      },
      {
        text: 'Reseña real de un cliente — a completar con una cita textual de Google o TripAdvisor.',
        source: 'Reseña pendiente de añadir',
      },
      {
        text: 'Reseña real de un cliente — a completar con una cita textual de Google o TripAdvisor.',
        source: 'Reseña pendiente de añadir',
      },
    ],
    cta: 'Ver todas las reseñas en TripAdvisor',
  },
  info: {
    eyebrow: 'Cómo llegar',
    title: 'Encuéntranos',
    addressLabel: 'Dirección',
    hoursLabel: 'Horario',
    phoneLabel: 'Teléfono',
    mapsCta: 'Abrir en Google Maps',
  },
  reservations: {
    eyebrow: 'Reservas',
    title: 'Guárdanos tu mesa',
    lead: 'Reservá online en un minuto, o si preferís, escribinos por WhatsApp o completá el formulario.',
    qamareroCta: 'Reservar mesa online',
    whatsappCta: 'WhatsApp',
    instagramCta: 'Síguenos en Instagram',
    form: {
      name: 'Nombre',
      namePlaceholder: 'Tu nombre',
      date: 'Fecha',
      time: 'Hora',
      people: 'Nº de personas',
      notes: 'Notas (opcional)',
      notesPlaceholder: 'Alergias, celebraciones, mesa junto al agua…',
      submit: 'Continuar por WhatsApp',
    },
    waMessage: ({ name, people, date, time, notes }) =>
      [
        `¡Hola! Soy ${name || '—'} y me gustaría reservar mesa en Botavara.`,
        `Personas: ${people}`,
        date && `Fecha: ${date}`,
        time && `Hora: ${time}`,
        notes && `Notas: ${notes}`,
      ]
        .filter(Boolean)
        .join('\n'),
    waDefault: '¡Hola! Me gustaría reservar una mesa en Botavara.',
  },
  footer: {
    rights: 'Todos los derechos reservados.',
  },
}

export default es
