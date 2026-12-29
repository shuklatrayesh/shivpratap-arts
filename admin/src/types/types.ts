export interface AdminProduct {
  id: number
  name: string
  description: string
  price: number
  originalPrice?: number
  discount: number
  images: string[]
  categories: string[]
  available: boolean
  sale: boolean
  onSale?: boolean
  saleLabel?: string
}

export interface Category {
  id: number
  name: string
  slug?: string
  productCount?: number
}

export interface Video {
  id: number
  title: string
  description: string
  video_url: string
  video_source: 'youtube' | 'cloudinary'
  type: 'landscape' | 'portrait'
  created_at?: string
  createdAt?: string
  url?: string
}

export interface AdminSettings {
  whatsapp: string
}

export interface AdminUser {
  username: string
}

