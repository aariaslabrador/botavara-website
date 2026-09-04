import type { Dictionary } from './types'

const en: Dictionary = {
  nav: {
    concept: 'Concept',
    menu: 'Menu',
    events: 'Events',
    ambience: 'Ambience',
    reviews: 'Reviews',
    info: 'Info',
    reserve: 'Reservations',
    reserveShort: 'Reserve',
  },
  hero: {
    eyebrow: 'Terrace · Yacht Club',
    claim: "Córdoba's finest sunset",
    lead: 'Mediterranean cuisine, chargrill and cocktails by the water, at the Breña II reservoir.',
    ctaReserve: 'Reserve a table',
    ctaMenu: 'View the menu',
  },
  concept: {
    eyebrow: 'Our concept',
    title: 'Fresh produce, live fire',
    paragraphs: [
      'Botavara was born at the Yacht Club of the Breña II reservoir, in Almodóvar del Río, with a simple idea: fresh produce, chargrill done right, and the best views in Córdoba.',
      'Every day of the week we open our terrace for lunch, dinner and long afternoons, with soft music and the water as our backdrop.',
    ],
    pillars: [
      { title: 'Fresh produce', text: 'Daily market selection, fish and chargrilled meats.' },
      { title: 'Reservoir views', text: 'An open terrace with the water as the main feature.' },
      { title: 'Long afternoons', text: 'Soft music and cocktails until the sun goes down.' },
    ],
  },
  menu: {
    eyebrow: 'The menu',
    title: 'Straight off the grill',
    lead: 'A selection from our menu. The full, up-to-date menu is on our digital menu.',
    categories: {
      parrilla: 'Chargrilled Starters',
      cocina: 'Kitchen Starters',
    },
    items: {
      'pan-brasa': { name: 'Chargrilled bread' },
      'pan-ajo-brasa': { name: 'Chargrilled garlic bread' },
      provolone: { name: 'Provolone', description: 'Melted cheese with natural tomato, ham and oregano' },
      'papas-arrugadas': { name: 'Wrinkled potatoes', description: 'Canary Island style' },
      'morcilla-cebolla': { name: 'Onion blood sausage', description: 'With French fries' },
      'chorizo-criollo': { name: 'Criollo chorizo', description: 'With chimichurri sauce and fries' },
      'empanada-criolla': { name: 'Criollo empanada', description: 'Homemade beef turnover' },
      cachopo: { name: 'Cachopo' },
    },
    fullMenuCta: 'See full menu',
  },
  events: {
    eyebrow: 'Private events',
    title: 'Celebrate in style at the yacht club',
    lead: 'Weddings, birthdays and corporate events with the terrace and the sunset as your backdrop. We tailor every event, from an intimate reception to a celebration for large groups.',
    items: [
      { title: 'Weddings & anniversaries', text: 'Ceremonies and celebrations by the water, with custom menus.' },
      { title: 'Birthdays & farewells', text: 'Reserved terrace spaces for groups, with music and cocktails.' },
      { title: 'Corporate events', text: 'Lunches, dinners and corporate presentations overlooking the reservoir.' },
    ],
    cta: 'Check availability',
  },
  gallery: {
    eyebrow: 'Ambience',
    title: 'Where the sun goes down',
    lead: 'A preview of the atmosphere. Real photographs of the terrace coming soon.',
    linkLabel: 'our Instagram',
    items: [
      { title: 'Sunset over the reservoir', description: 'The sun sets over the water right in front of the terrace.' },
      { title: 'Terrace on the water', description: 'Open-air tables with clear views over the yacht club.' },
      { title: 'Live chargrill', description: 'Meat and fish grilled in full view of diners.' },
      { title: 'Cocktails & live music', description: 'Soft live sessions to stretch out the afternoon.' },
    ],
  },
  reviews: {
    eyebrow: 'Reviews',
    title: 'What our guests say',
    ratingLabel: 'on TripAdvisor',
    rankingLabel: 'of 18 restaurants in Almodóvar del Río',
    quotes: [
      {
        text: 'A real guest review — to be filled in with an actual quote from Google or TripAdvisor.',
        source: 'Review pending',
      },
      {
        text: 'A real guest review — to be filled in with an actual quote from Google or TripAdvisor.',
        source: 'Review pending',
      },
      {
        text: 'A real guest review — to be filled in with an actual quote from Google or TripAdvisor.',
        source: 'Review pending',
      },
    ],
    cta: 'See all reviews on TripAdvisor',
  },
  info: {
    eyebrow: 'Find us',
    title: 'Get in touch',
    addressLabel: 'Address',
    hoursLabel: 'Hours',
    phoneLabel: 'Phone',
    mapsCta: 'Open in Google Maps',
  },
  reservations: {
    eyebrow: 'Reservations',
    title: 'Save your table',
    lead: "Book online in a minute, or if you'd rather, message us on WhatsApp.",
    qamareroCta: 'Book a table online',
    whatsappCta: 'WhatsApp',
    instagramCta: 'Follow us on Instagram',
    waDefault: "Hi! I'd like to book a table at Botavara.",
  },
  inquiry: {
    eyebrow: 'Events & inquiries',
    title: 'Planning an event or have another question?',
    lead: "Weddings, birthdays, large groups or anything else you need — tell us about it and we'll reply by email.",
    form: {
      name: 'Name',
      namePlaceholder: 'Your name',
      email: 'Email',
      emailPlaceholder: 'you@email.com',
      phone: 'Phone (optional)',
      phonePlaceholder: 'Your phone number',
      reason: 'Reason',
      reasonOptions: {
        event: 'Private event',
        group: 'Large group',
        general: 'General inquiry',
        other: 'Other',
      },
      people: 'Approx. number of guests',
      peoplePlaceholder: 'e.g. 20',
      date: 'Approximate date',
      message: 'Tell us what you need',
      messagePlaceholder: 'Event type, number of guests, budget, preferred time…',
      submit: 'Send inquiry',
      sending: 'Sending…',
      success: "Thanks! We've received your inquiry and will reply by email shortly.",
      error: "We couldn't send your message. Try again or message us on WhatsApp.",
    },
  },
  footer: {
    rights: 'All rights reserved.',
  },
}

export default en
