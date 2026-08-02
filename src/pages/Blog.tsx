import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Calendar, Clock, Eye, ThumbsUp, ArrowRight, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import TiltCard from '@/components/ui/TiltCard'
import { BlogPost, BlogCategory } from '@/types'

const mockPosts: BlogPost[] = [
  {
    id: 'b1', title: 'Complete Guide to PM-KUSUM Solar Subsidy Scheme 2024', slug: 'pm-kusum-solar-subsidy-guide-2024',
    excerpt: 'Everything you need to know about claiming up to 40% government subsidy on rooftop solar installations in India.',
    content: 'Full article content about PM-KUSUM scheme...',
    category: 'government', author: { name: 'Rohan Sharma', avatar: 'RS', bio: 'Solar Policy Expert' },
    coverImage: '', tags: ['subsidy', 'government', 'pm-kusum'], readTime: 6, publishedAt: '2024-03-15', views: 4230, likes: 312,
  },
  {
    id: 'b2', title: 'Monocrystalline vs Bifacial Panels: Which Yields Higher ROI?', slug: 'monocrystalline-vs-bifacial-panels-roi',
    excerpt: 'Detailed technical comparison of power output, efficiency, and payback period between single-sided and double-sided solar panels.',
    content: 'Full comparison...',
    category: 'technology', author: { name: 'Dr. Anita Roy', avatar: 'AR', bio: 'Lead Solar Engineer' },
    coverImage: '', tags: ['technology', 'panels', 'bifacial'], readTime: 8, publishedAt: '2024-03-10', views: 3150, likes: 245,
  },
  {
    id: 'b3', title: 'How AI Predictive Maintenance Increases Solar Yield by 15%', slug: 'ai-predictive-maintenance-solar-yield',
    excerpt: 'Discover how machine learning algorithms detect panel degradation, soiling, and inverter faults before system downtime occurs.',
    content: 'AI in solar...',
    category: 'solar', author: { name: 'Karan Patel', avatar: 'KP', bio: 'AI Lead at SolarTech' },
    coverImage: '', tags: ['AI', 'maintenance', 'IoT'], readTime: 5, publishedAt: '2024-03-02', views: 5890, likes: 512,
  },
  {
    id: 'b4', title: 'Solar Panel Maintenance Tips for Monsoon Season in India', slug: 'solar-panel-maintenance-monsoon-tips',
    excerpt: 'Essential maintenance protocols to protect your rooftop solar system, wiring, and inverter during heavy rains and storms.',
    content: 'Monsoon tips...',
    category: 'maintenance', author: { name: 'Suresh Kumar', avatar: 'SK', bio: 'Senior Field Technician' },
    coverImage: '', tags: ['maintenance', 'monsoon', 'tips'], readTime: 4, publishedAt: '2024-02-25', views: 2100, likes: 180,
  },
]

const categories: { id: string; label: string }[] = [
  { id: 'all', label: 'All Articles' },
  { id: 'solar', label: 'Solar Energy' },
  { id: 'government', label: 'Government & Subsidies' },
  { id: 'technology', label: 'Technology' },
  { id: 'maintenance', label: 'Maintenance' },
]

const Blog: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState('all')
  const [search, setSearch] = useState('')

  const filtered = mockPosts.filter(post => {
    if (selectedCat !== 'all' && post.category !== selectedCat) return false
    if (search && !post.title.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            Blog & Insights
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-page-hero text-white mb-4">
            Solar Knowledge <span className="gradient-text-solar">Hub</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Stay informed with expert insights on solar technology, government policies, subsidies, and energy management.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
        <div className="container-custom px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setSelectedCat(c.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCat === c.id
                    ? 'bg-[#FDB813] text-[#0F172A]'
                    : 'bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-color)] hover:text-[#FDB813]'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text" placeholder="Search articles..."
              value={search} onChange={e => setSearch(e.target.value)}
              className="input-premium pl-8 py-2 text-xs"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map(post => (
              <TiltCard key={post.id} glowColor="rgba(253,184,19,0.3)" intensity={6}>
                <div className="glass-card p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="tag-solar text-xs uppercase font-bold">{post.category}</span>
                      <span className="text-xs text-[var(--text-muted)] flex items-center gap-1">
                        <Clock size={12} /> {post.readTime} min read
                      </span>
                    </div>

                    <h2 className="font-bold text-[var(--text-primary)] text-xl mb-3 leading-snug hover:text-[#FDB813] transition-colors cursor-pointer">
                      {post.title}
                    </h2>
                    <p className="text-[var(--text-secondary)] text-sm mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-[#FDB813]/20 text-[#FDB813] font-bold text-xs flex items-center justify-center">
                        {post.author.avatar}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[var(--text-primary)]">{post.author.name}</div>
                        <div className="text-[10px] text-[var(--text-muted)]">{post.publishedAt}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-xs text-[var(--text-muted)]">
                      <ThumbsUp size={12} /> {post.likes}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Blog
