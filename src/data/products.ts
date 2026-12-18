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
    id: 'bridge75',
    name: 'Shortcut Studio Bridge75',
    category: 'keyboard',
    profile: 'creamy',
    price: 1350000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 3 Unit',
    shortSpec: '75% · CNC Aluminium · Gasket Mount',
    spec: {
      layout: '75%',
      switch: 'Princess Switch (Linear, Pre-lubed)',
      mounting: 'PCB Gasket + Ball-catch',
      plate: 'Polycarbonate',
      keycap: 'PBT Doubleshot Cherry Profile',
    },
    description:
      'Keyboard 75% aluminium CNC dengan struktur ball-catch untuk akses mudah tanpa alat. Dilengkapi PCB hot-swap dengan per-key flex-cut, koneksi tri-mode (kabel, Bluetooth, 2.4G), dan baterai 4000mAh. Suara creamy yang halus dengan switch Princess linear yang sudah di-lube dari pabrik.',
    image: '/images/forImg/bridge75.avif',
  },
  {
    id: 'evo75',
    name: 'Evo75 Mechanical Keyboard',
    category: 'keyboard',
    profile: 'thocky',
    price: 2700000,
    stock: 'preorder',
    stockLabel: 'Pre-Order · Batch 2',
    shortSpec: '75% · CNC 6063 Aluminium · Butterfly Leaf Spring',
    spec: {
      layout: '75%',
      switch: 'Rye Switch (Linear, Pre-lubed)',
      mounting: 'Butterfly Leaf Spring',
      plate: 'FR4',
      keycap: 'PBT Dye-Sub 1.7mm Cherry Profile',
    },
    description:
      'Keyboard 75% premium dengan casing CNC 6063 aluminium dan struktur butterfly leaf spring untuk rasa getar yang lembut. Dilengkapi PCB tri-mode hotswap, per-key RGB, baterai dual 4000mAh, dan keycap PBT dye-sub tebal 1.7mm. Suara thocky yang solid dan deep.',
    image: '/images/forImg/evo75.avif',
  },
  {
    id: 'neo75cu',
    name: 'Neo75 Cu Custom Keyboard Kit',
    category: 'keyboard',
    profile: 'thocky',
    price: 3000000,
    stock: 'preorder',
    stockLabel: 'Pre-Order · 12 Minggu',
    shortSpec: '75% · Aluminium + Copper Bottom · Dual Mount',
    spec: {
      layout: '75%',
      switch: '- (Barebone)',
      mounting: 'Gasket + Isolated Bottom Mount',
      plate: 'PP / FR4 / Aluminium / Carbon Fiber',
      keycap: '- (Barebone)',
    },
    description:
      'Kit keyboard 75% dengan bottom case tembaga atau kuningan massal yang memberikan suara solid dan clean. Sistem mounting dual (gasket + isolated bottom) dan tool-free ball-catch untuk akses mudah. Kompatibel VIA, NKRO, dan opsi PCB tri-mode atau wired hotswap.',
    image: '/images/forImg/neo75cu.avif',
  },
  {
    id: 'qk65mk3',
    name: 'Qwertykeys QK65 MK3',
    category: 'keyboard',
    profile: 'thocky',
    price: 3200000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 2 Unit',
    shortSpec: '65% · CNC Aluminium · Built-in Display',
    spec: {
      layout: '65%',
      switch: '- (Barebone)',
      mounting: 'Gasket',
      plate: 'Aluminium / FR4 / PP',
      keycap: '- (Barebone)',
    },
    description:
      'Keyboard 65% dengan layar built-in yang dapat dikustomisasi (animasi, jam, atau informasi sistem). Casing CNC aluminium dengan struktur gasket, PCB tri-mode hotswap dengan per-key RGB, dan kompatibel VIA. Tersedia opsi plate aluminium, FR4, atau PP.',
    image: '/images/forImg/qk65mk3.avif',
  },
  {
    id: 'fbb-afterrain',
    name: 'FBB After Rain Keycaps',
    category: 'keycap',
    profile: 'thocky',
    price: 800000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'PBT · Cherry Profile · Dye-Sub',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'PBT Cherry Profile Dye-Sub 1.7mm',
    },
    description:
      'Set keycap PBT profil Cherry dengan proses dye-sublimation yang menghasilkan warna cerah dan tahan lama. Tebal 1.7mm memberikan suara thocky yang nyaman. Cocok untuk build keyboard dengan karakter suara rendah dan bulat.',
    image: '/images/forImg/fbbafterrain.jpg',
  },
  {
    id: 'dragonwelltea',
    name: 'Dragon Well Tea Keycaps',
    category: 'keycap',
    profile: 'thocky',
    price: 800000,
    stock: 'ready',
    stockLabel: 'Ready Stok',
    shortSpec: 'PBT · Cherry Profile · Dye-Sub',
    spec: {
      layout: '-',
      switch: '-',
      mounting: '-',
      plate: '-',
      keycap: 'PBT Cherry Profile Dye-Sub 1.7mm',
    },
    description:
      'Set keycap PBT profil Cherry dengan inspirasi teh Longjing (Dragon Well) dari Hangzhou. Proses dye-sub untuk warna yang menesat dan tidak mudah pudar. Tebal 1.7mm dengan suara thocky yang khas PBT.',
    image: '/images/forImg/dragonwelltea.jpg',
  },
  {
    id: 'gateron-oilking',
    name: 'Gateron Oil King Linear Switches',
    category: 'switch',
    profile: 'thocky',
    price: 300000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 10 pcs',
    shortSpec: 'Linear · 55g Actuation · Pre-lubed',
    spec: {
      layout: '-',
      switch: 'Gateron Oil King (Linear, Pre-lubed)',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description:
      'Switch linear legendaris dengan housing atas Nylon PA66, housing bawah blend INK, dan stem POM. Aktuasi 55g dengan bottom-out 80g, spring 20mm yang sudah di-lube dari pabrik. Suara thocky yang deep dan feel yang sangat smooth.',
    image: '/images/forImg/gateronoilking.jpg',
  },
  {
    id: 'vertexv1',
    name: 'Vertex V1 Linear Switches',
    category: 'switch',
    profile: 'creamy',
    price: 400000,
    stock: 'ready',
    stockLabel: 'Ready Stok · 70 pcs',
    shortSpec: 'Linear · 50g Actuation · Factory Lubed',
    spec: {
      layout: '-',
      switch: 'Vertex V1 (Linear, Factory Lubed)',
      mounting: '-',
      plate: '-',
      keycap: '-',
    },
    description:
      'Switch linear creamy dengan housing atas dan bawah Nylon PA66, stem POM, dan spring 15mm stainless steel. Aktuasi 50g dengan bottom-out 62g. Factory lubed untuk rasa getar yang halus dan konsisten, cocok untuk build creamy marble.',
    image: '/images/forImg/vertexv1.avif',
  },
];

export const CATEGORIES = [
  { key: 'all', label: 'Semua (8)' },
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
