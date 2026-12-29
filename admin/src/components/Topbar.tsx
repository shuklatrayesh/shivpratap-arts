import { useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'

interface TopbarProps {
  title: string
  onMenuClick: () => void
}

export default function Topbar({ title, onMenuClick }: TopbarProps) {
  const { logout } = useAdmin()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <button className="topbar-menu-btn" onClick={onMenuClick} title="Toggle menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <span className="topbar-title">{title}</span>
      </div>
      <div className="topbar-right">
        <div className="topbar-user">
          <div className="topbar-avatar">A</div>
          <span className="topbar-username">admin</span>
        </div>
        <button className="topbar-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}
