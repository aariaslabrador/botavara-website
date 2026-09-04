// Datos no traducibles del negocio (hechos, no textos de marketing).

export const site = {
  name: 'Botavara',
  fullName: 'Botavara Córdoba',
  phone: '+34 644 25 33 00',
  whatsapp: '34644253300',
  instagram: 'https://www.instagram.com/botavara_cordoba',
  tripadvisor:
    'https://www.tripadvisor.com/Restaurant_Review-g1125888-d25360038-Reviews-Botavara_Terraza_Club_Nautico-Almodovar_del_Rio_Province_of_Cordoba_Andalucia.html',
  address: 'Embalse de la Breña II, Parcela 13 · 14720 Almodóvar del Río, Córdoba',
  mapsQuery: 'Botavara Terraza Club Náutico, Embalse de la Breña II, Almodóvar del Río',
  rating: { value: 4.6, ranking: 4, of: 18 },
}

export const hours = [
  { days: { es: 'Lunes a viernes', en: 'Monday to Friday' }, time: '11:00 – 14:00 / 16:00 – 20:00' },
  { days: { es: 'Sábados y domingos', en: 'Saturday & Sunday' }, time: '10:30 – 17:00' },
]

export const menuPrices = {
  'para-compartir': [
    { key: 'iberic-cheese', price: 18 },
    { key: 'berenjenas', price: 9 },
    { key: 'salmorejo', price: 8 },
    { key: 'croquetas', price: 10 },
  ],
  brasa: [
    { key: 'secreto', price: 17 },
    { key: 'costilla', price: 16 },
    { key: 'pollo', price: 14 },
    { key: 'chuleton', price: 32 },
  ],
  mar: [
    { key: 'espetos', price: 12 },
    { key: 'arroz', price: 16 },
    { key: 'pulpo', price: 19 },
  ],
  cocteles: [
    { key: 'sunset', price: 9 },
    { key: 'gintonic', price: 10 },
    { key: 'tinto-verano', price: 6 },
    { key: 'vermut', price: 7 },
  ],
}
