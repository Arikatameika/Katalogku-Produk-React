import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchProductById } from '../services/productService'
import { useProductContext } from '../context/ProductContext'
import {
  convertUsdToIdr,
  formatRupiah,
  translateCategory,
} from '../utils/formatters'
import './Pages.css'

/**
 * Halaman Detail Produk (/produk/:id) berbahasa Indonesia dengan harga Rupiah.
 */
function ProductDetailPage() {
  const { id } = useParams()
  const { getProductFromState } = useProductContext()

  const cachedProduct = getProductFromState(id)
  const [product, setProduct] = useState(cachedProduct)
  const [loading, setLoading] = useState(!cachedProduct)
  const [error, setError] = useState('')

  useEffect(() => {
    if (cachedProduct) {
      setProduct(cachedProduct)
      setLoading(false)
      setError('')
      return
    }

    const controller = new AbortController()

    async function loadDetail() {
      try {
        setLoading(true)
        setError('')
        const detail = await fetchProductById(id, controller.signal)
        setProduct({
          ...detail,
          category: translateCategory(detail.category),
          price: convertUsdToIdr(detail.price),
          isLocal: false,
          source: 'api',
        })
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Gagal memuat detail produk.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadDetail()

    return () => controller.abort()
  }, [id, cachedProduct])

  if (loading) {
    return (
      <div className="editorial-status" role="status">
        <p>Memuat detail produk...</p>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="editorial-status is-error" role="alert">
        <h2>Produk Tidak Ditemukan</h2>
        <p>{error || 'Data produk yang dicari tidak tersedia.'}</p>
        <Link to="/" className="btn-editorial-outline">
          ← Kembali ke Katalog
        </Link>
      </div>
    )
  }

  return (
    <section className="detail-wrapper" aria-labelledby="detail-title">
      <Link to="/" className="back-link">
        ← Kembali ke Katalog Produk
      </Link>

      <div className="detail-card">
        <div className="detail-media">
          {product.thumbnail ? (
            <img src={product.thumbnail} alt={product.title} />
          ) : (
            <div className="detail-placeholder">
              <span>{product.category}</span>
            </div>
          )}
        </div>

        <div className="detail-info">
          <div className="detail-badges">
            <span className="detail-badge">{product.category}</span>
            <span className={`detail-badge ${product.isLocal ? 'is-terra' : 'is-muted'}`}>
              {product.isLocal ? 'Produk Lokal' : 'Katalog Utama'}
            </span>
          </div>

          <h1 id="detail-title">{product.title}</h1>
          <p className="detail-price">{formatRupiah(product.price)}</p>
          <p className="detail-description">{product.description}</p>

          <dl className="detail-specs">
            <div>
              <dt>Merek</dt>
              <dd>{product.brand || 'Produk Lokal'}</dd>
            </div>
            <div>
              <dt>Ketersediaan</dt>
              <dd>{product.stock !== undefined ? `${product.stock} unit` : 'Tersedia'}</dd>
            </div>
            <div>
              <dt>Rating</dt>
              <dd>{product.rating ? `★ ${Number(product.rating).toFixed(1)}` : 'Baru ditambahkan'}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

export default ProductDetailPage
