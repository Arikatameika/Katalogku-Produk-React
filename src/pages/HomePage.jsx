import { Link, useSearchParams } from 'react-router-dom'
import { useProducts } from '../hooks/useProducts'
import ProductCard from '../components/ProductCard'
import SearchBar from '../components/SearchBar'
import FilterSelect from '../components/FilterSelect'
import SortSelect from '../components/SortSelect'
import Pagination from '../components/Pagination'
import './Pages.css'

const SOURCE_OPTIONS = [
  { value: 'api', label: 'Katalog Utama' },
  { value: 'local', label: 'Produk Lokal' },
]

/**
 * Halaman Beranda (/) bergaya editorial minimalis 2 kolom
 * dengan Search, Filter, Sorting, dan Pagination tersimpan di URL State.
 */
function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()

  const searchQuery = searchParams.get('q') ?? ''
  const selectedCategory = searchParams.get('category') ?? 'all'
  const selectedSource = searchParams.get('source') ?? 'all'
  const sortBy = searchParams.get('sort') ?? 'default'
  const rawPage = Number(searchParams.get('page') ?? '1')
  const requestedPage = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1

  const {
    products,
    totalFiltered,
    totalPages,
    currentPage,
    apiCount,
    localCount,
    categories,
    loading,
    error,
  } = useProducts({
    searchQuery,
    category: selectedCategory,
    source: selectedSource,
    sortBy,
    page: requestedPage,
  })

  const updateUrlParams = (updates, resetPage = true) => {
    const nextParams = new URLSearchParams(searchParams)

    Object.entries(updates).forEach(([key, value]) => {
      const shouldRemove =
        value === '' ||
        value === 'all' ||
        value === 'default' ||
        (key === 'page' && Number(value) <= 1)

      if (shouldRemove) {
        nextParams.delete(key)
      } else {
        nextParams.set(key, String(value))
      }
    })

    if (resetPage && !('page' in updates)) {
      nextParams.delete('page')
    }

    setSearchParams(nextParams, { replace: true })
  }

  const handleResetParams = () => {
    setSearchParams({}, { replace: true })
  }

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedSource !== 'all' ||
    sortBy !== 'default'

  return (
    <div className="editorial-page">
      <section className="editorial-header">
        <div className="editorial-header-copy">
          <span className="editorial-eyebrow">Kurasi Harian</span>
          <h1>Katalog Produk Pilihan</h1>
          <p>
            Jelajahi beragam produk pilihan mulai dari kecantikan, parfum, hingga
            perlengkapan rumah dengan tampilan yang bersih dan nyaman dilihat.
          </p>
        </div>

        <div className="editorial-header-aside">
          <div className="editorial-stats">
            <div className="editorial-stat-box">
              <span>Total Katalog</span>
              <strong>{loading ? '...' : apiCount + localCount}</strong>
            </div>
            <div className="editorial-stat-box">
              <span>Produk Lokal</span>
              <strong>{localCount}</strong>
            </div>
          </div>

          <Link to="/tambah" className="btn-editorial-accent">
            + Tambah Produk
          </Link>
        </div>
      </section>

      <div className="catalog-two-column">
        <aside className="catalog-sidebar" aria-label="Pencarian dan penyaringan produk">
          <div className="sidebar-card">
            <div className="sidebar-head">
              <h2>Cari & Saring</h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn-link-reset"
                  onClick={handleResetParams}
                >
                  Atur Ulang
                </button>
              )}
            </div>

            <div className="sidebar-fields">
              <SearchBar
                value={searchQuery}
                onChange={(value) => updateUrlParams({ q: value })}
              />

              <FilterSelect
                id="filter-category"
                label="Kategori"
                value={selectedCategory}
                onChange={(value) => updateUrlParams({ category: value })}
                options={categories}
                allLabel="Semua Kategori"
              />

              <FilterSelect
                id="filter-source"
                label="Sumber Data"
                value={selectedSource}
                onChange={(value) => updateUrlParams({ source: value })}
                options={SOURCE_OPTIONS}
                allLabel="Semua Sumber"
              />
            </div>
          </div>
        </aside>

        <section className="catalog-main" aria-labelledby="catalog-results-heading">
          <div className="catalog-topbar">
            <div className="catalog-count-info">
              <h2 id="catalog-results-heading">Daftar Produk</h2>
              <p>
                Menampilkan <strong>{products.length}</strong> dari{' '}
                <strong>{totalFiltered}</strong> produk
                {totalPages > 1 ? ` · Halaman ${currentPage} dari ${totalPages}` : ''}
              </p>
            </div>

            <SortSelect
              inline
              value={sortBy}
              onChange={(value) => updateUrlParams({ sort: value })}
            />
          </div>

          {loading && (
            <div className="editorial-status" role="status">
              <p>Sedang menyiapkan daftar produk untuk Anda...</p>
            </div>
          )}

          {!loading && error && (
            <div className="editorial-status is-error" role="alert">
              <h3>Gagal Memuat Produk</h3>
              <p>{error}</p>
            </div>
          )}

          {!loading && !error && products.length === 0 && (
            <div className="editorial-status" role="status">
              <h3>Produk Tidak Ditemukan</h3>
              <p>
                Belum ada produk yang cocok dengan kata kunci atau filter yang dipilih.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn-editorial-outline"
                  onClick={handleResetParams}
                >
                  Atur Ulang Pencarian & Filter
                </button>
              )}
            </div>
          )}

          {!loading && !error && products.length > 0 && (
            <>
              <div className="catalog-grid">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(nextPage) =>
                  updateUrlParams({ page: nextPage }, false)
                }
              />
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default HomePage
