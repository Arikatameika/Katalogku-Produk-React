import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useProductContext } from '../context/ProductContext'
import { LOCAL_CATEGORY_OPTIONS } from '../utils/formatters'
import './Pages.css'

const INITIAL_FORM = {
  title: '',
  category: '',
  price: '',
  brand: '',
  description: '',
}

/**
 * Halaman Tambah Produk (/tambah) dengan Controlled Components,
 * input harga langsung dalam Rupiah, dan validasi Bahasa Indonesia.
 */
function AddProductPage() {
  const navigate = useNavigate()
  const { addLocalProduct } = useProductContext()

  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})

  const validateForm = (values) => {
    const nextErrors = {}
    const trimmedTitle = values.title.trim()
    const trimmedCategory = values.category.trim()
    const numericPrice = Number(values.price)
    const trimmedDescription = values.description.trim()

    if (!trimmedTitle) {
      nextErrors.title = 'Nama produk wajib diisi.'
    } else if (trimmedTitle.length < 3) {
      nextErrors.title = 'Nama produk minimal 3 karakter.'
    }

    if (!trimmedCategory) {
      nextErrors.category = 'Kategori produk wajib dipilih.'
    }

    if (values.price === '') {
      nextErrors.price = 'Harga produk wajib diisi.'
    } else if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      nextErrors.price = 'Harga harus berupa angka lebih dari Rp 0.'
    }

    if (!trimmedDescription) {
      nextErrors.description = 'Deskripsi produk wajib diisi.'
    } else if (trimmedDescription.length < 10) {
      nextErrors.description = 'Deskripsi produk minimal 10 karakter.'
    }

    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    addLocalProduct({
      title: formData.title.trim(),
      category: formData.category,
      price: Math.round(Number(formData.price)),
      brand: formData.brand.trim() || 'Produk Lokal',
      description: formData.description.trim(),
    })

    setFormData(INITIAL_FORM)
    setErrors({})
    navigate('/')
  }

  return (
    <section className="form-page" aria-labelledby="add-page-title">
      <Link to="/" className="back-link">
        ← Kembali ke Katalog Produk
      </Link>

      <div className="add-card">
        <div className="add-header">
          <span className="editorial-eyebrow">Tambah Koleksi</span>
          <h1 id="add-page-title">Tambah Produk Baru</h1>
          <p>
            Isi rincian produk di bawah ini untuk langsung menampilkannya pada daftar
            katalog pilihan Anda.
          </p>
        </div>

        <form className="add-form" onSubmit={handleSubmit} noValidate>
          <div className="add-grid">
            <div className="field-group">
              <label htmlFor="title">
                Nama Produk <span className="required-mark">*</span>
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className={errors.title ? 'is-invalid' : ''}
                placeholder="Contoh: Lilin Aromaterapi Kayu Cendana"
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? 'error-title' : undefined}
                value={formData.title}
                onChange={handleChange}
              />
              {errors.title && (
                <span id="error-title" className="field-error" role="alert">
                  {errors.title}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="category">
                Kategori <span className="required-mark">*</span>
              </label>
              <select
                id="category"
                name="category"
                className={errors.category ? 'is-invalid' : ''}
                aria-invalid={Boolean(errors.category)}
                aria-describedby={errors.category ? 'error-category' : undefined}
                value={formData.category}
                onChange={handleChange}
              >
                <option value="">-- Pilih Kategori --</option>
                {LOCAL_CATEGORY_OPTIONS.map((categoryName) => (
                  <option key={categoryName} value={categoryName}>
                    {categoryName}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span id="error-category" className="field-error" role="alert">
                  {errors.category}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="price">
                Harga (Rp) <span className="required-mark">*</span>
              </label>
              <input
                id="price"
                name="price"
                type="number"
                min="1"
                step="500"
                className={errors.price ? 'is-invalid' : ''}
                placeholder="Contoh: 150000"
                aria-invalid={Boolean(errors.price)}
                aria-describedby={errors.price ? 'error-price' : undefined}
                value={formData.price}
                onChange={handleChange}
              />
              {errors.price && (
                <span id="error-price" className="field-error" role="alert">
                  {errors.price}
                </span>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="brand">Merek / Label (Opsional)</label>
              <input
                id="brand"
                name="brand"
                type="text"
                placeholder="Contoh: Karya Lokal"
                value={formData.brand}
                onChange={handleChange}
              />
            </div>

            <div className="field-group field-full">
              <label htmlFor="description">
                Deskripsi Produk <span className="required-mark">*</span>
              </label>
              <textarea
                id="description"
                name="description"
                rows="3"
                className={errors.description ? 'is-invalid' : ''}
                placeholder="Tuliskan deskripsi singkat mengenai produk minimal 10 karakter..."
                aria-invalid={Boolean(errors.description)}
                aria-describedby={errors.description ? 'error-description' : undefined}
                value={formData.description}
                onChange={handleChange}
              />
              {errors.description && (
                <span id="error-description" className="field-error" role="alert">
                  {errors.description}
                </span>
              )}
            </div>
          </div>

          <div className="add-actions">
            <Link to="/" className="btn-editorial-outline">
              Batal
            </Link>
            <button type="submit" className="btn-editorial-dark">
              Simpan Produk
            </button>
          </div>
        </form>
      </div>
    </section>
  )
}

export default AddProductPage
