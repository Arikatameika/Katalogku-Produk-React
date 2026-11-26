import './Pagination.css'

/**
 * Komponen reusable Pagination untuk navigasi halaman katalog.
 */
function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav className="pagination" aria-label="Navigasi halaman katalog">
      <button
        type="button"
        className="page-btn page-nav"
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← Sebelumnya
      </button>

      <div className="page-numbers">
        {pageNumbers.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            className={`page-btn ${pageNumber === currentPage ? 'is-active' : ''}`}
            aria-current={pageNumber === currentPage ? 'page' : undefined}
            onClick={() => onPageChange(pageNumber)}
          >
            {pageNumber}
          </button>
        ))}
      </div>

      <button
        type="button"
        className="page-btn page-nav"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Berikutnya →
      </button>
    </nav>
  )
}

export default Pagination
