export interface Product {
  id: string
  name: string
  category: 'camaras' | 'pecas' | 'acessorios'
  price: number
  originalPrice?: number
  image: string
  images?: string[]
  description: string
  shortDescription?: string
  badge?: string
  rating?: number
  reviews?: number
  inStock?: boolean
  compatibility?: string[]
  specs?: Record<string, string | number>
  warranty?: string
  sku?: string
}

export interface Testimonial {
  id: string
  author: string
  role: string
  content: string
  rating: number
  image?: string
}
