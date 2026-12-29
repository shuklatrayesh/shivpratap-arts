import { NavLink, useNavigate } from 'react-router-dom'
import { useAdmin } from '../context/AdminContext'

function DashboardIcon() {
  return (
    <svg className="sidebar-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  )
}

function ProductsIcon() {
  return (
    <svg className="sidebar-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </svg>
  )
}

function BlogsIcon() {
  return (
    <svg className="sidebar-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  )
}

function SettingsIcon() {
  return (
    <svg className="sidebar-nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function LogOutIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  )
}

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { logout } = useAdmin()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`admin-sidebar${isOpen ? ' sidebar--open' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon" style={{ padding: '3px', background: 'transparent' }}>
            <img src="/logo-home.svg" alt="logo-icon" style={{ width: 'auto', height: '43px', objectFit: 'contain' }} />
          </div>
          <div className="sidebar-brand-text">
            <span style={{ fontFamily: "Cinzel,serif", fontSize: "13.5px", letterSpacing: "0.14em", color: "#E8C840", fontWeight: 700, lineHeight: 1.15, display: "block", textShadow: "0 2px 8px rgba(0,0,0,0.3)" }}>
              SHIVPRATAP ARTS
            </span>
            <span style={{ fontFamily: "Cinzel,serif", fontSize: "10px", letterSpacing: "0.22em", color: "#D4A838", fontWeight: 700, lineHeight: 1.2, marginTop: "2px", display: "block" }}>
              & HANDICRAFTS
            </span>
          </div>
          {/* Mobile close button */}
          <button className="sidebar-close-btn" onClick={onClose} title="Close menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `sidebar-nav-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <DashboardIcon />
            Dashboard
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) => `sidebar-nav-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <ProductsIcon />
            Products
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) => `sidebar-nav-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <BlogsIcon />
            Blogs
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) => `sidebar-nav-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <SettingsIcon />
            Settings
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <a href="/" className="sidebar-footer-link">
            <ExternalIcon />
            View Website
          </a>
          <button className="sidebar-logout-btn" onClick={handleLogout}>
            <LogOutIcon />
            Logout
          </button>
        </div>
      </aside>
    </>
  )
}
