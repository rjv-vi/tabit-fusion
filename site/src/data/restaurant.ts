/**
 * Контент сайта Tabit Fusion. Все строки и данные собраны здесь,
 * чтобы клиент мог легко править без захода в JSX.
 */

export const RESTAURANT = {
  name: 'Tabit Fusion',
  tagline: 'Family Style Restaurant',
  description: 'Халяльное заведение с атмосферой. Для тех, кто ценит вкус и уют.',
  city: 'Бишкек',
  country: 'Кыргызстан',

  features: [
    { icon: 'sofa', label: 'Кабинки' },
    { icon: 'baby', label: 'Детская зона' },
    { icon: 'music', label: 'Живая музыка' },
    { icon: 'halal', label: 'Халяль' },
  ],

  phone: '+996 552 00 00 00',
  phoneRaw: '+996552000000',
  whatsapp: 'https://wa.me/996552000000?text=Здравствуйте! Хочу забронировать столик в Tabit Fusion.',
  instagram: 'https://instagram.com/tabit.fusion',
  threads: 'https://threads.net/@tabit.fusion',
  taplink: 'https://taplink.cc/tabitfusion',
} as const;

export interface Branch {
  id: string;
  title: string;
  address: string;
  district: string;
  hours: string;
  phone: string;
  phoneRaw: string;
  // Координаты примерные, для демо-карты
  coords: { lat: number; lng: number };
}

export const BRANCHES: Branch[] = [
  {
    id: 'gogolya',
    title: 'Гоголя',
    address: 'ул. Гоголя, 113/1',
    district: 'центр Бишкека',
    hours: '11:00 — 00:00',
    phone: '+996 552 00 00 01',
    phoneRaw: '+996552000001',
    coords: { lat: 42.8746, lng: 74.5698 },
  },
  {
    id: 'mkr5',
    title: '5 мкр',
    address: '5 микрорайон, 14/1',
    district: 'Свердловский район',
    hours: '11:00 — 00:00',
    phone: '+996 552 00 00 02',
    phoneRaw: '+996552000002',
    coords: { lat: 42.8508, lng: 74.6101 },
  },
];

export type MenuCategory = 'all' | 'fusion' | 'mains' | 'soups' | 'kids' | 'bar' | 'lunch';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number; // KGS
  category: Exclude<MenuCategory, 'all'>;
  // Слово-маркер для подзаголовка карточки
  tag?: string;
  /** Признак "хит" / "новинка" */
  badge?: 'hit' | 'new' | 'spicy' | 'chef';
}

export const MENU: Dish[] = [
  // Fusion (signature)
  {
    id: 'd1',
    name: 'Утка по-пекински с лавашом',
    description: 'Слайсы утиной грудки, медово-сливовый соус, свежий лаваш, маринованный огурец.',
    price: 890,
    category: 'fusion',
    tag: 'fusion · восток',
    badge: 'chef',
  },
  {
    id: 'd2',
    name: 'Том Ям с креветками',
    description: 'Тайский кокосовый суп с лимонной травой, галангалом и тигровыми креветками.',
    price: 620,
    category: 'fusion',
    tag: 'fusion · юго-восток',
    badge: 'spicy',
  },
  {
    id: 'd3',
    name: 'Удон с курицей терияки',
    description: 'Пшеничная лапша, грильованная курица в соусе терияки, овощи вок, кунжут.',
    price: 540,
    category: 'fusion',
    tag: 'fusion · япония',
  },
  {
    id: 'd4',
    name: 'Стейк рибай с трюфельным пюре',
    description: 'Мраморный рибай 280г medium-rare, трюфельное пюре, демигляс.',
    price: 1490,
    category: 'mains',
    tag: 'мясо · 280 г',
    badge: 'hit',
  },
  {
    id: 'd5',
    name: 'Куриный шашлык с гранатом',
    description: 'Нежное куриное филе на углях, гранатовая глазурь, лепёшка, зелень.',
    price: 480,
    category: 'mains',
    tag: 'мангал',
  },
  {
    id: 'd6',
    name: 'Плов из баранины',
    description: 'Узгенский рис, баранина, морковь, зира, чеснок. Классика дровяного казана.',
    price: 420,
    category: 'mains',
    tag: 'местное',
  },
  {
    id: 'd7',
    name: 'Лагман уйгурский',
    description: 'Тянутая лапша ручной работы, мясо, болгарский перец, томат, домашние специи.',
    price: 380,
    category: 'soups',
    tag: 'суп · согревающее',
  },
  {
    id: 'd8',
    name: 'Шурпа из ягнёнка',
    description: 'Прозрачный наваристый бульон, нежное мясо, овощи, зелень.',
    price: 360,
    category: 'soups',
    tag: 'суп · восток',
  },

  // Детское
  {
    id: 'k1',
    name: 'Куриные наггетсы',
    description: 'Домашние, в хрустящей панировке. Картофель фри, кетчуп, веточка зелени.',
    price: 280,
    category: 'kids',
    tag: 'детское меню',
  },
  {
    id: 'k2',
    name: 'Паста с курицей',
    description: 'Спагетти, нежная курочка, лёгкий сливочный соус.',
    price: 260,
    category: 'kids',
    tag: 'детское меню',
  },
  {
    id: 'k3',
    name: 'Мини-пицца "Маргарита"',
    description: 'Томатный соус, моцарелла, листья базилика. 22 см.',
    price: 320,
    category: 'kids',
    tag: 'детское меню',
  },

  // Бар
  {
    id: 'b1',
    name: 'Молочный коктейль "Cookie"',
    description: 'Сливочное мороженое, печенье, какао, взбитые сливки.',
    price: 240,
    category: 'bar',
    tag: 'коктейль · 350 мл',
  },
  {
    id: 'b2',
    name: 'Лимонад "Мохито без алкоголя"',
    description: 'Лайм, мята, сахарный сироп, газированная вода со льдом.',
    price: 220,
    category: 'bar',
    tag: 'лимонад · 500 мл',
  },
  {
    id: 'b3',
    name: 'Свежий апельсиновый сок',
    description: 'Только что отжатый, без сахара. 300 мл.',
    price: 280,
    category: 'bar',
    tag: 'фреш',
  },

  // Бизнес-ланч
  {
    id: 'l1',
    name: 'Ланч №1 — Лагман',
    description: 'Салат + лагман уйгурский + лепёшка + чай.',
    price: 350,
    category: 'lunch',
    tag: 'бизнес-ланч · 13:00-15:00',
  },
  {
    id: 'l2',
    name: 'Ланч №2 — Плов',
    description: 'Салат "Ачичук" + плов + горячий чай.',
    price: 380,
    category: 'lunch',
    tag: 'бизнес-ланч · 13:00-15:00',
    badge: 'hit',
  },
  {
    id: 'l3',
    name: 'Ланч №3 — Стейк',
    description: 'Суп дня + куриный стейк с овощами + морс.',
    price: 420,
    category: 'lunch',
    tag: 'бизнес-ланч · 13:00-15:00',
  },
];

export const CATEGORIES: { id: MenuCategory; label: string; description?: string }[] = [
  { id: 'all', label: 'Всё меню' },
  { id: 'fusion', label: 'Fusion', description: 'Подписные блюда шефа' },
  { id: 'mains', label: 'Горячее', description: 'Мясо, мангал, сытное' },
  { id: 'soups', label: 'Супы' },
  { id: 'kids', label: 'Детское' },
  { id: 'bar', label: 'Бар' },
  { id: 'lunch', label: 'Бизнес-ланч' },
];

export interface Review {
  author: string;
  source: 'Instagram' | '2GIS' | 'Google';
  rating: number; // 1..5
  text: string;
  date: string;
}

export const REVIEWS: Review[] = [
  {
    author: 'Айгуль К.',
    source: 'Instagram',
    rating: 5,
    text: 'Невероятно уютная атмосфера, как дома, но лучше. Кабинки идеально для семейного ужина. Утка по-пекински — это шедевр.',
    date: '2 недели назад',
  },
  {
    author: 'Эльдар М.',
    source: '2GIS',
    rating: 5,
    text: 'Лучший лагман в Бишкеке. Детям в их зоне очень нравится — родители могут спокойно поесть.',
    date: 'месяц назад',
  },
  {
    author: 'Алина T.',
    source: 'Google',
    rating: 5,
    text: 'Приходили компанией на 8 человек, нам выделили большую кабинку. Живая музыка, вкусно, обслуживание на высоте.',
    date: '3 недели назад',
  },
  {
    author: 'Бакыт Дж.',
    source: 'Instagram',
    rating: 5,
    text: 'Tabit стал нашим любимым местом. Особенно бизнес-ланч — быстро, вкусно, недорого. Спасибо!',
    date: 'неделю назад',
  },
  {
    author: 'Гульнара О.',
    source: '2GIS',
    rating: 5,
    text: 'Халяльное место, в которое я возвращаюсь. Плов как у бабушки, том ям — как в Бангкоке. Браво шефу.',
    date: '5 дней назад',
  },
];

export interface GalleryImage {
  src: string;
  alt: string;
  category: 'interior' | 'food' | 'guests';
  /** соотношение сторон для masonry */
  ratio: number;
}

/**
 * Фото из Unsplash (CDN с прямыми ссылками). Качественные стоковые фото
 * fusion-кухни, тёплых интерьеров кафе и гостей. На реальном сайте
 * заменятся на профессиональные фото от Tabit Fusion.
 */
export const GALLERY: GalleryImage[] = [
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80&auto=format&fit=crop', alt: 'Уютный интерьер ресторана', category: 'interior', ratio: 0.75 },
  { src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80&auto=format&fit=crop', alt: 'Барная стойка', category: 'interior', ratio: 1.5 },
  { src: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80&auto=format&fit=crop', alt: 'Фирменное блюдо fusion', category: 'food', ratio: 1 },
  { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80&auto=format&fit=crop', alt: 'Пицца на дровах', category: 'food', ratio: 1 },
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop', alt: 'Кабинки в зале', category: 'interior', ratio: 1.5 },
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200&q=80&auto=format&fit=crop', alt: 'Стейк на угли', category: 'food', ratio: 0.75 },
  { src: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=1200&q=80&auto=format&fit=crop', alt: 'Лапша по-азиатски', category: 'food', ratio: 1 },
  { src: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?w=1200&q=80&auto=format&fit=crop', alt: 'Семейный ужин', category: 'guests', ratio: 1.5 },
  { src: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=1200&q=80&auto=format&fit=crop', alt: 'Кофе и десерт', category: 'food', ratio: 0.75 },
];
