import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useParams, Link } from 'react-router-dom'
import { Star, ShieldCheck, Truck, RefreshCw, ShoppingCart, Heart, Zap, Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { ProductGraphic } from '@/components/ui/ProductGraphic'
import { useCart } from '@/context/CartContext'
import toast from 'react-hot-toast'

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState<'specs' | 'features' | 'reviews'>('specs')
  const { addItem } = useCart()

  // Mock item
  const product = {
    id: '1', name: 'SolarMax Pro 400W Monocrystalline Panel', slug: 'solarmax-pro-400w',
    brand: 'Waaree', price: 18500, originalPrice: 22000,
    capacity: '400W', power: '400W', efficiency: '21.5%', warranty: '25 Years',
    description: 'The SolarMax Pro 400W features high-density monocrystalline cells engineered for optimal solar harvest under extreme temperature and low-light conditions. Built with anti-soiling glass and robust anodized aluminum frames.',
    features: [
      'PERC Cell Technology for 21.5% max efficiency',
      'Anti-PID (Potential Induced Degradation) resistant',
      'IP67 weatherproof junction box with MC4 connectors',
      'Heavy snow load capacity up to 5400 Pa',
      '25-year linear power output warranty',
    ],
    specifications: {
      'Maximum Power (Pmax)': '400W',
      'Open Circuit Voltage (Voc)': '48.5V',
      'Short Circuit Current (Isc)': '10.34A',
      'Module Efficiency': '21.5%',
      'Cell Type': 'Monocrystalline PERC',
      'Dimensions': '1755 x 1038 x 35 mm',
      'Weight': '20.5 kg',
    },
    rating: 4.8, reviewCount: 324, inStock: true,
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-28 pb-16 bg-[var(--bg-primary)]">
      <div className="container-custom px-4">
        {/* Breadcrumb */}
        <div className="text-xs text-[var(--text-muted)] mb-6 flex items-center gap-2">
          <Link to="/" className="hover:text-[#FDB813]">Home</Link> /
          <Link to="/products" className="hover:text-[#FDB813]">Products</Link> /
          <span className="text-[var(--text-primary)] font-semibold">{product.name}</span>
        </div>

        {/* Product Details Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Visual */}
          <div className="glass-card p-12 flex items-center justify-center min-h-[400px] relative bg-gradient-to-br from-[var(--bg-secondary)] to-[var(--bg-tertiary)]">
            <ProductGraphic category="solar-panel" className="w-64 h-64" />
            <div className="absolute top-4 left-4 tag-solar text-xs font-bold">25 Yrs Warranty</div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{product.brand}</span>
              <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mt-1">{product.name}</h1>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-[#FDB813]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill="#FDB813" />
                  ))}
                </div>
                <span className="text-xs text-[var(--text-muted)]">4.8 ({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-3xl font-display font-black text-[#FDB813]">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
              <span className="text-lg text-[var(--text-muted)] line-through">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-red-500/10 text-red-400">
                Save 16%
              </span>
            </div>

            <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
              {product.description}
            </p>

            <div className="grid grid-cols-3 gap-3">
              <div className="glass-card p-3 text-center">
                <div className="text-xs text-[var(--text-muted)]">Capacity</div>
                <div className="font-bold text-[#FDB813] text-sm">{product.capacity}</div>
              </div>
              <div className="glass-card p-3 text-center">
                <div className="text-xs text-[var(--text-muted)]">Efficiency</div>
                <div className="font-bold text-[#2563EB] text-sm">{product.efficiency}</div>
              </div>
              <div className="glass-card p-3 text-center">
                <div className="text-xs text-[var(--text-muted)]">Warranty</div>
                <div className="font-bold text-[#10B981] text-sm">{product.warranty}</div>
              </div>
            </div>

            {/* Quantity and CTA */}
            <div className="flex items-center gap-4 pt-4 border-t border-[var(--border-color)]">
              <div className="flex items-center rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-2 text-sm hover:bg-[var(--bg-tertiary)]">-</button>
                <span className="px-4 font-bold text-sm">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-3 py-2 text-sm hover:bg-[var(--bg-tertiary)]">+</button>
              </div>

              <Button
                variant="solar"
                size="lg"
                fullWidth
                leftIcon={<ShoppingCart size={18} />}
                onClick={() => {
                  addItem(product as any)
                  toast.success(`Added ${qty} ${product.name} to cart!`)
                }}
              >
                Add to Cart
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 text-xs text-[var(--text-muted)]">
              <div className="flex items-center gap-2"><Truck size={16} className="text-[#FDB813]" /> Free Shipping</div>
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-[#10B981]" /> MNRE Approved</div>
              <div className="flex items-center gap-2"><RefreshCw size={16} className="text-[#2563EB]" /> 10-Day Replacement</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="glass-card p-8">
          <div className="flex border-b border-[var(--border-color)] mb-6 gap-6">
            {[
              { id: 'specs', label: 'Technical Specifications' },
              { id: 'features', label: 'Key Features' },
              { id: 'reviews', label: 'Customer Reviews (324)' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`pb-3 font-bold text-sm transition-all border-b-2 ${
                  activeTab === tab.id
                    ? 'border-[#FDB813] text-[#FDB813]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, val]) => (
                <div key={key} className="flex justify-between py-2 border-b border-[var(--border-color)] text-sm">
                  <span className="text-[var(--text-secondary)]">{key}</span>
                  <span className="font-bold text-[var(--text-primary)]">{val}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'features' && (
            <ul className="space-y-3">
              {product.features.map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <Check size={16} className="text-[#10B981]" /> {f}
                </li>
              ))}
            </ul>
          )}

          {activeTab === 'reviews' && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-[var(--bg-secondary)]">
                <div className="text-3xl font-bold text-[#FDB813]">4.8</div>
                <div>
                  <div className="flex text-[#FDB813]">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill="#FDB813" />)}</div>
                  <p className="text-xs text-[var(--text-muted)]">Based on 324 verified buyers</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ProductDetail
