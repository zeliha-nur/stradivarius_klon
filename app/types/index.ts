export interface ProductVariant {
  color: string
  colorHex: string
  sizes: string[]
  stock: number
}

export interface Product {
  id: string
  slug: string
  title: string
  description: string
  price: number
  discountPrice?: number
  categorySlug: string
  brandSlug: string
  images: string[]
  variants: ProductVariant[]
  rating: number
  reviewCount: number
  isNew?: boolean
  isFeatured?: boolean
  tags: string[]
}

export interface Category {
  id: string
  slug: string
  name: string
  image: string
  description: string
}

export interface Brand {
  id: string
  slug: string
  name: string
  logoText: string
  description: string
}

export interface Campaign {
  id: string
  slug: string
  title: string
  subtitle: string
  discountRate: number
  bannerImage: string
  active: boolean
}

export interface Banner {
  id: string
  title: string
  subtitle: string
  image: string
  ctaText: string
  ctaLink: string
}

export interface CartItem {
  productId: string
  title: string
  price: number
  image: string
  color: string
  size: string
  quantity: number
}

export interface Address {
  id: string
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  detail: string
  zipCode: string
  isDefault: boolean
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  totalAmount: number
  status: 'hazirlaniyor' | 'kargoda' | 'teslim_edildi' | 'iptal'
  address: Address
  createdAt: string
}

export interface UserProfile {
  uid: string
  email: string
  fullName: string
  phone?: string
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  total?: number
  page?: number
  limit?: number
  message?: string
}