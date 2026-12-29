import { useParams, useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'
import ProductForm from '../components/ProductForm'
import type { AdminProduct } from '../types/types'

export default function EditProduct() {
  const { id } = useParams<{ id: string }>()
  const { products, categories, updateProduct } = useAdmin()
  const navigate = useNavigate()

  const productId = id ? parseInt(id, 10) : NaN
  const product = products.find(p => p.id === productId)

  if (!product) {
    return (
      <div>
        <div className="not-found-card">
          <h3 className="not-found-title">Product Not Found</h3>
          <p className="not-found-message">
            The product you are looking for does not exist or may have been deleted.
          </p>
          <button className="btn btn-primary" onClick={() => navigate('/products')}>
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  const handleSave = (data: Omit<AdminProduct, 'id'>) => {
    updateProduct(productId, data)
    navigate('/products')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-title">Edit Product</h2>
          <p className="page-subtitle">{product.name}</p>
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
        initial={product}
        categories={categories}
        onSave={handleSave}
        onCancel={() => navigate('/products')}
      />
    </div>
  )
}
