export const MENU = [
  { id: 'espresso', name: 'Эспрессо', category: 'Кофе',
    price: 6.00, description: 'Плотный, шоколадный, с карамельным финишем.',
    image: 'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&q=80' },
  { id: 'flat-white', name: 'Флэт уайт', category: 'Кофе',
    price: 8.50, description: 'Двойной эспрессо и микропенка. Молоко на выбор.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80' },
  { id: 'filter-ethiopia', name: 'Фильтр Эфиопия Иргачефф', category: 'Кофе',
    price: 9.00, description: 'Цветочный, с бергамотом и мёдом. Наш бестселлер.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80',
    badge: 'Хит' },
  { id: 'cappuccino', name: 'Капучино', category: 'Кофе',
    price: 8.00, description: 'Классика с плотной пенкой и латте-артом.',
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80' },
  { id: 'matcha', name: 'Матча-латте', category: 'Не кофе',
    price: 9.50, description: 'Японская матча с овсяным молоком и мёдом.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&q=80' },
  { id: 'cocoa', name: 'Какао на кокосовом', category: 'Не кофе',
    price: 8.00, description: 'Бельгийский шоколад, кокосовое молоко, щепотка корицы.',
    image: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=800&q=80' },
  { id: 'cheesecake', name: 'Чизкейк без сахара', category: 'Десерт',
    price: 11.00, description: 'Сладость из фиников. На кокосовой основе, с ягодами.',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=800&q=80' },
  { id: 'croissant', name: 'Круассан с миндалём', category: 'Десерт',
    price: 8.50, description: 'Хрустящий, с миндальным кремом и лепестками.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&q=80' },
  { id: 'brownie', name: 'Брауни без сахара', category: 'Десерт',
    price: 9.00, description: 'Плотный, шоколадный, с грецким орехом.',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80' },
  { id: 'avocado-toast', name: 'Авокадо-тост', category: 'Завтрак',
    price: 14.00, description: 'Ржаной хлеб, авокадо, яйцо пашот, зелень.',
    image: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=800&q=80' },
  { id: 'granola', name: 'Гранола с йогуртом', category: 'Завтрак',
    price: 11.50, description: 'Домашняя гранола, греческий йогурт, сезонные фрукты.',
    image: 'https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=800&q=80' },
  { id: 'seasonal-lavender', name: 'Лавандовый раф', category: 'Сезонное',
    price: 10.50, description: 'Сезонный напиток с лавандой и белым шоколадом.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80',
    badge: 'Сезон' }
];

export const COFFEE_OF_DAY = {
  name: 'Эфиопия Иргачефф',
  description: 'Цветочный, с ноткой бергамота и мёда. Заваривается как фильтр — идеально раскрывается утром.',
  price: 9.00,
  image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80'
};

export const GALLERY = [
  'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&q=80',
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80',
  'https://images.unsplash.com/photo-1524350876685-274059332603?w=600&q=80',
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
  'https://images.unsplash.com/photo-1459755486867-b55449bb39ff?w=600&q=80',
  'https://images.unsplash.com/photo-1442975631115-c4f7b05b8a2c?w=600&q=80'
];

export const REVIEWS = [
  { name: 'Анна К.', rating: 5, date: '2 дня назад',
    text: 'Лучший флэт уайт в Минске. А ещё тут реально можно работать: розетки, тихо, никто не выгоняет.',
    avatar: 'https://i.pravatar.cc/100?img=47' },
  { name: 'Сергей и Лена', rating: 5, date: 'неделю назад',
    text: 'Пришли с собакой — принесли миску воды и угощение. Такого нигде не встречали. И кофе отличный.',
    avatar: 'https://i.pravatar.cc/100?img=12' },
  { name: 'Марина Р.', rating: 5, date: '2 недели назад',
    text: 'Чизкейк без сахара — открытие. Думала, будет невкусно. Оказалось, что финики решают всё.',
    avatar: 'https://i.pravatar.cc/100?img=33' }
];

export const EVENTS = [
  { id: 'cupping', title: 'Каппинг: Эфиопия vs Кения', date: '5 июня · 19:00',
    description: 'Дегустация шести сортов. Сравниваем две страны и выбираем свою. 8 мест.',
    price: 35.00,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80' },
  { id: 'latte-art', title: 'Мастер-класс по латте-арту', date: '12 июня · 18:00',
    description: 'Учимся рисовать розу и сердечко. Молоко и эспрессо включены, домой — своя кружка.',
    price: 55.00,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80' },
  { id: 'acoustic', title: 'Акустический вечер: Никита Шостак', date: '19 июня · 20:00',
    description: 'Два сета живого звука, приглушённый свет и специальное меню коктейлей.',
    price: 0,
    image: 'https://images.unsplash.com/photo-1501612780327-45045538702b?w=800&q=80' }
];

export const ARCHIVE = [
  'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&q=80',
  'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&q=80',
  'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&q=80',
  'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&q=80'
];

export const POSTS = [
  { id: 'turka', tag: 'Рецепт', title: 'Как выбрать зёрна для турки',
    excerpt: 'Плотное тело, шоколад, орехи — что искать на пачке и почему свежесть решает.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80' },
  { id: 'cascara', tag: 'Культура', title: 'Что такое каскара и почему её стоит попробовать',
    excerpt: 'Напиток из кофейной вишни — не кофе, но и не чай. Рассказываем, как заваривать.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80' },
  { id: 'flat-white', tag: 'Рецепт', title: 'Рецепт идеального флэт-уайта дома',
    excerpt: 'Что нужно: точные весы, свежие зёрна, 18 г кофе и 130 мл молока.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80' }
];

export const TEAM = [
  { name: 'Аня', role: 'Бариста · чемпионка по латте-арту',
    fact: 'Рисует розу за 18 секунд.', avatar: 'https://i.pravatar.cc/300?img=45' },
  { name: 'Миша', role: 'Обжарщик', fact: 'Ведёт дневник обжарки с 2019 года.',
    avatar: 'https://i.pravatar.cc/300?img=14' },
  { name: 'Катя', role: 'Шеф-кондитер', fact: 'Делает десерты без сахара уже 6 лет.',
    avatar: 'https://i.pravatar.cc/300?img=32' }
];

export const PARTNERS = [
  { name: 'Irgalem', country: 'Эфиопия' },
  { name: 'Huila', country: 'Колумбия' },
  { name: 'Yirgacheffe Coop', country: 'Эфиопия' },
  { name: 'Nyeri', country: 'Кения' }
];

export const SHOP_ITEMS = [
  { id: 'beans-ethiopia', name: 'Зёрна Эфиопия Иргачефф', price: 32.00,
    description: '250 г, обжарка под фильтр. Цветочный, бергамот.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&q=80' },
  { id: 'beans-colombia', name: 'Зёрна Колумбия Уила', price: 28.00,
    description: '250 г, обжарка под эспрессо. Шоколад, карамель.',
    image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=800&q=80' },
  { id: 'mug-zerna', name: 'Керамическая кружка «Зёрна»', price: 38.00,
    description: 'Ручная работа, 300 мл, цвет — олива.',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&q=80' },
  { id: 'tote', name: 'Тоут-бэг «Кофе — это любовь»', price: 45.00,
    description: 'Плотный хлопок, принт вручную.',
    image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=800&q=80' },
  { id: 'dripper', name: 'Воронка V60', price: 26.00,
    description: 'Керамика, размер 02. Под фильтр 100 шт.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80' },
  { id: 'kit', name: 'Набор для фильтра', price: 95.00,
    description: 'Воронка, зёрна 250 г, фильтры. Идеальный старт.',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=800&q=80' }
];
