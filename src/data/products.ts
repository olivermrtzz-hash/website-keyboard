export type Product = {
  id: string;
  name: string;
  category: 'keyboard' | 'switch' | 'keycap' | 'accessory';
  profile: 'thocky' | 'creamy' | 'clacky' | 'silent';
  price: number;
  stock: 'ready' | 'preorder' | 'low' | 'out';
  stockLabel: string;
  shortSpec: string;
  spec: {
    layout: string;
    switch: string;
    mounting: string;
    plate: string;
    keycap: string;
  };
  description: string;
  image: string;
};



export const PRODUCTS: Product[] = [
  {
    id: 'kala65',
    name: 'Kala65 Terracotta',
    category: 'keyboard',
    profile: 'thocky',
    price: 4850000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 2 Unit',
    shortSpec: '65% CNC Aluminium · Anodized Terracotta',
    spec: {
      layout: '65%',
      switch: 'Gateron Oil King (Lubed)',
      mounting: 'Poron Gasket',
      plate: 'FR4 + PE Sheet',
      keycap: 'PBT Dye-Sub Cream',
    },
    description: 'Karakter suara rendah dan bulat tanpa ping logam. Cocok untuk sesi mengetik panjang dengan respons linear yang halus.',
    image: '/images/hero.jpg',
  },
  {
    id: 'sora75',
    name: 'Sora75 Brass Edition',
    category: 'keyboard',
    profile: 'creamy',
    price: 5450000,
    stock: 'preorder',
    stockLabel: 'Pre-Order · Batch 3',
    shortSpec: '75% Exploded · Brushed Silver & Sage',
    spec: {
      layout: '75%',
      switch: 'Vertex V1 (Lubed)',
      mounting: 'Leaf Spring',
      plate: 'POM Flex-Cut',
      keycap: 'GMK Botanical',
    },
    description: 'Nada tengah yang empuk seperti kelereng jatuh dengan fleksibilitas leaf-spring yang nyaman di jari.',
    image: '/images/kb_github1.jpg',
  },
  {
    id: 'tofu65',
    name: 'Tofu65 2.0 Anodized',
    category: 'keyboard',
    profile: 'clacky',
    price: 3950000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 1 Unit',
    shortSpec: '65% Foam-less · Charcoal & Beige',
    spec: {
      layout: '65%',
      switch: 'Cherry MX Black',
      mounting: 'Top Mount',
      plate: 'Aluminium Full',
      keycap: 'CRP Beige PBT',
    },
    description: 'Suara tajam, jernih, dan bertenaga tanpa busa peredam. Klasik untuk penggemar feedback akustik murni.',
    image: '/images/kb_github2.jpg',
  },
  {
    id: 'mono60',
    name: 'Mono60 Polycarbonate',
    category: 'keyboard',
    profile: 'silent',
    price: 3400000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 3 Unit',
    shortSpec: '60% HHKB Layout · Frosted PC',
    spec: {
      layout: '60%',
      switch: 'Lichicx Raw Silent',
      mounting: 'Silicone O-Ring',
      plate: 'Polycarbonate',
      keycap: 'PBT Alabaster',
    },
    description: 'Redam maksimal untuk ruang kerja bersama maupun rekaman, tetap mempertahankan rasa tekan yang presisi.',
    image: '/images/kb_github3.jpg',
  },
  {
    id: 'oilking',
    name: 'Gateron Oil King (10 pcs)',
    category: 'switch',
    profile: 'thocky',
    price: 185000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'Linear · Pre-lubed · 5-pin',
    spec: {
      layout: '-',
      switch: 'Gateron Oil King (Linear)',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Switch linear legendaris dengan suara thocky yang deep dan feel yang smooth langsung dari kotak.',
    image: '/images/switch1.jpg',
  },
  {
    id: 'vertexv1',
    name: 'Vertex V1 (10 pcs)',
    category: 'switch',
    profile: 'creamy',
    price: 220000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'Linear · Pre-lubed · 5-pin',
    spec: {
      layout: '-',
      switch: 'Vertex V1 (Linear)',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Switch linear creamy dengan hasil cetak yang presisi, cocok untuk build creamy marble.',
    image: '/images/switch2.jpg',
  },
  {
    id: 'cherryblack',
    name: 'Cherry MX Black (10 pcs)',
    category: 'switch',
    profile: 'clacky',
    price: 250000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'Linear · 5-pin',
    spec: {
      layout: '-',
      switch: 'Cherry MX Black (Linear)',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Switch linear klasik dengan suara clacky yang tajam dan resistensi tekan yang konsisten.',
    image: '/images/switch_cherry_black.jpg',
  },
  {
    id: 'lichicxsilent',
    name: 'Lichicx Raw Silent (10 pcs)',
    category: 'switch',
    profile: 'silent',
    price: 310000,
    stock: 'low',
    stockLabel: 'Stok Terbatas',
    shortSpec: 'Silent Linear · 5-pin',
    spec: {
      layout: '-',
      switch: 'Lichicx Raw Silent',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Switch silent linear untuk reduksi suara maksimal tanpa mengurangi rasa tekan yang presisi.',
    image: '/images/switch_lichicx.jpg',
  },
  {
    id: 'pbtcream',
    name: 'PBT Dye-Sub Cream Keycap Set',
    category: 'keycap',
    profile: 'thocky',
    price: 650000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'PBT · Dye-Sub · Cherry Profile',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'PBT Dye-Sub Cream',
    },
    description: 'Keycap PBT warna cream dengan profil Cherry, tekstur kasar yang tahan lama dan tidak mudah melumer.',
    image: '/images/keycap_pbt_cream.jpg',
  },
  {
    id: 'gmkbotanical',
    name: 'GMK Botanical Keycap Set',
    category: 'keycap',
    profile: 'creamy',
    price: 1250000,
    stock: 'preorder',
    stockLabel: 'Pre-Order · Batch 2',
    shortSpec: 'ABS · Double-shot · Cherry Profile',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'GMK Botanical',
    },
    description: 'Keycap set ABS double-shot dengan warna hijau botani dan profil Cherry untuk rasa ketik yang premium.',
    image: '/images/keycap_gmk.jpg',
  },
  {
    id: 'crpbeige',
    name: 'CRP Beige PBT Keycap Set',
    category: 'keycap',
    profile: 'clacky',
    price: 580000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'PBT · Dye-Sub · Cherry Profile',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'CRP Beige PBT',
    },
    description: 'Keycap PBT warna beige dengan profil Cherry, cocok untuk build clacky dengan suara yang tajam.',
    image: '/images/keycap_crp.jpg',
  },
  {
    id: 'pbtalabaster',
    name: 'PBT Alabaster Keycap Set',
    category: 'keycap',
    profile: 'silent',
    price: 620000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'PBT · Dye-Sub · Cherry Profile',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'PBT Alabaster',
    },
    description: 'Keycap PBT warna putih kekuningan dengan profil Cherry, cocok untuk build silent yang minimalis.',
    image: '/images/keycap_alabaster.jpg',
  },
  {
    id: 'stablub',
    name: 'Stabilizer Lub Kit',
    category: 'accessory',
    profile: 'silent',
    price: 150000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'Universal · 205g0 Lubricant',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Kit pelumasan stabilizer untuk menghilangkan suara rattle pada spacebar dan enter.',
    image: '/images/accessory_stab.jpg',
  },
  {
    id: 'switchpuller',
    name: 'Switch & Keycap Puller Set',
    category: 'accessory',
    profile: 'clacky',
    price: 95000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'Dual-end · Metal & Plastic',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description: 'Set pengambil switch dan keycap dengan ujung logam dan plastik untuk pemasaman yang aman.',
    image: '/images/accessory_puller.jpg',
  },
];

export const CATEGORIES = [
  { key: 'all', label: 'Semua (12)' },
  { key: 'keyboard', label: 'Keyboard Kits' },
  { key: 'switch', label: 'Switches' },
  { key: 'keycap', label: 'Keycaps' },
  { key: 'accessory', label: 'Accessories' },
];

export const PROFILES = [
  { key: 'all', label: 'Semua Profil' },
  { key: 'thocky', label: 'Thocky' },
  { key: 'creamy', label: 'Creamy' },
  { key: 'clacky', label: 'Clacky' },
  { key: 'silent', label: 'Silent' },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
