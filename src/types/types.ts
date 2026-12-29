export interface Product {
  id: number
  name: string
  description: string
  price: number
  originalPrice: number
  discount: number
  sale?: boolean
  available: boolean
  categories: string[]
  category?: string
  images: string[]
  image: string
  saleLabel?: string
}

export interface Category {
  id: number
  name: string
  slug?: string
  productCount?: number
}

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  qty: number
}

export interface TeamMember {
  initials: string
  name: string
  role: string
  color: string
  desc: string
  image?: string
  paragraphs?: string[]
  highlightTitle?: string
  highlightText?: string
  subHighlight?: string
  since?: string
  experience?: string
  expertise?: string[]
  achievements?: string[]
  fullBio?: string
}

export interface BlogPost {
  id?: number
  title: string
  description?: string
  excerpt?: string
  video_url?: string
  video_source?: 'youtube' | 'cloudinary'
  type?: 'landscape' | 'portrait'
  created_at?: string
  category?: string
  date?: string
  img?: string
  readTime?: string
}

export interface Testimonial {
  initials: string
  name: string
  location: string
  rating: number
  product: string
  quote: string
  color: string
}

export interface ProcessStep {
  num: string
  title: string
  desc: string
  symbol: string
}

export interface ThumbView {
  pos: string
  label: string
}

export interface ProductSpec {
  material: string
  dimensions: string
  weight: string
  finish: string
  origin: string
}
