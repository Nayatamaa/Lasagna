export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string | null
  available: boolean
  category: string
  created_at: string
}

export interface OrderItem {
  product_id: string
  name: string
  qty: number
  price: number
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'delivered'

export interface Order {
  id: string
  customer_name: string
  customer_contact: string
  items: OrderItem[]
  total: number
  status: OrderStatus
  notes: string | null
  created_at: string
}
