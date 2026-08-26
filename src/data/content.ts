// Contenido del sitio. Editable sin tocar los componentes.

export const site = {
  name: 'Botavara',
  fullName: 'Botavara Córdoba',
  tagline: 'Terraza · Club Náutico',
  claim: 'La mejor puesta de sol de Córdoba',
  phone: '+34 644 25 33 00',
  whatsapp: '34644253300',
  instagram: 'https://www.instagram.com/botavara_cordoba',
  address: 'Embalse de la Breña II, Parcela 13 · 14720 Almodóvar del Río, Córdoba',
  mapsQuery: 'Botavara Terraza Club Náutico, Embalse de la Breña II, Almodóvar del Río',
}

export const hours = [
  { days: 'Lunes a viernes', time: '11:00 – 14:00 / 16:00 – 20:00' },
  { days: 'Sábados y domingos', time: '10:30 – 17:00' },
]

export const navLinks = [
  { href: '#concepto', label: 'Concepto' },
  { href: '#carta', label: 'Carta' },
  { href: '#ambiente', label: 'Ambiente' },
  { href: '#info', label: 'Info' },
  { href: '#reservas', label: 'Reservas' },
]

export const menu = [
  {
    category: 'Para compartir',
    items: [
      { name: 'Tabla de ibéricos y quesos de la sierra', price: '18' },
      { name: 'Berenjenas fritas con miel de caña', price: '9' },
      { name: 'Salmorejo cordobés', price: '8' },
      { name: 'Croquetas de jamón ibérico', price: '10' },
    ],
  },
  {
    category: 'A la brasa',
    items: [
      { name: 'Secreto ibérico a la brasa', price: '17' },
      { name: 'Costilla de cerdo con salsa barbacoa casera', price: '16' },
      { name: 'Pollo de corral a la parrilla', price: '14' },
      { name: 'Chuletón para compartir (500g)', price: '32' },
    ],
  },
  {
    category: 'Del embalse y del mar',
    items: [
      { name: 'Espetos de sardina al estilo del club', price: '12' },
      { name: 'Arroz meloso de marisco', price: '16' },
      { name: 'Pulpo a la brasa con puré de patata', price: '19' },
    ],
  },
  {
    category: 'Cócteles al atardecer',
    items: [
      { name: 'Botavara Sunset (ron, maracuyá, jengibre)', price: '9' },
      { name: 'Gin Tonic premium', price: '10' },
      { name: 'Tinto de verano de la casa', price: '6' },
      { name: 'Vermut artesano con encurtidos', price: '7' },
    ],
  },
]

export const gallery = [
  {
    title: 'Atardecer en el embalse',
    description: 'El sol cae sobre el agua justo frente a la terraza.',
  },
  {
    title: 'Terraza sobre el agua',
    description: 'Mesas al aire libre con vistas despejadas al club náutico.',
  },
  {
    title: 'Brasa en directo',
    description: 'Carnes y pescados a la parrilla, a la vista de los comensales.',
  },
  {
    title: 'Cócteles y música en vivo',
    description: 'Sesiones suaves de música para alargar la sobremesa.',
  },
]

export const concept = {
  title: 'Cocina mediterránea frente al agua',
  paragraphs: [
    'Botavara nace en el Club Náutico del Embalse de la Breña II, en Almodóvar del Río, con una idea simple: producto fresco, brasa bien hecha y las mejores vistas de Córdoba.',
    'De lunes a domingo abrimos nuestra terraza para comidas, cenas y sobremesas largas, con música suave y el agua como telón de fondo.',
  ],
}
