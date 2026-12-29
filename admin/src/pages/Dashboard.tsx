import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'

function StatCard({ icon, value, label, color }: {
  icon: React.ReactNode
  value: number
  label: string
  color?: string
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-icon" style={color ? { background: `${color}18`, color } : undefined}>
        {icon}
      </div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-label">{label}</div>
    </div>
  )
}

function formatPrice(price: number) {
  return '₹' + price.toLocaleString('en-IN')
}

export default function Dashboard() {
  const { products, videos } = useAdmin()
  const navigate = useNavigate()

  const available = products.filter(p => p.available).length
  const outOfStock = products.filter(p => !p.available).length
  const onSale = products.filter(p => p.onSale).length
  const totalReels = videos.filter(v => v.type === 'portrait').length
  const recent = [...products].reverse().slice(0, 5)

  return (
    <div>
      {/* Stats */}
      <div className="stats-grid">
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
          }
          value={products.length}
          label="Total Products"
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          }
          value={videos.length}
          label="Blogs"
          color="var(--spa-primary)"
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <polygon points="10 8 16 12 10 16 10 8" />
            </svg>
          }
          value={totalReels}
          label="Total Reels"
          color="#7B1FA2"
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          }
          value={available}
          label="Available"
          color="var(--spa-success)"
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          }
          value={outOfStock}
          label="Out of Stock"
          color="var(--spa-danger)"
        />
        <StatCard
          icon={
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
            </svg>
          }
          value={onSale}
          label="On Sale"
          color="var(--spa-primary)"
        />
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <button className="btn btn-primary" onClick={() => navigate('/products/add')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Product
        </button>
        <button className="btn btn-secondary" onClick={() => navigate('/blogs')}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Blog
        </button>
      </div>

      {/* Recent Products */}
      <div className="card">
        <h3 className="section-heading">Recent Products</h3>
        {recent.length === 0 ? (
          <div className="empty-state">
            <p>No products yet.</p>
          </div>
        ) : (
          recent.map(p => (
            <div key={p.id} className="recent-products-row">
              {p.images[0] ? (
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="recent-prod-thumb"
                  onError={e => { (e.target as HTMLImageElement).style.opacity = '0.3' }}
                />
              ) : (
                <div className="recent-prod-thumb" style={{ background: 'var(--spa-table-head)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#C09020" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                </div>
              )}
              <span className="recent-prod-name">{p.name}</span>
              <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginRight: 8 }}>
                {p.categories.map(cat => (
                  <span key={cat} className="badge badge--muted">{cat}</span>
                ))}
              </div>
              {p.available ? (
                <span className="badge badge--success" style={{ marginRight: '8px' }}>Available</span>
              ) : (
                <span className="badge badge--danger" style={{ marginRight: '8px' }}>Out of Stock</span>
              )}
              <span className="recent-prod-price">{formatPrice(p.price)}</span>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
