const API_BASE_URL = 'https://dummyjson.com/products'

/**
 * Mengambil daftar produk dari public API DummyJSON.
 */
export async function fetchProducts(limit = 12, signal) {
  const response = await fetch(`${API_BASE_URL}?limit=${limit}`, { signal })

  if (!response.ok) {
    throw new Error(`Gagal memuat daftar produk (HTTP ${response.status})`)
  }

  const data = await response.json()
  return data.products ?? []
}

/**
 * Mengambil detail satu produk berdasarkan ID dari public API DummyJSON.
 */
export async function fetchProductById(id, signal) {
  const response = await fetch(`${API_BASE_URL}/${id}`, { signal })

  if (!response.ok) {
    throw new Error(`Produk dengan ID ${id} tidak ditemukan (HTTP ${response.status})`)
  }

  return response.json()
}
