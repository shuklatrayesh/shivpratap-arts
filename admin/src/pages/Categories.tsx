import { useState } from 'react'
import { useAdmin } from '../context/AdminContext'
import CategoryTable from '../components/CategoryTable'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Categories() {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useAdmin()
  const [newCatName, setNewCatName] = useState('')
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [addError, setAddError] = useState('')

  const catToDelete = deleteId !== null ? categories.find(c => c.id === deleteId) : null

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    const name = newCatName.trim()
    if (!name) { setAddError('Category name is required'); return }
    if (categories.some(c => c.name.toLowerCase() === name.toLowerCase())) {
      setAddError('A category with this name already exists')
      return
    }
    addCategory(name)
    setNewCatName('')
    setAddError('')
  }

  const handleConfirmDelete = () => {
    if (deleteId !== null) {
      deleteCategory(deleteId)
      setDeleteId(null)
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Categories</h2>
          <p className="page-subtitle">{categories.length} categor{categories.length !== 1 ? 'ies' : 'y'} total</p>
        </div>
      </div>

      {/* Add Category Form */}
      <form className="add-category-form" onSubmit={handleAdd}>
        <input
          type="text"
          className="add-category-input"
          placeholder="New category name..."
          value={newCatName}
          onChange={e => { setNewCatName(e.target.value); setAddError('') }}
        />
        <button type="submit" className="btn btn-primary btn-sm">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Category
        </button>
        {addError && <span style={{ color: 'var(--spa-danger)', fontSize: '13px' }}>{addError}</span>}
      </form>

      <CategoryTable
        categories={categories}
        products={products}
        onEdit={(id, name) => updateCategory(id, name)}
        onDelete={id => setDeleteId(id)}
      />

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Delete Category"
        message={`Are you sure you want to delete the category "${catToDelete?.name}"? Note: Deleting a category will not automatically reassign its products.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  )
}
