import type { AdminProduct, Category, Video, AdminSettings } from '../types/types'

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: "Shivaji Maharaj", slug: "shivaji-maharaj", productCount: 1 },
  { id: 2, name: "Traditional Murtis", slug: "traditional-murtis", productCount: 1 },
  { id: 3, name: "Heritage Art", slug: "heritage-art", productCount: 2 },
]

export const INITIAL_PRODUCTS: AdminProduct[] = [
  {
    id: 1,
    name: "Shivaji Maharaj Murti",
    description: "Beautifully handcrafted Shivaji Maharaj murti inspired by Maratha tradition.",
    price: 4500,
    originalPrice: 5000,
    discount: 10,
    images: ["https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=600&h=600&fit=crop"],
    categories: ["Shivaji Maharaj"],
    available: true,
    sale: true,
    onSale: true,
    saleLabel: "FESTIVE SALE",
  },
  {
    id: 2,
    name: "Traditional Ganesha Murti",
    description: "Exquisite hand-carved Ganesha murti in traditional South Indian temple style.",
    price: 3200,
    originalPrice: 3200,
    discount: 0,
    images: ["https://images.unsplash.com/photo-1765443254037-11cf280461a4?w=600&h=600&fit=crop"],
    categories: ["Traditional Murtis"],
    available: true,
    sale: false,
    onSale: false,
  },
  {
    id: 3,
    name: "Heritage Warrior Panel",
    description: "Magnificent carved heritage warrior panel celebrating the martial arts tradition.",
    price: 7800,
    originalPrice: 9000,
    discount: 13,
    images: ["https://images.unsplash.com/photo-1765443254066-ead359644d05?w=600&h=600&fit=crop"],
    categories: ["Heritage Art"],
    available: true,
    sale: true,
    onSale: true,
    saleLabel: "LIMITED OFFER",
  },
  {
    id: 4,
    name: "Rajasthani Tribal Mask",
    description: "Ornate hand-painted Rajasthani tribal mask in vibrant traditional colours.",
    price: 1800,
    originalPrice: 2200,
    discount: 18,
    images: ["https://images.unsplash.com/photo-1765443254225-70d4a805a134?w=600&h=600&fit=crop"],
    categories: ["Heritage Art"],
    available: true,
    sale: true,
    onSale: true,
    saleLabel: "CLEARANCE",
  },
]

export const INITIAL_VIDEOS: Video[] = [
  {
    id: 1,
    title: "Shivaji Maharaj Murti — Crafting Process",
    description: "Watch our master artisan craft the iconic Shivaji Maharaj murti from raw brass.",
    video_url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    video_source: "youtube",
    type: "landscape",
    created_at: "2026-07-15",
    createdAt: "2026-07-15",
  },
  {
    id: 2,
    title: "Ganesha Murti — Short Reel",
    description: "A quick glimpse of our beautiful Ganesha murti collection.",
    video_url: "https://www.youtube.com/shorts/abc123",
    url: "https://www.youtube.com/shorts/abc123",
    video_source: "youtube",
    type: "portrait",
    created_at: "2026-07-22",
    createdAt: "2026-07-22",
  },
  {
    id: 3,
    title: "Heritage Art Collection Tour",
    description: "Full tour of our heritage art workshop in Pune.",
    video_url: "https://res.cloudinary.com/demo/video/upload/sample_tour.mp4",
    url: "https://res.cloudinary.com/demo/video/upload/sample_tour.mp4",
    video_source: "cloudinary",
    type: "landscape",
    created_at: "2026-08-01",
    createdAt: "2026-08-01",
  },
]

export const INITIAL_SETTINGS: AdminSettings = {
  whatsapp: "+91 70250 99868",
}

