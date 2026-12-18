export interface MerchandiseItem {
  id: string;
  name: string;
  category: "APPAREL" | "PARTS" | "ACCESSORIES";
  categoryLabel: string;
  price: number;
  formattedPrice: string;
  description: string;
  sku: string;
  cargoTrackingId: string;
  sizes?: string[];
  specs: string[];
  stockStatus: "IN_STOCK" | "LOW_STOCK" | "PRE_ORDER";
  stockText: string;
  imageSvg: string;
  stampText: string;
}

export const MERCHANDISE_ITEMS: MerchandiseItem[] = [
  {
    id: "merch-1",
    name: "OFFICIAL T-SHIRT // KHATULISTIWA SKULL 2026",
    category: "APPAREL",
    categoryLabel: "STREETWEAR",
    price: 165000,
    formattedPrice: "RP 165.000",
    description: "Kaos festival resmi edisi terbatas. Sablon plastisol tebal bertekstur zine punk di atas cotton combed 24s heavy-duty.",
    sku: "PNT-APP-001",
    cargoTrackingId: "CRG-PNT-88219-A",
    sizes: ["S", "M", "L", "XL", "XXL"],
    specs: ["100% Heavy Cotton 24s", "Plastisol Ink High-Density", "Boxy Fit Streetwear", "Pre-shrunk Fabric"],
    stockStatus: "IN_STOCK",
    stockText: "READY STOCK (PENGIRIMAN DARI PONTIANAK)",
    imageSvg: "/rider-photos/rider-4.svg",
    stampText: "OFFICIAL MERCH // APPROVED",
  },
  {
    id: "merch-2",
    name: "CYCLING CAP // KHATULISTIWA TRACK CHAIN",
    category: "APPAREL",
    categoryLabel: "HEADWEAR",
    price: 95000,
    formattedPrice: "RP 95.000",
    description: "Topi sepeda klasik dengan visor flip-up. Bagian bawah visor bertuliskan KHATULISTIWA warna kuning stabilo menyala di malam hari.",
    sku: "PNT-APP-002",
    cargoTrackingId: "CRG-PNT-44120-B",
    sizes: ["ALL SIZE (ELASTIC BACK)"],
    specs: ["Quick-dry Polyester Blend", "Anti-sweat Antibacterial Band", "Flipped Brim Typography", "Fits Under Helmet"],
    stockStatus: "IN_STOCK",
    stockText: "TERBATAS // 40 PCS",
    imageSvg: "/logo-alleycat.svg",
    stampText: "TRACK TESTED // 100% PROVEN",
  },
  {
    id: "merch-3",
    name: "HEAVY DUTY FOOT STRAPS // STREET TOUGH",
    category: "PARTS",
    categoryLabel: "BIKE HARDWARE",
    price: 135000,
    formattedPrice: "RP 135.000",
    description: "Strap pedal fixed-gear ekstra lebar berbahan seatbelt military-grade dan velcro ganda tahan cabut untuk skid ekstrem di aspal basah.",
    sku: "PNT-PRT-003",
    cargoTrackingId: "CRG-PNT-77112-C",
    sizes: ["UNIVERSAL PLATFORM PEDAL"],
    specs: ["Military Nylon Webbing 45mm", "Double Industrial Velcro", "Reinforced Box-X Stitching", "Anti-slip Inner Surface"],
    stockStatus: "LOW_STOCK",
    stockText: "SISA 8 PASANG SAJA!",
    imageSvg: "/rider-photos/rider-1.svg",
    stampText: "BRAKELESS SAFETY CERTIFIED",
  },
  {
    id: "merch-4",
    name: "TRACK COG 1/8\" CR-MO STEEL (15T / 16T / 17T)",
    category: "PARTS",
    categoryLabel: "DRIVETRAIN",
    price: 145000,
    formattedPrice: "RP 145.000",
    description: "Gear belakang track bike tahan banting. Dibuat dari baja Chrome-Molybdenum heat-treated, ulir presisi CNC ISO 1.375 x 24 TPI.",
    sku: "PNT-PRT-004",
    cargoTrackingId: "CRG-PNT-99301-D",
    sizes: ["15T (HEAVY SPRINT)", "16T (BALANCED ALL-ROUND)", "17T (SKID PATCH FRIENDLY)"],
    specs: ["Cr-Mo Steel Hardened HRC 58", "CNC Machined Teeth", "ISO Standard 1.375\" x 24 TPI", "Black Oxide Anti-rust Finish"],
    stockStatus: "IN_STOCK",
    stockText: "IN STOCK (PILIH JUMLAH GIGI)",
    imageSvg: "/rider-photos/rider-3.svg",
    stampText: "PRECISION CNC // PNT STREET",
  },
  {
    id: "merch-5",
    name: "STICKER PACK ZINE // 12 VINYL WATERPROOF",
    category: "ACCESSORIES",
    categoryLabel: "COLLECTIBLE",
    price: 45000,
    formattedPrice: "RP 45.000",
    description: "Paket 12 stiker vinyl die-cut anti air & anti gores. Grafis zine punk, spoke card mini, logo tengkorak, dan slogan No Brakes No Masters.",
    sku: "PNT-ACC-005",
    cargoTrackingId: "CRG-PNT-11002-E",
    sizes: ["12 PCS ASSORTED SIZES (5CM - 12CM)"],
    specs: ["Vinyl Graftac Premium", "Laminasi Doff Tebal", "Waterproof & UV Resistant", "Outdoor Grade for Bikes & Helmets"],
    stockStatus: "IN_STOCK",
    stockText: "READY BANYAK (POPULAR ITEM)",
    imageSvg: "/star-jagged.svg",
    stampText: "ZINE PUNK ARCHIVE // 2026",
  },
  {
    id: "merch-6",
    name: "CNC TRACK CHAINRING 49T // 144 BCD BLACK",
    category: "PARTS",
    categoryLabel: "DRIVETRAIN",
    price: 320000,
    formattedPrice: "RP 320.000",
    description: "Chainring track 49T tebal 4mm berbahan Aluminium Alloy 7075-T6. Mengurangi gesekan rantai dan memaksimalkan transfer tenaga saat sprint.",
    sku: "PNT-PRT-006",
    cargoTrackingId: "CRG-PNT-66440-F",
    sizes: ["49 TEETH // 144 BCD // 1/8\" CHAIN"],
    specs: ["AL 7075-T6 Aerospace Alloy", "Full CNC Precision Machining", "Hard Anodized Matte Black", "Weight: 112 grams"],
    stockStatus: "PRE_ORDER",
    stockText: "BATCH 2 PRE-ORDER (KIRIM H-3 BALAPAN)",
    imageSvg: "/rider-photos/rider-2.svg",
    stampText: "AEROSPACE 7075 // MAX POWER",
  },
];

// Generate structured WhatsApp direct order URL
export function generateWhatsAppOrderUrl(
  item: MerchandiseItem,
  selectedSize: string,
  panitiaPhone: string = "6281234567890"
): string {
  const message = `Halo Panitia Khatulistiwa Alleycat Pontianak 2026,

Saya ingin memesan merchandise resmi berikut:
📦 Produk: ${item.name}
🏷 Kategori: ${item.categoryLabel}
📐 Pilihan Ukuran / Varian: ${selectedSize}
💵 Harga: ${item.formattedPrice}
🔖 SKU / Manifest: ${item.sku} (${item.cargoTrackingId})

Mohon info ketersediaan stok & nomor rekening pembayaran untuk pengiriman. Terima kasih!`;

  return `https://wa.me/${panitiaPhone}?text=${encodeURIComponent(message)}`;
}
