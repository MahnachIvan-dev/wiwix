export type Category = "2d" | "3d";

export interface Work {
  id: string;
  title: string;
  client: string;
  category: Category;
  year: string;
  img: string;
  desc: string;
  tags: string[];
  span: string;
  ratio: string;
}

export const CATEGORY_LABELS: Record<Category, string> = {
  "2d": "2D",
  "3d": "3D",
};

export const WORKS: Work[] = [
  {
    id: "pulse",
    title: "PULSE",
    client: "Оформление Telegram-канала",
    category: "2d",
    year: "2025",
    img: "/works/tg-pulse.jpg",
    desc: "Аватарки для бота поддержки и оформление канала: шаблоны постов, карточки с инфографикой и единая сетка.",
    tags: ["Аватарки", "Шаблоны", "Telegram"],
    span: "md:col-span-4",
    ratio: "aspect-[16/10]",
  },
  {
    id: "noise",
    title: "NOISE FEST",
    client: "Афиша фестиваля",
    category: "2d",
    year: "2025",
    img: "/works/poster-noise.jpg",
    desc: "Плакатная графика: плотная типографика, рваная бумага и жёсткий контраст. Работает и в печати, и в сторис.",
    tags: ["Постер", "Типографика", "Печать"],
    span: "md:col-span-2",
    ratio: "aspect-[3/4]",
  },
  {
    id: "toys",
    title: "CHROME TOYS",
    client: "3D-объекты · Blender",
    category: "3d",
    year: "2025",
    img: "/works/3d-fintech.jpg",
    desc: "Глянцевые 3D-объекты для приложения: моделинг, материалы и финальные рендеры.",
    tags: ["Моделинг", "Рендер", "Объекты"],
    span: "md:col-span-3",
    ratio: "aspect-[4/3]",
  },
  {
    id: "nord",
    title: "NORD",
    client: "Логотип и айдентика",
    category: "2d",
    year: "2024",
    img: "/works/brand-nord.jpg",
    desc: "Знак, палитра и носители: логотип, который одинаково хорош на визитке и на аватарке в Telegram.",
    tags: ["Логотип", "Носители", "Гайдлайн"],
    span: "md:col-span-3",
    ratio: "aspect-[4/3]",
  },
  {
    id: "gromko",
    title: "GROMKO",
    client: "Обложки подкаста",
    category: "2d",
    year: "2024",
    img: "/works/podcast-gromko.jpg",
    desc: "Дуотон-портреты гостей и брутальная типографика. Шаблон обложки, который собирается под каждый выпуск.",
    tags: ["Обложки", "Дуотон", "Шаблон"],
    span: "md:col-span-4",
    ratio: "aspect-[16/9]",
  },
  {
    id: "rawform",
    title: "RAW FORM",
    client: "3D-арт · обложка альбома",
    category: "3d",
    year: "2024",
    img: "/works/cover-rawform.jpg",
    desc: "Жидкий хром и плёночное зерно: 3D-арт для обложки электронного альбома.",
    tags: ["3D-арт", "Хром", "Обложка"],
    span: "md:col-span-2",
    ratio: "aspect-[3/4]",
  },
  {
    id: "volt",
    title: "VOLT",
    client: "Мерч и принты",
    category: "2d",
    year: "2023",
    img: "/works/merch-volt.jpg",
    desc: "Кислотная графика для дропа: принты, стикеры и упаковка лимитированной серии.",
    tags: ["Принты", "Стикеры", "Мерч"],
    span: "md:col-span-3",
    ratio: "aspect-[4/3]",
  },
  {
    id: "drip",
    title: "DRIP",
    client: "SMM-пак для кофейни",
    category: "2d",
    year: "2024",
    img: "/works/smm-coffee.jpg",
    desc: "Сетка постов и сторис с единым арт-дирекшном на месяцы вперёд.",
    tags: ["Сетка постов", "Сторис", "Арт-дирекшн"],
    span: "md:col-span-3",
    ratio: "aspect-[4/3]",
  },
];
