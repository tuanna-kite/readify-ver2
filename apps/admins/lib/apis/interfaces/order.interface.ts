export interface PaginateOrdersParams {
  page?: number
  limit?: number
  sortBy?: string
  sortOrder?: 'ASC' | 'DESC'
  search?: string
  status?: OrderStatus
  userId?: string
  startDate?: string
  endDate?: string
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'REFUNDED'

export interface UpdateOrderRequest {
  note?: string
  metadata?: Record<string, any>
  status?: OrderStatus
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  totalAmount: number
  note?: string
  metadata?: Record<string, any>
  shippingAddress: Address
  billingAddress: Address
  items: OrderItem[]
  createdAt: string
  updatedAt: string
}

export interface Address {
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  phone?: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  price: number
  totalPrice: number
}

export interface PaginatedOrdersResponse {
  data: Order[]
  total: number
  page: number
  limit: number
  totalPages: number
}
