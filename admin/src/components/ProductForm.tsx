import { useState, useRef } from 'react'
import type { AdminProduct, Category } from '../types/types'
import { useAdmin } from '../context/AdminContext'

interface ProductFormProps {
  initial?: AdminProduct
  onSave: (data: Omit<AdminProduct, 'id'>) => void
  onCancel: () => void
  categories?: Category[]
}

export default function ProductForm({ initial, onSave, onCancel, categories: propCategories }: ProductFormProps) {
  const adminContext = useAdmin()
  const categories = propCategories ?? adminContext.categories
  const addCategory = adminContext.addCategory

  const [name, setName] = useState(initial?.name ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [price, setPrice] = useState(String(initial?.price ?? ''))
  const [originalPrice, setOriginalPrice] = useState(String(initial?.originalPrice ?? ''))
  const [discount, setDiscount] = useState(String(initial?.discount ?? '0'))
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initial?.categories ?? [])
  const [available, setAvailable] = useState(initial?.available ?? true)
  const [onSale, setOnSale] = useState(initial?.sale ?? initial?.onSale ?? false)
  const [saleLabel, setSaleLabel] = useState(initial?.saleLabel ?? '')
  const [images, setImages] = useState<string[]>(initial?.images ?? [])
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Inline category creation state
  const [showAddCat, setShowAddCat] = useState(false)
  const [newCatName, setNewCatName] = useState('')
  const [catError, setCatError] = useState('')

  // File input ref for local upload
  const fileInputRef = useRef<HTMLInputElement>(null)

  const toggleCategory = (catName: string) => {
    setSelectedCategories(prev =>
      prev.includes(catName) ? prev.filter(c => c !== catName) : [...prev, catName]
    )
  }

  const handleAddNewCategory = (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const trimmed = newCatName.trim()
    if (!trimmed) {
      setCatError('Please enter a category name')
      return
    }
    if (categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) {
      if (!selectedCategories.includes(trimmed)) {
        setSelectedCategories(prev => [...prev, trimmed])
      }
      setNewCatName('')
      setShowAddCat(false)
      setCatError('')
      return
    }

    const created = addCategory(trimmed)
    const categoryName = created?.name || trimmed
    setSelectedCategories(prev => [...prev, categoryName])
    setNewCatName('')
    setShowAddCat(false)
    setCatError('')
  }

  const handleImageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const newPreviewUrls: string[] = []
    for (let i = 0; i < files.length; i++) {
      const file = files[i]
      const objectUrl = URL.createObjectURL(file)
      newPreviewUrls.push(objectUrl)
    }

    setImages(prev => [...prev, ...newPreviewUrls])
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const removeImage = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx))
  }

  const moveImage = (fromIdx: number, toIdx: number) => {
    if (toIdx < 0 || toIdx >= images.length) return
    setImages(prev => {
      const updated = [...prev]
      const [item] = updated.splice(fromIdx, 1)
      updated.splice(toIdx, 0, item)
      return updated
    })
  }

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!name.trim()) errs.name = 'Name is required'
    if (!price || isNaN(Number(price)) || Number(price) <= 0) errs.price = 'Valid price required'
    if (originalPrice && (isNaN(Number(originalPrice)) || Number(originalPrice) <= 0)) {
      errs.originalPrice = 'Valid original price required'
    }
    if (isNaN(Number(discount)) || Number(discount) < 0 || Number(discount) > 100) {
      errs.discount = 'Discount must be 0–100'
    }
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    const numPrice = Number(price)
    const numOrig = originalPrice ? Number(originalPrice) : numPrice

    onSave({
      name: name.trim(),
      description: description.trim(),
      price: numPrice,
      originalPrice: numOrig,
      discount: Number(discount) || 0,
      categories: selectedCategories,
      available,
      sale: onSale,
      onSale: onSale,
      saleLabel: onSale ? saleLabel.trim() : undefined,
      images,
    })
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="card">
        <div className="form-grid">
          <div className="form-group form-grid-full">
            <label className="form-label">Product Name *</label>
            <input
              type="text"
              className="form-input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter product name"
            />
            {errors.name && <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.name}</span>}
          </div>

          <div className="form-group form-grid-full">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Enter product description"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Price (₹) *</label>
            <input
              type="number"
              className="form-input"
              value={price}
              onChange={e => setPrice(e.target.value)}
              min="0"
              step="1"
              placeholder="e.g. 4500"
            />
            {errors.price && <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.price}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Original Price (₹)</label>
            <input
              type="number"
              className="form-input"
              value={originalPrice}
              onChange={e => setOriginalPrice(e.target.value)}
              min="0"
              step="1"
              placeholder="e.g. 5000 (optional)"
            />
            {errors.originalPrice && <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.originalPrice}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Discount (%)</label>
            <input
              type="number"
              className="form-input"
              value={discount}
              onChange={e => setDiscount(e.target.value)}
              min="0"
              max="100"
              step="1"
              placeholder="0–100"
            />
            {errors.discount && <span style={{ color: 'var(--spa-danger)', fontSize: '12px' }}>{errors.discount}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Availability</label>
            <div className="form-toggle-group">
              <label className="toggle-switch">
                <input type="checkbox" checked={available} onChange={e => setAvailable(e.target.checked)} />
                <span className="toggle-slider" />
              </label>
              <span className="form-toggle-label">{available ? 'Available' : 'Out of Stock'}</span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">On Sale</label>
            <div className="form-toggle-group">
              <label className="toggle-switch">
                <input type="checkbox" checked={onSale} onChange={e => setOnSale(e.target.checked)} />
                <span className="toggle-slider" />
              </label>
              <span className="form-toggle-label">{onSale ? 'On Sale' : 'Regular Price'}</span>
            </div>
          </div>

          {onSale && (
            <div className="form-group">
              <label className="form-label">Sale Name / Label</label>
              <input
                type="text"
                className="form-input"
                value={saleLabel}
                onChange={e => setSaleLabel(e.target.value)}
                placeholder="e.g. FESTIVE SALE, LIMITED OFFER"
              />
              <span style={{ fontSize: '12px', color: 'var(--spa-text-muted)' }}>Displayed as a badge on the storefront</span>
            </div>
          )}

          {/* Categories Section with Inline + Add Category */}
          <div className="form-group form-grid-full">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <label className="form-label">Categories</label>
              {!showAddCat && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '12px', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                  onClick={() => { setShowAddCat(true); setCatError('') }}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  + Add New Category
                </button>
              )}
            </div>

            {/* Inline Add Category Area */}
            {showAddCat && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 12px',
                background: '#fff',
                border: '1px solid var(--spa-gold)',
                borderRadius: '8px',
                marginBottom: '10px',
                boxShadow: '0 2px 8px rgba(192,144,32,0.1)'
              }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ flex: 1, padding: '6px 10px', fontSize: '13px' }}
                  placeholder="Enter new category name..."
                  value={newCatName}
                  onChange={e => { setNewCatName(e.target.value); setCatError('') }}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddNewCategory(e)
                    } else if (e.key === 'Escape') {
                      setShowAddCat(false)
                      setNewCatName('')
                    }
                  }}
                  autoFocus
                />
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: '12px', padding: '6px 12px' }}
                  onClick={handleAddNewCategory}
                >
                  Add
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ fontSize: '12px', padding: '6px 10px' }}
                  onClick={() => { setShowAddCat(false); setNewCatName(''); setCatError('') }}
                >
                  Cancel
                </button>
              </div>
            )}
            {catError && <span style={{ color: 'var(--spa-danger)', fontSize: '12px', marginBottom: '6px', display: 'block' }}>{catError}</span>}

            <div className="category-checkboxes">
              {categories.length === 0 ? (
                <span style={{ fontSize: '13px', color: 'var(--spa-text-muted)' }}>No categories yet. Click "+ Add New Category" above to create one.</span>
              ) : (
                categories.map(c => (
                  <label key={c.id} className={`category-checkbox-item${selectedCategories.includes(c.name) ? ' checked' : ''}`}>
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(c.name)}
                      onChange={() => toggleCategory(c.name)}
                    />
                    <span>{c.name}</span>
                  </label>
                ))
              )}
            </div>
            {selectedCategories.length === 0 && (
              <span style={{ fontSize: '12px', color: 'var(--spa-text-muted)', marginTop: '4px' }}>No category selected — product will appear in all views.</span>
            )}
          </div>

          {/* Product Images Section with Local Upload Preparation */}
          <div className="form-group form-grid-full">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
              <label className="form-label">Product Images</label>
              <span style={{ fontSize: '12px', color: 'var(--spa-text-muted)' }}>
                {images.length} image{images.length !== 1 ? 's' : ''} selected
              </span>
            </div>

            <div className="images-section">
              {/* Hidden file input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={handleImageFileSelect}
              />

              {/* Upload trigger button */}
              <div style={{ marginBottom: images.length > 0 ? '14px' : '0' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 16px',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  Upload Image
                </button>
                <span style={{ marginLeft: '12px', fontSize: '12px', color: 'var(--spa-text-muted)' }}>
                  Supports multiple images (JPG, PNG, WebP)
                </span>
              </div>

              {/* Selected Images List with Preview, Reorder & Remove */}
              {images.length > 0 && (
                <div className="images-list">
                  {images.map((url, idx) => (
                    <div key={idx} className="image-item" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <img
                        src={url}
                        alt={`Product preview ${idx + 1}`}
                        className="image-item-preview"
                        onError={e => { (e.target as HTMLImageElement).style.opacity = '0.3' }}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--spa-text)' }}>Image #{idx + 1}</span>
                          {idx === 0 && <span className="image-item-primary">Primary</span>}
                        </div>
                        <span className="image-item-url" title={url} style={{ fontSize: '11px', display: 'block' }}>
                          {url.startsWith('blob:') ? 'Local file selected (ready for Cloudinary upload)' : url}
                        </span>
                      </div>

                      {/* Reordering buttons */}
                      <div style={{ display: 'flex', gap: '2px' }}>
                        <button
                          type="button"
                          className="btn-icon"
                          disabled={idx === 0}
                          onClick={() => moveImage(idx, idx - 1)}
                          title="Move Up"
                          style={{ opacity: idx === 0 ? 0.3 : 1, cursor: idx === 0 ? 'default' : 'pointer' }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="18 15 12 9 6 15" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          disabled={idx === images.length - 1}
                          onClick={() => moveImage(idx, idx + 1)}
                          title="Move Down"
                          style={{ opacity: idx === images.length - 1 ? 0.3 : 1, cursor: idx === images.length - 1 ? 'default' : 'pointer' }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="6 9 12 15 18 9" />
                          </svg>
                        </button>
                      </div>

                      {/* Remove button */}
                      <button
                        type="button"
                        className="btn-icon danger"
                        onClick={() => removeImage(idx)}
                        title="Remove image"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {initial ? 'Save Changes' : 'Add Product'}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </form>
  )
}
