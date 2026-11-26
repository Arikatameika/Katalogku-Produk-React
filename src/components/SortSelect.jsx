import './ControlFields.css'

const DEFAULT_SORT_OPTIONS = [
  { value: 'default', label: 'Paling Sesuai' },
  { value: 'name-asc', label: 'Nama (A – Z)' },
  { value: 'name-desc', label: 'Nama (Z – A)' },
  { value: 'price-asc', label: 'Harga Termurah' },
  { value: 'price-desc', label: 'Harga Termahal' },
  { value: 'rating-desc', label: 'Rating Tertinggi' },
]

/**
 * Komponen reusable SortSelect untuk mengurutkan daftar produk.
 */
function SortSelect({
  value,
  onChange,
  options = DEFAULT_SORT_OPTIONS,
  inline = false,
}) {
  return (
    <div className={`control-field ${inline ? 'control-inline' : ''}`}>
      <label htmlFor="catalog-sort" className="control-label">
        Urutkan
      </label>
      <select
        id="catalog-sort"
        className="control-input control-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SortSelect
