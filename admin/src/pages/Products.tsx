import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import ProductTable from '../components/ProductTable'
import ConfirmDialog from '../components/ConfirmDialog'

export default function Products() {
  const { products, categories, deleteProduct } = useAdmin()
  const navigate = useNavigate()
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const productToDelete = deleteId !== null ? products.find(p => p.id === deleteId) : null

  const handleConfirmDelete = () => {
    if (deleteId !== null) {
      deleteProduct(deleteId)
      setDeleteId(null)
    }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Products</h2>
          <p className="page-subtitle">{products.length} product{products.length !== 1 ? 's' : ''} total</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/products/add')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Product
        </button>
      </div>

      <ProductTable
        products={products}
        categories={categories}
        onEdit={id => navigate(`/products/edit/${id}`)}
        onDelete={id => setDeleteId(id)}
        onView={id => navigate(`/products/edit/${id}`)}
      />

      <ConfirmDialog
        isOpen={deleteId !== null}
        title="Delete Product"
        message={`Are you sure you want to delete "${productToDelete?.name}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteId(null)}
        danger
      />
    </div>
  )
}
