import { useState } from 'react'
import type { AdminProduct, Category } from '../types/types'

interface ProductTableProps {
  products: AdminProduct[]
  categories: Category[]
  onEdit: (id: number) => void
  onDelete: (id: number) => void
  onView: (id: number) => void
}

function ViewIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function EditIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
    </svg>
  )
}

function formatPrice(price: number) {
  return '₹' + price.toLocaleString('en-IN')
}

export default function ProductTable({ products, categories, onEdit, onDelete, onView }: ProductTableProps) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  const filtered = products.filter(p => {
    const catStr = p.categories.join(' ')
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      catStr.toLowerCase().includes(search.toLowerCase())
    const matchCategory = !categoryFilter || p.categories.includes(categoryFilter)
    return matchSearch && matchCategory
  })

  return (
    <div>
      <div className="table-filters">
        <div className="table-search-wrap">
          <svg className="table-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
          </svg>
          <input
            type="text"
            className="table-search-input"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          className="table-filter-select themed-select"
          value={categoryFilter}
          onChange={e => setCategoryFilter(e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map(c => (
            <option key={c.id} value={c.name}>{c.name}</option>
          ))}
        </select>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Name</th>
              <th>Categories</th>
              <th>Price</th>
              <th>Discount</th>
              <th>Sale</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={9}>
                  <div className="empty-state">
                    <p>No products found.</p>
                  </div>
                </td>
              </tr>
            ) : (
              filtered.map((p, idx) => (
                <tr key={p.id}>
                  <td className="table-num">{idx + 1}</td>
                  <td>
                    {p.images[0] ? (
                      <img
                        src={p.images[0]}
                        alt={p.name}
                        className="table-thumbnail"
                        onError={e => { (e.target as HTMLImageElement).style.display = 'none' }}
                      />
                    ) : (
                      <div className="table-thumbnail-placeholder">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#C09020" strokeWidth="1.5">
                          <rect x="3" y="3" width="18" height="18" rx="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                      </div>
                    )}
                  </td>
                  <td className="table-name">{p.name}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {p.categories.length > 0 ? p.categories.map(cat => (
                        <span key={cat} className="badge badge--muted">{cat}</span>
                      )) : <span className="badge badge--muted">—</span>}
                    </div>
                  </td>
                  <td className="table-price">{formatPrice(p.price)}</td>
                  <td>
                    {p.discount > 0 ? (
                      <span className="badge badge--warning">{p.discount}% OFF</span>
                    ) : (
                      <span className="badge badge--muted">—</span>
                    )}
                  </td>
                  <td>
                    {p.onSale ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                        <span className="badge badge--success">On Sale</span>
                        {p.saleLabel && <span style={{ fontSize: '11px', color: 'var(--spa-gold)', fontWeight: 700 }}>{p.saleLabel}</span>}
                      </div>
                    ) : (
                      <span className="badge badge--muted">Regular</span>
                    )}
                  </td>
                  <td>
                    {p.available ? (
                      <span className="badge badge--success">Available</span>
                    ) : (
                      <span className="badge badge--danger">Out of Stock</span>
                    )}
                  </td>
                  <td>
                    <div className="table-actions">
                      <button className="btn-icon" title="View" onClick={() => onView(p.id)}>
                        <ViewIcon />
                      </button>
                      <button className="btn-icon" title="Edit" onClick={() => onEdit(p.id)}>
                        <EditIcon />
                      </button>
                      <button className="btn-icon danger" title="Delete" onClick={() => onDelete(p.id)}>
                        <TrashIcon />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
