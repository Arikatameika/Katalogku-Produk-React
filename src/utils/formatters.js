const CATEGORY_LABELS = {
  beauty: 'Kecantikan',
  fragrances: 'Parfum',
  furniture: 'Furnitur',
  groceries: 'Kebutuhan Harian',
  'home-decoration': 'Dekorasi Rumah',
  'kitchen-accessories': 'Perlengkapan Dapur',
  laptops: 'Laptop',
  'mens-shirts': 'Kemeja Pria',
  'mens-shoes': 'Sepatu Pria',
  'mens-watches': 'Jam Tangan Pria',
  'mobile-accessories': 'Aksesori Ponsel',
  electronics: 'Elektronik',
  fashion: 'Fesyen',
}

export const LOCAL_CATEGORY_OPTIONS = [
  'Kecantikan',
  'Elektronik',
  'Parfum',
  'Furnitur',
  'Kebutuhan Harian',
]

const USD_TO_IDR_RATE = 16000

/**
 * Mengubah slug kategori API menjadi label Bahasa Indonesia yang natural.
 */
export function translateCategory(rawCategory = '') {
  if (!rawCategory) return 'Lainnya'

  const normalized = String(rawCategory).trim().toLowerCase()
  if (CATEGORY_LABELS[normalized]) {
    return CATEGORY_LABELS[normalized]
  }

  return normalized
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

/**
 * Mengonversi harga USD dari API ke satuan Rupiah.
 */
export function convertUsdToIdr(usdPrice) {
  return Math.round(Number(usdPrice) * USD_TO_IDR_RATE)
}

/**
 * Memformat angka Rupiah menggunakan Intl.NumberFormat('id-ID').
 */
export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0)
}
