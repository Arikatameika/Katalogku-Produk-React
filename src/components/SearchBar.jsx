import './ControlFields.css'

/**
 * Komponen reusable SearchBar untuk mencari produk berdasarkan kata kunci.
 */
function SearchBar({
  value,
  onChange,
  placeholder = 'Cari nama produk, merek, atau kategori...',
}) {
  return (
    <div className="control-field">
      <label htmlFor="catalog-search" className="control-label">
        Cari Produk
      </label>
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
        <input
          id="catalog-search"
          type="search"
          className="control-input has-icon"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  )
}

export default SearchBar
