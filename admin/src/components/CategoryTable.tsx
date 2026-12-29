import { useState } from 'react'
import type { Category, AdminProduct } from '../types/types'

interface CategoryTableProps {
  categories: Category[]
  products: AdminProduct[]
  onEdit: (id: number, name: string) => void
  onDelete: (id: number) => void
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

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export default function CategoryTable({ categories, products, onEdit, onDelete }: CategoryTableProps) {
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState('')

  const getProductCount = (catName: string) =>
    products.filter(p => p.categories.includes(catName)).length

  const startEdit = (cat: Category) => {
    setEditingId(cat.id)
    setEditName(cat.name)
  }

  const saveEdit = () => {
    if (editingId !== null && editName.trim()) {
      onEdit(editingId, editName.trim())
    }
    setEditingId(null)
    setEditName('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditName('')
  }

  return (
    <div className="table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Slug</th>
            <th>Products</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {categories.length === 0 ? (
            <tr>
              <td colSpan={5}>
                <div className="empty-state">
                  <p>No categories yet.</p>
                </div>
              </td>
            </tr>
          ) : (
            categories.map((cat, idx) => (
              <tr key={cat.id}>
                <td className="table-num">{idx + 1}</td>
                <td>
                  {editingId === cat.id ? (
                    <div className="category-edit-row">
                      <input
                        type="text"
                        className="category-edit-input"
                        value={editName}
                        onChange={e => setEditName(e.target.value)}
                        onKeyDown={e => {
                          if (e.key === 'Enter') saveEdit()
                          if (e.key === 'Escape') cancelEdit()
                        }}
                        autoFocus
                      />
                      <button className="btn-icon" title="Save" onClick={saveEdit}>
                        <CheckIcon />
                      </button>
                      <button className="btn-icon danger" title="Cancel" onClick={cancelEdit}>
                        <XIcon />
                      </button>
                    </div>
                  ) : (
                    <span className="table-name">{cat.name}</span>
                  )}
                </td>
                <td>
                  <code style={{ fontSize: '12px', color: 'var(--spa-text-muted)', background: 'rgba(192,144,32,0.07)', padding: '2px 6px', borderRadius: '4px' }}>
                    {cat.slug}
                  </code>
                </td>
                <td>
                  <span className="product-count-badge">{getProductCount(cat.name)}</span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn-icon"
                      title="Edit"
                      onClick={() => startEdit(cat)}
                      disabled={editingId !== null}
                    >
                      <EditIcon />
                    </button>
                    <button
                      className="btn-icon danger"
                      title="Delete"
                      onClick={() => onDelete(cat.id)}
                      disabled={editingId !== null}
                    >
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
  )
}
