// Datos no traducibles del negocio (hechos, no textos de marketing).

export const site = {
  name: 'Botavara',
  fullName: 'Botavara Córdoba',
  phone: '+34 644 25 33 00',
  whatsapp: '34644253300',
  instagram: 'https://www.instagram.com/botavara_cordoba',
  tripadvisor:
    'https://www.tripadvisor.com/Restaurant_Review-g1125888-d25360038-Reviews-Botavara_Terraza_Club_Nautico-Almodovar_del_Rio_Province_of_Cordoba_Andalucia.html',
  // Carta digital y reservas en línea (Qamarero) — canal de reserva principal.
  qamarero: 'https://r.qamarero.com/botavara',
  contactEmail: 'botavaracordoba@gmail.com',
  // Envío del formulario de eventos/consultas sin backend propio (FormSubmit).
  formEndpoint: 'https://formsubmit.co/ajax/botavaracordoba@gmail.com',
  address: 'Embalse de la Breña II, Parcela 13 · 14720 Almodóvar del Río, Córdoba',
  mapsQuery: 'Botavara Terraza Club Náutico, Embalse de la Breña II, Almodóvar del Río',
  rating: { value: 4.6, ranking: 4, of: 18 },
}

export const hours = [
  { days: { es: 'Lunes a jueves', en: 'Monday to Thursday' }, time: '19:00 – 02:00' },
  { days: { es: 'Viernes y sábado', en: 'Friday & Saturday' }, time: '12:00 – 02:00' },
  { days: { es: 'Domingo', en: 'Sunday' }, time: '12:00 – 01:00' },
]

// Selección de la carta real (fuente: carta digital Qamarero). No es la carta
// completa — se amplía a medida que se confirman más categorías y platos.
export const menuPrices = {
  parrilla: [
    { key: 'pan-brasa', price: 1.2 },
    { key: 'pan-ajo-brasa', price: 1.5 },
    { key: 'provolone', price: 10 },
    { key: 'papas-arrugadas', price: 8 },
    { key: 'morcilla-cebolla', price: 8.5 },
    { key: 'chorizo-criollo', price: 9.5 },
  ],
  cocina: [
    { key: 'empanada-criolla', price: 4 },
    { key: 'cachopo', price: 26 },
  ],
}
