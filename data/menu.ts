export interface MenuItem {
  id: string;
  name: string;
  nameEn: string;
  category: MenuCategory;
  price: number;
  description: string;
  spicyLevel: 0 | 1 | 2 | 3 | 4 | 5; // 0: なし, 5: 激辛
  tags: string[];
  recommend: boolean;
  imageUrl?: string;
  allergens?: string[];
}

export type MenuCategory = '麺類' | '炒め物' | '揚げ物' | 'ご飯もの' | 'スープ・小鉢' | 'デザート' | 'ドリンク';

export const menuData: MenuItem[] = [
  // 麺類
  {
    id: 'taiwan-ramen',
    name: '台湾ラーメン',
    nameEn: 'Taiwan Ramen',
    category: '麺類',
    price: 930,
    description: '矢場味仙の看板メニュー。ニンニクと唐辛子をたっぷり使った激辛ラーメン。名古屋の「台湾ラーメン」発祥の流れを継ぐ伝統の味。辛いのが苦手な方は「アメリカン（辛さ控えめ）」もあります。',
    spicyLevel: 5,
    tags: ['看板メニュー', 'ニンニク', '激辛', '名古屋めし'],
    recommend: true,
    imageUrl: '/images/menu/taiwan-ramen.jpeg',
  },
  {
    id: 'taiwan-ramen-american',
    name: '台湾ラーメン(アメリカン)',
    nameEn: 'Taiwan Ramen (American)',
    category: '麺類',
    price: 930,
    description: '台湾ラーメンの辛さを控えめにしたバージョン。辛いものが苦手な方や初めての方におすすめ。',
    spicyLevel: 2,
    tags: ['ニンニク', 'マイルド', '初心者向け'],
    recommend: true,
    imageUrl: '/images/menu/taiwan-ramen.jpeg',
  },
  {
    id: 'hormone-ramen',
    name: 'ホルモンラーメン',
    nameEn: 'Hormone Ramen',
    category: '麺類',
    price: 1050,
    description: 'その日に仕入れた新鮮なホルモンをたっぷり使ったラーメン。プリプリのホルモンと濃厚スープの相性が抜群。',
    spicyLevel: 2,
    tags: ['ホルモン', 'ニンニク', '人気'],
    recommend: true,
    imageUrl: '/images/menu/hormone-ramen.jpg',
  },
  {
    id: 'asari-ramen',
    name: 'あさりラーメン',
    nameEn: 'Asari Ramen',
    category: '麺類',
    price: 980,
    description: 'あさりの旨味がたっぷり溶け込んだあっさり系ラーメン。海鮮好きにおすすめ。',
    spicyLevel: 0,
    tags: ['あっさり', '海鮮'],
    recommend: false,
    imageUrl: '/images/menu/asari-ramen.jpg',
  },

  // 炒め物
  {
    id: 'aonasai-itame',
    name: '青菜炒め',
    nameEn: 'Stir-fried Greens',
    category: '炒め物',
    price: 900,
    description: '矢場味仙の隠れた名物。10倍火力のガスコンロで一気に炒めた青菜に、ニンニクをこれでもかと効かせた一品。台湾ラーメンより病みつきになるファンも多い。',
    spicyLevel: 0,
    tags: ['ニンニク', '野菜', '人気', 'ヘルシー'],
    recommend: true,
    imageUrl: '/images/menu/aonasai-itame.jpg',
  },
  {
    id: 'asari-itame',
    name: 'あさり炒め',
    nameEn: 'Stir-fried Clams',
    category: '炒め物',
    price: 950,
    description: 'あさりをニンニクと一緒に強火で炒めた一品。お酒のおつまみにも最適。',
    spicyLevel: 0,
    tags: ['ニンニク', '海鮮', 'おつまみ'],
    recommend: false,
    imageUrl: '/images/menu/asari-itame.jpg',
  },
  {
    id: 'kobukuro',
    name: '小袋',
    nameEn: 'Kobukuro',
    category: '炒め物',
    price: 930,
    description: 'ホルモン(小腸)を使った炒め物。プリプリの食感とニンニクの香りがたまらない。ビールとの相性抜群。',
    spicyLevel: 1,
    tags: ['ホルモン', 'ニンニク', 'おつまみ', '人気'],
    recommend: true,
    imageUrl: '/images/menu/kobukuro.jpg',
  },
  {
    id: 'mapo-tofu',
    name: '麻婆豆腐',
    nameEn: 'Mapo Tofu',
    category: '炒め物',
    price: 980,
    description: '本格的な辛さの麻婆豆腐。山椒の痺れと唐辛子の辛さが絶妙。',
    spicyLevel: 4,
    tags: ['辛い', '豆腐', '本格中華'],
    recommend: false,
    imageUrl: '/images/menu/mapo-tofu.jpg',
  },

  // 揚げ物
  {
    id: 'subuta',
    name: '酢豚',
    nameEn: 'Sweet and Sour Pork',
    category: '揚げ物',
    price: 1100,
    description: '唐揚げにした豚肉に、太ネギ、ニンニク、唐辛子などのソースをかけた矢場味仙流の酢豚。通常の酢豚とは一味違う刺激的な味わい。',
    spicyLevel: 3,
    tags: ['ニンニク', '辛い', '肉'],
    recommend: true,
    imageUrl: '/images/menu/subuta.jpg',
  },
  {
    id: 'gyoza',
    name: '餃子',
    nameEn: 'Gyoza',
    category: '揚げ物',
    price: 650,
    description: 'パリッと焼き上げた餃子。ニンニクがしっかり効いています。',
    spicyLevel: 0,
    tags: ['ニンニク', '定番'],
    recommend: false,
    imageUrl: '/images/menu/gyoza.jpg',
  },

  // ご飯もの
  {
    id: 'taiwan-don',
    name: '台湾丼',
    nameEn: 'Taiwan Don',
    category: 'ご飯もの',
    price: 880,
    description: '台湾ラーメンの具材をご飯に乗せた丼ぶり。辛いもの好きにはたまらない一品。',
    spicyLevel: 5,
    tags: ['辛い', 'ニンニク', 'がっつり'],
    recommend: true,
    imageUrl: '/images/menu/taiwan-don.jpg',
  },
  {
    id: 'garlic-fried-rice',
    name: 'ニンニクチャーハン',
    nameEn: 'Garlic Fried Rice',
    category: 'ご飯もの',
    price: 850,
    description: 'ニンニクをたっぷり使った香ばしいチャーハン。パラパラの食感と食欲をそそる香り。',
    spicyLevel: 0,
    tags: ['ニンニク', '人気'],
    recommend: true,
    imageUrl: '/images/menu/garlic-fried-rice.jpeg',
  },
  {
    id: 'white-rice',
    name: 'ライス',
    nameEn: 'Rice',
    category: 'ご飯もの',
    price: 250,
    description: '辛い料理のお供に。',
    spicyLevel: 0,
    tags: ['定番'],
    recommend: false,
    imageUrl: '/images/menu/white-rice.jpg',
  },

  // スープ・小鉢
  {
    id: 'egg-soup',
    name: '卵スープ',
    nameEn: 'Egg Soup',
    category: 'スープ・小鉢',
    price: 450,
    description: '優しい味わいの卵スープ。辛い料理の箸休めに。',
    spicyLevel: 0,
    tags: ['あっさり'],
    recommend: false,
    imageUrl: '/images/menu/egg-soup.jpg',
  },

  // デザート
  {
    id: 'annin-soft',
    name: '杏仁ソフト',
    nameEn: 'Annin Soft Ice Cream',
    category: 'デザート',
    price: 550,
    description: '食後のデザートに最適な杏仁豆腐風味のソフトクリーム。辛い料理の後の口直しに。',
    spicyLevel: 0,
    tags: ['デザート', '人気'],
    recommend: true,
    imageUrl: '/images/menu/annin-soft.jpg',
  },
  {
    id: 'annin-tofu',
    name: 'ふわふわ杏仁豆腐',
    nameEn: 'Fluffy Annin Tofu',
    category: 'デザート',
    price: 600,
    description: '東京限定のふわふわ食感の杏仁豆腐。なめらかな口当たり。',
    spicyLevel: 0,
    tags: ['デザート', '東京限定'],
    recommend: true,
    imageUrl: '/images/menu/annin-tofu.jpg',
  },

  // ドリンク
  {
    id: 'beer',
    name: '生ビール',
    nameEn: 'Draft Beer',
    category: 'ドリンク',
    price: 600,
    description: 'ニンニクと辛い料理には冷たいビールが最高！',
    spicyLevel: 0,
    tags: ['アルコール'],
    recommend: true,
    imageUrl: '/images/menu/beer.jpg',
  },
  {
    id: 'highball',
    name: 'ハイボール',
    nameEn: 'Highball',
    category: 'ドリンク',
    price: 500,
    description: 'スッキリとしたハイボール。炒め物との相性抜群。',
    spicyLevel: 0,
    tags: ['アルコール'],
    recommend: false,
    imageUrl: '/images/menu/highball.png',
  },
  {
    id: 'oolong-tea',
    name: 'ウーロン茶',
    nameEn: 'Oolong Tea',
    category: 'ドリンク',
    price: 350,
    description: '脂っこい料理をさっぱりさせるウーロン茶。',
    spicyLevel: 0,
    tags: ['ノンアルコール'],
    recommend: false,
    imageUrl: '/images/menu/oolong-tea.jpg',
  },
  {
    id: 'cola',
    name: 'コーラ',
    nameEn: 'Cola',
    category: 'ドリンク',
    price: 350,
    description: '辛い料理のお供に。',
    spicyLevel: 0,
    tags: ['ノンアルコール'],
    recommend: false,
    imageUrl: '/images/menu/cola.jpg',
  },
];

export const categories: MenuCategory[] = [
  '麺類',
  '炒め物',
  '揚げ物',
  'ご飯もの',
  'スープ・小鉢',
  'デザート',
  'ドリンク',
];

export const restaurantInfo = {
  name: '矢場味仙 TOKYO',
  nameEn: 'Yaba Misen TOKYO',
  location: '東京都渋谷区道玄坂1-17-7 いちのビル',
  openDate: '2025年10月3日',
  hours: {
    lunch: '11:00-15:00 (L.O. 14:30)',
    dinner: '17:00-23:00 (L.O. 22:30)',
  },
  description: '名古屋の「台湾ラーメン」発祥の流れを継ぐ矢場味仙が、渋谷に東京1号店をオープン！特別な10倍火力のガスコンロで調理する本格中華料理をお楽しみください。',
  features: [
    'ニンニクをたっぷり使った料理が特徴',
    '10倍火力のガスコンロで調理',
    '40種類以上の豊富なメニュー',
    '名古屋の台湾ラーメン文化を継承',
  ],
  warnings: [
    '多くの料理にニンニクが使われているため、口臭にご注意ください',
    '辛い料理が多いので、辛さが苦手な方は「アメリカン」などマイルドなメニューをお選びください',
  ],
};
