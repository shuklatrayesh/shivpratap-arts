import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import type { AdminProduct, Category, Video, AdminSettings } from '../types/types'
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_VIDEOS, INITIAL_SETTINGS } from '../data/mockData'
import { loginAdmin } from "../api/authApi";

interface AdminContextType {
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<boolean>
  logout: () => void
  products: AdminProduct[]
  addProduct: (p: Omit<AdminProduct, 'id'>) => void
  updateProduct: (id: number, p: Partial<AdminProduct>) => void
  deleteProduct: (id: number) => void
  categories: Category[]
  addCategory: (name: string) => Category
  updateCategory: (id: number, name: string) => void
  deleteCategory: (id: number) => void
  videos: Video[]
  addVideo: (v: Omit<Video, 'id' | 'createdAt' | 'created_at'>) => void
  updateVideo: (id: number, v: Partial<Video>) => void
  deleteVideo: (id: number) => void
  settings: AdminSettings
  updateSettings: (s: Partial<AdminSettings>) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [products, setProducts] = useState<AdminProduct[]>(INITIAL_PRODUCTS)
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES)
  const [videos, setVideos] = useState<Video[]>(INITIAL_VIDEOS)
  const [settings, setSettings] = useState<AdminSettings>(INITIAL_SETTINGS)

  useEffect(() => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  const login = async (username: string, password: string) => {
    const data = await loginAdmin(username, password);

    if (!data || !data.token) {
      return false;
    }

    localStorage.setItem("adminToken", data.token);
    setIsAuthenticated(true);

    return true;
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setIsAuthenticated(false);
  };

  const addProduct = (p: Omit<AdminProduct, 'id'>) => {
    const isSale = p.sale ?? p.onSale ?? false
    setProducts(prev => [...prev, {
      ...p,
      sale: isSale,
      onSale: isSale,
      id: Date.now(),
    }])
  }

  const updateProduct = (id: number, p: Partial<AdminProduct>) =>
    setProducts(prev => prev.map(x => {
      if (x.id !== id) return x
      const isSale = p.sale !== undefined ? p.sale : (p.onSale !== undefined ? p.onSale : x.sale)
      return { ...x, ...p, sale: isSale, onSale: isSale }
    }))

  const deleteProduct = (id: number) =>
    setProducts(prev => prev.filter(x => x.id !== id))

  const addCategory = (name: string): Category => {
    const trimmed = name.trim()
    const newCat: Category = {
      id: Date.now(),
      name: trimmed,
      slug: trimmed.toLowerCase().replace(/\s+/g, '-'),
      productCount: 0,
    }
    setCategories(prev => [...prev, newCat])
    return newCat
  }

  const updateCategory = (id: number, name: string) =>
    setCategories(prev => prev.map(x =>
      x.id === id ? { ...x, name: name.trim(), slug: name.trim().toLowerCase().replace(/\s+/g, '-') } : x
    ))

  const deleteCategory = (id: number) =>
    setCategories(prev => prev.filter(x => x.id !== id))

  const addVideo = (v: Omit<Video, 'id' | 'createdAt' | 'created_at'>) => {
    const dateStr = new Date().toISOString().split('T')[0]
    const vUrl = v.video_url || v.url || ''
    setVideos(prev => [...prev, {
      ...v,
      id: Date.now(),
      video_url: vUrl,
      url: vUrl,
      video_source: v.video_source || 'youtube',
      created_at: dateStr,
      createdAt: dateStr,
    }])
  }

  const updateVideo = (id: number, v: Partial<Video>) =>
    setVideos(prev => prev.map(x => {
      if (x.id !== id) return x
      const vUrl = v.video_url || v.url || x.video_url || x.url || ''
      return {
        ...x,
        ...v,
        video_url: vUrl,
        url: vUrl,
      }
    }))

  const deleteVideo = (id: number) =>
    setVideos(prev => prev.filter(x => x.id !== id))

  const updateSettings = (s: Partial<AdminSettings>) =>
    setSettings(prev => ({ ...prev, ...s }))

  return (
    <AdminContext.Provider value={{
      isAuthenticated, login, logout,
      products, addProduct, updateProduct, deleteProduct,
      categories, addCategory, updateCategory, deleteCategory,
      videos, addVideo, updateVideo, deleteVideo,
      settings, updateSettings,
    }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const ctx = useContext(AdminContext)
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider')
  return ctx
}
