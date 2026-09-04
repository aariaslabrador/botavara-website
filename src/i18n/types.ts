export type Lang = 'es' | 'en'

export type MenuItemText = { name: string; description?: string }

export type Dictionary = {
  nav: {
    concept: string
    menu: string
    events: string
    ambience: string
    reviews: string
    info: string
    reserve: string
    reserveShort: string
  }
  hero: {
    eyebrow: string
    claim: string
    lead: string
    ctaReserve: string
    ctaMenu: string
  }
  concept: {
    eyebrow: string
    title: string
    paragraphs: string[]
    pillars: { title: string; text: string }[]
  }
  menu: {
    eyebrow: string
    title: string
    lead: string
    categories: Record<keyof typeof import('../data/site').menuPrices, string>
    items: Record<string, MenuItemText>
    fullMenuCta: string
  }
  events: {
    eyebrow: string
    title: string
    lead: string
    items: { title: string; text: string }[]
    cta: string
  }
  gallery: {
    eyebrow: string
    title: string
    lead: string
    linkLabel: string
    items: { title: string; description: string }[]
  }
  reviews: {
    eyebrow: string
    title: string
    ratingLabel: string
    rankingLabel: string
    quotes: { text: string; source: string }[]
    cta: string
  }
  info: {
    eyebrow: string
    title: string
    addressLabel: string
    hoursLabel: string
    phoneLabel: string
    mapsCta: string
  }
  reservations: {
    eyebrow: string
    title: string
    lead: string
    qamareroCta: string
    whatsappCta: string
    instagramCta: string
    form: {
      name: string
      namePlaceholder: string
      date: string
      time: string
      people: string
      notes: string
      notesPlaceholder: string
      submit: string
    }
    waMessage: (data: { name: string; people: string; date: string; time: string; notes: string }) => string
    waDefault: string
  }
  footer: {
    rights: string
  }
}
