import { Link } from 'react-router-dom'
import { formatRupiah } from '../utils/formatters'
import './ProductCard.css'

/**
 * Kartu produk bergaya editorial minimalis dengan tombol bulat untuk melihat detail.
 */
function ProductCard({ product }) {
  return (
    <article className="editorial-card">
      <div className="editorial-card-media">
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            loading="lazy"
          />
        ) : (
          <div className="editorial-card-placeholder" aria-hidden="true">
            <span>{product.category}</span>
          </div>
        )}
        <span className={`editorial-card-tag ${product.isLocal ? 'is-local' : ''}`}>
          {product.isLocal ? 'Produk Lokal' : product.category}
        </span>
      </div>

      <div className="editorial-card-body">
        <div className="editorial-card-meta">
          <span>{product.brand || (product.isLocal ? 'Produk Lokal' : product.category)}</span>
          {product.rating && (
            <span className="editorial-rating">★ {Number(product.rating).toFixed(1)}</span>
          )}
        </div>
        <h3 className="editorial-card-title">{product.title}</h3>
        <p className="editorial-card-desc">{product.description}</p>
      </div>

      <div className="editorial-card-footer">
        <div className="editorial-price-wrap">
          <span className="editorial-price-label">Harga</span>
          <strong className="editorial-price">{formatRupiah(product.price)}</strong>
        </div>

        <Link
          to={`/produk/${product.id}`}
          className="editorial-circle-btn"
          aria-label={`Lihat detail ${product.title}`}
          title="Lihat detail produk"
        >
          →
        </Link>
      </div>
    </article>
  )
}

export default ProductCard
