import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AdminProvider, useAdmin } from './context/AdminContext'
import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Products from './pages/Products'
import AddProduct from './pages/AddProduct'
import EditProduct from './pages/EditProduct'
import Blogs from './pages/Blogs'
import Settings from './pages/Settings'
import './App.css'

function ProtectedLayout({ children, title }: { children: React.ReactNode; title: string }) {
  const { isAuthenticated } = useAdmin()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthenticated) return <Navigate to="/login" replace />

  return (
    <div className="admin-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="admin-main">
        <Topbar title={title} onMenuClick={() => setSidebarOpen(prev => !prev)} />
        <div className="admin-content">
          {children}
        </div>
      </div>
    </div>
  )
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<ProtectedLayout title="Dashboard"><Dashboard /></ProtectedLayout>} />
      <Route path="/products" element={<ProtectedLayout title="Products"><Products /></ProtectedLayout>} />
      <Route path="/products/add" element={<ProtectedLayout title="Add Product"><AddProduct /></ProtectedLayout>} />
      <Route path="/products/edit/:id" element={<ProtectedLayout title="Edit Product"><EditProduct /></ProtectedLayout>} />
      <Route path="/blogs" element={<ProtectedLayout title="Blogs"><Blogs /></ProtectedLayout>} />
      <Route path="/settings" element={<ProtectedLayout title="Settings"><Settings /></ProtectedLayout>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  const basename = window.location.pathname.startsWith('/admin') ? '/admin' : '/'
  return (
    <BrowserRouter basename={basename}>
      <AdminProvider>
        <AppRoutes />
      </AdminProvider>
    </BrowserRouter>
  )
}
