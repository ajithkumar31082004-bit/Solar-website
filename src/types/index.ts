// ============================================================
// GLOBAL TYPESCRIPT TYPES – SolarTech Enterprise Platform
// ============================================================

// ─── AUTH ────────────────────────────────────────────────────
export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: 'admin' | 'customer' | 'technician'
  isVerified: boolean
  createdAt: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterData {
  name: string
  email: string
  phone: string
  password: string
  confirmPassword: string
}

// ─── PRODUCT ─────────────────────────────────────────────────
export interface Product {
  id: string
  name: string
  slug: string
  category: ProductCategory
  brand: string
  price: number
  originalPrice?: number
  capacity: string
  power: string
  efficiency: string
  warranty: string
  description: string
  features: string[]
  specifications: Record<string, string>
  images: string[]
  rating: number
  reviewCount: number
  inStock: boolean
  badge?: 'bestseller' | 'new' | 'sale' | 'featured'
  tags: string[]
}

export type ProductCategory =
  | 'solar-panel'
  | 'inverter'
  | 'battery'
  | 'mounting'
  | 'accessories'
  | 'complete-system'

export interface ProductFilters {
  category?: ProductCategory
  minPrice?: number
  maxPrice?: number
  capacity?: string
  brand?: string
  power?: string
  inStock?: boolean
}

// ─── ORDER ───────────────────────────────────────────────────
export interface Order {
  id: string
  customerId: string
  items: OrderItem[]
  status: OrderStatus
  total: number
  subtotal: number
  tax: number
  discount: number
  paymentMethod: string
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
  shippingAddress: Address
  createdAt: string
  updatedAt: string
}

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderItem {
  productId: string
  product: Product
  quantity: number
  price: number
}

// ─── INSTALLATION ────────────────────────────────────────────
export interface Installation {
  id: string
  customerId: string
  orderId: string
  technicianId?: string
  status: InstallationStatus
  capacity: string
  location: Address
  scheduledDate?: string
  completedDate?: string
  notes?: string
  energyProduced?: number
  lastReading?: string
}

export type InstallationStatus =
  | 'scheduled'
  | 'in-progress'
  | 'completed'
  | 'on-hold'
  | 'cancelled'

// ─── INVOICE ─────────────────────────────────────────────────
export interface Invoice {
  id: string
  number: string
  customerId: string
  orderId?: string
  items: InvoiceItem[]
  subtotal: number
  tax: number
  discount: number
  total: number
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled'
  dueDate: string
  issuedDate: string
  paidDate?: string
}

export interface InvoiceItem {
  description: string
  quantity: number
  unitPrice: number
  total: number
}

// ─── SERVICE REQUEST ─────────────────────────────────────────
export interface ServiceRequest {
  id: string
  customerId: string
  installationId?: string
  technicianId?: string
  type: ServiceType
  priority: 'low' | 'medium' | 'high' | 'urgent'
  status: 'open' | 'assigned' | 'in-progress' | 'resolved' | 'closed'
  title: string
  description: string
  attachments?: string[]
  rating?: number
  feedback?: string
  createdAt: string
  resolvedAt?: string
}

export type ServiceType =
  | 'maintenance'
  | 'repair'
  | 'cleaning'
  | 'inspection'
  | 'upgrade'
  | 'emergency'

// ─── TECHNICIAN ──────────────────────────────────────────────
export interface Technician {
  id: string
  userId: string
  name: string
  email: string
  phone: string
  avatar?: string
  specialization: string[]
  experience: number
  rating: number
  totalInstallations: number
  location: string
  isAvailable: boolean
  certifications: string[]
}

// ─── ADDRESS ─────────────────────────────────────────────────
export interface Address {
  street: string
  city: string
  state: string
  pincode: string
  country: string
  lat?: number
  lng?: number
}

// ─── ENERGY DATA ─────────────────────────────────────────────
export interface EnergyReading {
  timestamp: string
  production: number // kWh
  consumption: number // kWh
  gridExport: number // kWh
  gridImport: number // kWh
}

export interface EnergyStats {
  totalProduced: number
  totalConsumed: number
  carbonSaved: number // kg CO2
  moneySaved: number // INR
  efficiency: number // %
  uptime: number // %
}

// ─── CALCULATOR ──────────────────────────────────────────────
export interface EMICalculatorInputs {
  systemCost: number
  downPayment: number
  interestRate: number
  loanDuration: number // months
}

export interface EMICalculatorResult {
  emi: number
  totalInterest: number
  totalPayment: number
  loanAmount: number
  schedule: EMIScheduleRow[]
}

export interface EMIScheduleRow {
  month: number
  emi: number
  principal: number
  interest: number
  balance: number
}

export interface SavingsCalculatorInputs {
  monthlyBill: number
  roofSize: number // sq ft
  location: string
  sunlightHours: number
}

export interface SavingsCalculatorResult {
  recommendedCapacity: number // kW
  estimatedCost: number
  governmentSubsidy: number
  netCost: number
  monthlyGeneration: number // kWh
  monthlyBillSaving: number
  annualSaving: number
  paybackPeriod: number // years
  roi: number // %
  carbonSaved: number // kg/year
  lifetimeSaving: number // 25 years
}

// ─── AI RECOMMENDATION ───────────────────────────────────────
export interface AIRecommendationInputs {
  location: string
  roofArea: number // sq ft
  budget: number
  monthlyBill: number
  roofType: 'flat' | 'pitched' | 'metal' | 'concrete' | 'other'
  shade: 'none' | 'partial' | 'heavy'
  gridConnection: 'on-grid' | 'off-grid' | 'hybrid'
}

export interface AIRecommendation {
  panel: Product
  inverter: Product
  battery?: Product
  systemCapacity: number // kW
  estimatedCost: number
  subsidyAmount: number
  netCost: number
  monthlySavings: number
  annualSavings: number
  roi: number
  paybackPeriod: number
  installationTime: string
  confidenceScore: number // 0-100
  reasoning: string
  alternatives: AIRecommendation[]
}

// ─── BLOG ────────────────────────────────────────────────────
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  category: BlogCategory
  author: Author
  coverImage: string
  tags: string[]
  readTime: number
  publishedAt: string
  views: number
  likes: number
}

export type BlogCategory =
  | 'solar'
  | 'government'
  | 'technology'
  | 'maintenance'
  | 'news'

export interface Author {
  name: string
  avatar: string
  bio: string
}

// ─── REVIEW ──────────────────────────────────────────────────
export interface Review {
  id: string
  customerId: string
  customer: { name: string; avatar?: string; city: string }
  productId?: string
  installationId?: string
  rating: number
  title: string
  content: string
  images?: string[]
  isVerified: boolean
  helpfulCount: number
  createdAt: string
}

// ─── PROJECT ─────────────────────────────────────────────────
export interface Project {
  id: string
  title: string
  location: Address
  capacity: string
  type: 'residential' | 'commercial' | 'industrial' | 'government'
  status: 'completed' | 'ongoing' | 'upcoming'
  completedDate?: string
  images: string[]
  beforeImage?: string
  afterImage?: string
  clientName: string
  description: string
  highlights: string[]
}

// ─── ANALYTICS ───────────────────────────────────────────────
export interface RevenueData {
  month: string
  revenue: number
  orders: number
  installations: number
}

export interface DashboardStats {
  totalCustomers: number
  totalRevenue: number
  totalInstallations: number
  totalCapacity: number // MW
  monthlyGrowth: number // %
  satisfactionScore: number
  pendingOrders: number
  activeInstallations: number
}

// ─── NOTIFICATION ────────────────────────────────────────────
export interface Notification {
  id: string
  type: 'info' | 'success' | 'warning' | 'error'
  title: string
  message: string
  isRead: boolean
  createdAt: string
  link?: string
}

// ─── CART ────────────────────────────────────────────────────
export interface CartItem {
  product: Product
  quantity: number
}

export interface CartState {
  items: CartItem[]
  total: number
  itemCount: number
}

// ─── THEME ───────────────────────────────────────────────────
export type Theme = 'light' | 'dark'

export interface ThemeContextType {
  theme: Theme
  toggleTheme: () => void
  isDark: boolean
}

// ─── API RESPONSE ────────────────────────────────────────────
export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  errors?: Record<string, string[]>
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

// ─── CHATBOT ─────────────────────────────────────────────────
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
  suggestions?: string[]
}

export interface ChatState {
  messages: ChatMessage[]
  isOpen: boolean
  isTyping: boolean
  isListening: boolean
}
