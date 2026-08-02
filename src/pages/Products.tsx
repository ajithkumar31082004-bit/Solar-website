import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Filter, Star, Heart, ShoppingCart, Eye, Zap,
  SlidersHorizontal, X, ChevronDown, ArrowRight
} from 'lucide-react'
import { Product, ProductCategory } from '@/types'
import TiltCard from '@/components/ui/TiltCard'
import Button from '@/components/ui/Button'
import { ProductGraphic } from '@/components/ui/ProductGraphic'
import { useCart } from '@/context/CartContext'
import toast from 'react-hot-toast'

// Mock product data
const mockProducts: Product[] = [
  {
    id: '1', name: 'SolarMax Pro 400W Monocrystalline Panel', slug: 'solarmax-pro-400w',
    category: 'solar-panel', brand: 'Waaree', price: 18500, originalPrice: 22000,
    capacity: '400W', power: '400W', efficiency: '21.5%', warranty: '25 Years',
    description: 'High-efficiency monocrystalline panel with anti-PID technology and enhanced low-light performance.',
    features: ['PERC Technology', 'Anti-PID', 'Low-light performance', 'IP67 junction box'],
    specifications: { 'Watt Peak': '400W', 'Efficiency': '21.5%', 'Voc': '48.5V', 'Isc': '10.34A' },
    images: [], rating: 4.8, reviewCount: 324, inStock: true, badge: 'bestseller', tags: ['monocrystalline', 'high-efficiency'],
  },
  {
    id: '2', name: 'PowerTech 5kW Hybrid Inverter', slug: 'powertech-5kw-hybrid',
    category: 'inverter', brand: 'Growatt', price: 45000, originalPrice: 52000,
    capacity: '5kW', power: '5000W', efficiency: '98.5%', warranty: '10 Years',
    description: 'Advanced hybrid inverter with built-in MPPT controller, battery management, and WiFi monitoring.',
    features: ['MPPT Controller', 'Battery Management', 'WiFi Monitoring', 'Grid-tie + Off-grid'],
    specifications: { 'Rated Power': '5kW', 'Efficiency': '98.5%', 'MPPT Voltage': '80-450V' },
    images: [], rating: 4.7, reviewCount: 186, inStock: true, badge: 'featured', tags: ['hybrid', '5kw'],
  },
  {
    id: '3', name: 'EnergyStore 10kWh LiFePO4 Battery', slug: 'energystore-10kwh',
    category: 'battery', brand: 'Luminous', price: 185000, originalPrice: 220000,
    capacity: '10kWh', power: '5kW', efficiency: '96%', warranty: '10 Years',
    description: 'Premium lithium iron phosphate battery with 6000+ cycle life and built-in BMS for maximum safety.',
    features: ['6000+ Cycles', 'Built-in BMS', 'IP55 Protection', 'Stackable Design'],
    specifications: { 'Capacity': '10kWh', 'Chemistry': 'LiFePO4', 'Cycles': '6000+' },
    images: [], rating: 4.9, reviewCount: 98, inStock: true, badge: 'new', tags: ['lithium', 'battery'],
  },
  {
    id: '4', name: 'SolarEdge 3kW On-Grid Inverter', slug: 'solaredge-3kw',
    category: 'inverter', brand: 'SMA', price: 28000, originalPrice: 32000,
    capacity: '3kW', power: '3000W', efficiency: '97.6%', warranty: '5 Years',
    description: 'German-engineered string inverter with DC optimizer compatibility and cloud monitoring.',
    features: ['DC Optimizer Ready', 'Cloud Monitoring', 'Wide MPPT Range', 'Anti-islanding'],
    specifications: { 'Output Power': '3kW', 'Grid Voltage': '230V AC', 'Frequency': '50Hz' },
    images: [], rating: 4.6, reviewCount: 212, inStock: true, badge: undefined, tags: ['string', 'on-grid'],
  },
  {
    id: '5', name: 'Vikram Eldora 550W Bifacial Panel', slug: 'vikram-eldora-550w',
    category: 'solar-panel', brand: 'Vikram Solar', price: 23500, originalPrice: 27000,
    capacity: '550W', power: '550W', efficiency: '22.3%', warranty: '30 Years',
    description: 'Ultra-high power bifacial panel generating power from both sides for maximum energy yield.',
    features: ['Bifacial Technology', '30-Year Warranty', 'Half-Cut Cells', 'Anti-soiling coating'],
    specifications: { 'Watt Peak': '550W', 'Bifaciality': '80%', 'Module Type': 'Half-cut PERC' },
    images: [], rating: 4.9, reviewCount: 156, inStock: true, badge: 'featured', tags: ['bifacial', '550w'],
  },
  {
    id: '6', name: 'Complete 5kW Home Solar System', slug: 'complete-5kw-home',
    category: 'complete-system', brand: 'SolarTech', price: 295000, originalPrice: 380000,
    capacity: '5kW', power: '5000W', efficiency: '21%', warranty: '25 Years',
    description: 'Turnkey 5kW solar system for homes including panels, inverter, mounting, wiring, and installation.',
    features: ['12x 415W Panels', '5kW Hybrid Inverter', 'Complete Mounting', 'Professional Installation', 'Net Meter Application'],
    specifications: { 'System Size': '5kW', 'Panels': '12 Units', 'Generation': '20 units/day' },
    images: [], rating: 4.8, reviewCount: 403, inStock: true, badge: 'bestseller', tags: ['complete', 'home', '5kw'],
  },
  {
    id: '7', name: 'Adani 330W Polycrystalline Panel', slug: 'adani-330w-poly',
    category: 'solar-panel', brand: 'Adani Solar', price: 9800, originalPrice: 11500,
    capacity: '330W', power: '330W', efficiency: '17%', warranty: '25 Years',
    description: 'Reliable and economical polycrystalline panel from India\'s largest manufacturer.',
    features: ['Made in India', 'MNRE Approved', 'Tier-1 Manufacturer', 'Proven Technology'],
    specifications: { 'Watt Peak': '330W', 'Efficiency': '17%', 'Type': 'Polycrystalline' },
    images: [], rating: 4.5, reviewCount: 678, inStock: true, badge: undefined, tags: ['poly', 'budget'],
  },
  {
    id: '8', name: 'SmartBMS 5kWh Lead Acid Battery', slug: 'smartbms-5kwh',
    category: 'battery', brand: 'Exide', price: 45000, originalPrice: 52000,
    capacity: '5kWh', power: '2kW', efficiency: '85%', warranty: '5 Years',
    description: 'Heavy-duty tall tubular battery with smart BMS, ideal for areas with frequent power cuts.',
    features: ['Tall Tubular', 'Smart BMS', 'Low Maintenance', 'Spill-proof'],
    specifications: { 'Capacity': '5kWh', 'Type': 'Lead Acid', 'Voltage': '48V' },
    images: [], rating: 4.3, reviewCount: 892, inStock: true, badge: undefined, tags: ['lead-acid', 'budget'],
  },
]

const categories = [
  { value: '', label: 'All Products' },
  { value: 'solar-panel', label: 'Solar Panels' },
  { value: 'inverter', label: 'Inverters' },
  { value: 'battery', label: 'Batteries' },
  { value: 'complete-system', label: 'Complete Systems' },
  { value: 'mounting', label: 'Mounting' },
  { value: 'accessories', label: 'Accessories' },
]

const badgeColors: Record<string, string> = {
  bestseller: '#FDB813',
  new: '#10B981',
  sale: '#EF4444',
  featured: '#2563EB',
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addItem } = useCart()
  const [wishlist, setWishlist] = useState(false)
  const [quickView, setQuickView] = useState(false)

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0

  return (
    <TiltCard glowColor="rgba(253,184,19,0.3)" intensity={8}>
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="glass-card overflow-hidden group h-full flex flex-col"
      >
        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#0F172A] flex items-center justify-center overflow-hidden border-b border-white/5">
          {/* Product Graphic Render */}
          <ProductGraphic category={product.category} className="w-36 h-36 transition-transform duration-300 group-hover:scale-110" />

          {/* Badges */}
          {product.badge && (
            <div
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase text-white shadow-md z-10"
              style={{ background: badgeColors[product.badge] }}
            >
              {product.badge}
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-500 text-white shadow-md z-10">
              -{discount}%
            </div>
          )}

          {/* Action buttons on hover */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-3 z-20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setWishlist(!wishlist)}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
              title="Add to wishlist"
            >
              <Heart size={16} className={wishlist ? 'text-red-500 fill-red-500' : 'text-white'} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setQuickView(true)}
              className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30"
              title="Quick view"
            >
              <Eye size={16} className="text-white" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => { addItem(product); toast.success('Added to cart!') }}
              className="w-10 h-10 rounded-full bg-[#FDB813] flex items-center justify-center shadow-lg"
              title="Add to cart"
            >
              <ShoppingCart size={16} className="text-[#0F172A]" />
            </motion.button>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 flex flex-col flex-1">
          <p className="text-[var(--text-muted)] text-xs font-bold uppercase tracking-wider mb-1">
            {product.brand}
          </p>
          <h3 className="font-bold text-[var(--text-primary)] text-sm mb-2.5 line-clamp-2 leading-snug">
            {product.name}
          </h3>

          {/* Specs badges */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {[product.capacity, product.efficiency, product.warranty].map((spec) => (
              <span key={spec} className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#FDB813]/15 text-[#D97706] dark:text-[#FDB813] border border-[#FDB813]/30">
                {spec}
              </span>
            ))}
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-4">
            <div className="flex items-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={13}
                  className={i < Math.floor(product.rating) ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-gray-300 dark:text-gray-600'}
                />
              ))}
            </div>
            <span className="text-xs font-semibold text-[var(--text-secondary)]">
              {product.rating} <span className="text-[var(--text-muted)] font-normal">({product.reviewCount})</span>
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4 mt-auto">
            <span className="text-2xl font-display font-bold text-[#D97706] dark:text-[#FDB813]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[var(--text-muted)] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Add to Cart */}
          <Button
            variant="solar"
            size="sm"
            fullWidth
            leftIcon={<ShoppingCart size={14} />}
            onClick={() => { addItem(product); toast.success('Added to cart!') }}
          >
            Add to Cart
          </Button>
        </div>
      </motion.div>
    </TiltCard>
  )
}

const Products: React.FC = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<string>('')
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)
  const [priceRange, setPriceRange] = useState([0, 500000])

  const filtered = useMemo(() => {
    let items = mockProducts
    if (search) items = items.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    if (category) items = items.filter(p => p.category === category)
    items = items.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    switch (sortBy) {
      case 'price-asc': return [...items].sort((a, b) => a.price - b.price)
      case 'price-desc': return [...items].sort((a, b) => b.price - a.price)
      case 'rating': return [...items].sort((a, b) => b.rating - a.rating)
      case 'popular': return [...items].sort((a, b) => b.reviewCount - a.reviewCount)
      default: return items
    }
  }, [search, category, sortBy, priceRange])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.08)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Zap size={12} /> Product Catalog
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-page-hero text-white mb-4">
            Premium Solar <span className="gradient-text-solar">Products</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/70 max-w-xl mx-auto text-base sm:text-lg">
            Browse India's largest collection of certified solar panels, inverters, batteries, and complete systems.
          </motion.p>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="bg-[var(--bg-secondary)] border-b border-[var(--border-color)] sticky top-16 z-30 py-4 shadow-sm">
        <div className="container-custom px-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Search */}
            <div className="relative flex-1 min-w-[240px]">
              <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none z-10" />
              <input
                type="text"
                placeholder="Search products, brands..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="input-premium text-sm font-medium"
                style={{ paddingLeft: '2.75rem' }}
              />
              {search && (
                <button
                  onClick={() => setSearch('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Category Filter */}
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="input-premium text-sm w-auto min-w-[160px] font-medium"
            >
              {categories.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-premium text-sm w-auto min-w-[160px] font-medium"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] text-sm font-semibold text-[var(--text-primary)] hover:text-[#FDB813] hover:border-[#FDB813]/40 transition-all shadow-sm"
            >
              <SlidersHorizontal size={15} /> Filters
            </button>

            <span className="text-[var(--text-secondary)] text-sm font-semibold ml-auto">
              {filtered.length} products
            </span>
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 mt-3.5">
            {categories.map(c => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                  category === c.value
                    ? 'bg-[#FDB813] text-[#0F172A] shadow-md scale-105'
                    : 'bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[#FDB813] hover:border-[#FDB813]/40 border border-[var(--border-color)]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <AnimatePresence mode="popLayout">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">No products found</h3>
              <p className="text-[var(--text-secondary)]">Try adjusting your search or filters</p>
              <button onClick={() => { setSearch(''); setCategory(''); }} className="btn-solar mt-4 inline-flex">
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </motion.div>
  )
}

export default Products
