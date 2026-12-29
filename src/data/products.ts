import type { Product, ProcessStep, ThumbView, ProductSpec } from '../types/types'

export const fmt = (n: number) => "₹" + n.toLocaleString("en-IN")

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Shivaji Maharaj Murti",
    description: "Beautifully handcrafted Shivaji Maharaj murti inspired by Maratha tradition and royal heritage craftsmanship.",
    price: 4500,
    originalPrice: 5000,
    discount: 10,
    sale: true,
    available: true,
    category: "Shivaji Maharaj",
    categories: ["Shivaji Maharaj"],
    image: "https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=600&h=600&fit=crop&auto=format",
    images: ["https://images.unsplash.com/photo-1765443254299-eb5f69ab85a9?w=600&h=600&fit=crop&auto=format"],
    saleLabel: "FESTIVE SALE",
  },
  {
    id: 2,
    name: "Traditional Ganesha Murti",
    description: "Exquisite hand-carved Ganesha murti in traditional South Indian temple style, crafted in pure brass.",
    price: 3200,
    originalPrice: 3200,
    discount: 0,
    sale: false,
    available: true,
    category: "Traditional Murtis",
    categories: ["Traditional Murtis"],
    image: "https://images.unsplash.com/photo-1765443254037-11cf280461a4?w=600&h=600&fit=crop&auto=format",
    images: ["https://images.unsplash.com/photo-1765443254037-11cf280461a4?w=600&h=600&fit=crop&auto=format"],
  },
  {
    id: 3,
    name: "Heritage Warrior Panel",
    description: "Magnificent carved heritage warrior panel celebrating the martial arts tradition of ancient India.",
    price: 7800,
    originalPrice: 9000,
    discount: 13,
    sale: true,
    available: true,
    category: "Heritage Art",
    categories: ["Heritage Art"],
    image: "https://images.unsplash.com/photo-1765443254066-ead359644d05?w=600&h=600&fit=crop&auto=format",
    images: ["https://images.unsplash.com/photo-1765443254066-ead359644d05?w=600&h=600&fit=crop&auto=format"],
    saleLabel: "LIMITED OFFER",
  },
  {
    id: 4,
    name: "Rajasthani Tribal Mask",
    description: "Ornate hand-painted Rajasthani tribal mask in vibrant traditional colours, perfect for wall decor.",
    price: 1800,
    originalPrice: 2200,
    discount: 18,
    sale: true,
    available: true,
    category: "Heritage Art",
    categories: ["Heritage Art"],
    image: "https://images.unsplash.com/photo-1765443254225-70d4a805a134?w=600&h=600&fit=crop&auto=format",
    images: ["https://images.unsplash.com/photo-1765443254225-70d4a805a134?w=600&h=600&fit=crop&auto=format"],
    saleLabel: "CLEARANCE",
  },
]

export const CATS = ["All", "Shivaji Maharaj", "Traditional Murtis", "Heritage Art"]
export const SORT_OPTS = ["Default", "Price: Low → High", "Price: High → Low", "Name: A–Z"]

export const MARQUEE_ITEMS = [
  "HANDCRAFTED WITH DEVOTION", "AUTHENTIC HERITAGE ART", "SINCE 2018", "50+ MASTER ARTISANS",
  "MARATHA LEGACY", "TRADITIONAL CRAFT", "INDIA'S FINEST", "PURE BRASS & STONE",
]

export const PROCESS_STEPS: ProcessStep[] = [
  { num: "01", title: "Concept & Design",   desc: "Each piece begins as a detailed sketch drawn from historical references, temple iconography, and the client's vision.", symbol: "◎" },
  { num: "02", title: "Clay Modelling",     desc: "Master sculptors shape intricate clay prototypes by hand, capturing every nuance of expression and ornamentation.",    symbol: "◈" },
  { num: "03", title: "Casting & Firing",   desc: "Using the ancient lost-wax technique, molten brass is poured into precision moulds and slowly cooled to perfection.",  symbol: "◉" },
  { num: "04", title: "Hand Finishing",     desc: "Artisans spend hours polishing, patinating, and detailing each surface until it meets our exacting heritage standards.", symbol: "◆" },
]

export const THUMB_VIEWS: ThumbView[] = [
  { pos: "center top",    label: "Front" },
  { pos: "center center", label: "Detail" },
  { pos: "30% 40%",       label: "Side" },
  { pos: "center bottom", label: "Base" },
]

export const PRODUCT_DETAILS: Record<number, ProductSpec> = {
  1: { material: "Pure Brass",          dimensions: "18 × 8 × 8 cm",  weight: "1.4 kg", finish: "Antique Gold Polish", origin: "Pune, Maharashtra" },
  2: { material: "Panchaloha Brass",    dimensions: "22 × 12 × 10 cm", weight: "1.8 kg", finish: "Traditional Patina",  origin: "Pune, Maharashtra" },
  3: { material: "Teak Wood + Brass",   dimensions: "60 × 45 × 3 cm",  weight: "3.2 kg", finish: "Heritage Dark Wax",   origin: "Pune, Maharashtra" },
  4: { material: "Terracotta + Acrylic",dimensions: "30 × 25 × 8 cm",  weight: "0.9 kg", finish: "Hand-Painted Matte",  origin: "Jaipur, Rajasthan" },
}
