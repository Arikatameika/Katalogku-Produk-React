import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { fetchProducts } from '../services/productService'
import { convertUsdToIdr, translateCategory } from '../utils/formatters'

const ProductContext = createContext(null)

/**
 * Penyedia Global State untuk menyimpan daftar produk utama dan produk lokal
 * agar dapat diakses di seluruh halaman aplikasi.
 */
export function ProductProvider({ children }) {
  const [apiProducts, setApiProducts] = useState([])
  const [localProducts, setLocalProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadApiProducts() {
      try {
        setLoading(true)
        setError('')
        const items = await fetchProducts(30, controller.signal)
        const normalizedApiItems = items.map((item) => ({
          ...item,
          category: translateCategory(item.category),
          price: convertUsdToIdr(item.price),
          source: 'api',
          isLocal: false,
        }))
        setApiProducts(normalizedApiItems)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Gagal memuat daftar produk.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadApiProducts()

    return () => controller.abort()
  }, [])

  const addLocalProduct = (newProduct) => {
    const productEntry = {
      ...newProduct,
      id: `local-${Date.now()}`,
      category: translateCategory(newProduct.category),
      price: Math.round(Number(newProduct.price)),
      source: 'local',
      isLocal: true,
      rating: newProduct.rating ?? 5,
    }
    setLocalProducts((prev) => [productEntry, ...prev])
    return productEntry
  }

  const allProducts = useMemo(
    () => [...localProducts, ...apiProducts],
    [localProducts, apiProducts],
  )

  const categories = useMemo(() => {
    const unique = new Set(
      allProducts
        .map((item) => item.category)
        .filter(Boolean),
    )
    return Array.from(unique).sort((a, b) => a.localeCompare(b, 'id'))
  }, [allProducts])

  const getProductFromState = (id) =>
    allProducts.find((item) => String(item.id) === String(id)) ?? null

  return (
    <ProductContext.Provider
      value={{
        apiProducts,
        localProducts,
        allProducts,
        categories,
        loading,
        error,
        addLocalProduct,
        getProductFromState,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProductContext() {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProductContext harus digunakan di dalam ProductProvider')
  }
  return context
}
