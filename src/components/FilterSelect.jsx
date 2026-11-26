import './ControlFields.css'

/**
 * Komponen reusable FilterSelect untuk menyaring produk berdasarkan kategori atau sumber.
 */
function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
  allLabel = 'Semua',
}) {
  return (
    <div className="control-field">
      <label htmlFor={id} className="control-label">
        {label}
      </label>
      <select
        id={id}
        className="control-input control-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="all">{allLabel}</option>
        {options.map((option) => {
          const optionValue = typeof option === 'string' ? option : option.value
          const optionLabel = typeof option === 'string' ? option : option.label

          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          )
        })}
      </select>
    </div>
  )
}

export default FilterSelect
