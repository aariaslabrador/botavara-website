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
    waDefault: string
  }
  inquiry: {
    eyebrow: string
    title: string
    lead: string
    form: {
      name: string
      namePlaceholder: string
      email: string
      emailPlaceholder: string
      phone: string
      phonePlaceholder: string
      reason: string
      reasonOptions: { event: string; group: string; general: string; other: string }
      people: string
      peoplePlaceholder: string
      date: string
      message: string
      messagePlaceholder: string
      submit: string
      sending: string
      success: string
      error: string
    }
  }
  footer: {
    rights: string
  }
}
