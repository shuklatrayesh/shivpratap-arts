import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import ProductForm from '../components/ProductForm'
import type { AdminProduct } from '../types/types'

export default function AddProduct() {
  const { addProduct, categories } = useAdmin()
  const navigate = useNavigate()

  const handleSave = (data: Omit<AdminProduct, 'id'>) => {
    addProduct(data)
    navigate('/products')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Add New Product</h2>
          <p className="page-subtitle">Fill in the details to add a new product</p>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/products')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Products
        </button>
      </div>

      <ProductForm
        categories={categories}
        onSave={handleSave}
        onCancel={() => navigate('/products')}
      />
    </div>
  )
}
