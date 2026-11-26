import { useMemo } from 'react'
import { useProductContext } from '../context/ProductContext'

const ITEMS_PER_PAGE = 6

/**
 * Custom hook untuk mengakses produk dari Global State (ProductContext)
 * sekaligus menerapkan search, filter kategori/sumber, sorting, dan pagination.
 */
export function useProducts({
  searchQuery = '',
  category = 'all',
  source = 'all',
  sortBy = 'default',
  page = 1,
} = {}) {
  const { allProducts, apiProducts, localProducts, categories, loading, error } =
    useProductContext()

  const filteredAndSortedProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()

    const filtered = allProducts.filter((product) => {
      const matchesSearch =
        !normalizedQuery ||
        product.title.toLowerCase().includes(normalizedQuery) ||
        (product.description &&
          product.description.toLowerCase().includes(normalizedQuery)) ||
        (product.brand &&
          product.brand.toLowerCase().includes(normalizedQuery)) ||
        (product.category &&
          product.category.toLowerCase().includes(normalizedQuery))

      const matchesCategory =
        category === 'all' || product.category === category

      const matchesSource =
        source === 'all' ||
        (source === 'local' && product.isLocal) ||
        (source === 'api' && !product.isLocal)

      return matchesSearch && matchesCategory && matchesSource
    })

    const sorted = [...filtered]
    switch (sortBy) {
      case 'name-asc':
        sorted.sort((a, b) => a.title.localeCompare(b.title))
        break
      case 'name-desc':
        sorted.sort((a, b) => b.title.localeCompare(a.title))
        break
      case 'price-asc':
        sorted.sort((a, b) => Number(a.price) - Number(b.price))
        break
      case 'price-desc':
        sorted.sort((a, b) => Number(b.price) - Number(a.price))
        break
      case 'rating-desc':
        sorted.sort((a, b) => Number(b.rating ?? 0) - Number(a.rating ?? 0))
        break
      default:
        break
    }

    return sorted
  }, [allProducts, searchQuery, category, source, sortBy])

  const totalFiltered = filteredAndSortedProducts.length
  const totalPages = Math.max(1, Math.ceil(totalFiltered / ITEMS_PER_PAGE))
  const currentPage = Math.min(Math.max(1, page), totalPages)

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
    return filteredAndSortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE)
  }, [filteredAndSortedProducts, currentPage])

  return {
    products: paginatedProducts,
    totalFiltered,
    totalPages,
    currentPage,
    itemsPerPage: ITEMS_PER_PAGE,
    apiCount: apiProducts.length,
    localCount: localProducts.length,
    categories,
    loading,
    error,
  }
}
