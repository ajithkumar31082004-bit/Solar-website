import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Zap, CheckCircle, Search, Filter, Eye } from 'lucide-react'
import TiltCard from '@/components/ui/TiltCard'
import Button from '@/components/ui/Button'
import { Project } from '@/types'

const mockProjects: Project[] = [
  {
    id: 'p1', title: 'Kumar Steel Factory 250kW Rooftop Solar',
    location: { street: 'MIDC Chakan', city: 'Pune', state: 'Maharashtra', pincode: '410501', country: 'India' },
    capacity: '250 kW', type: 'industrial', status: 'completed', completedDate: 'Jan 2024',
    images: [], clientName: 'Kumar Steel Works',
    description: 'MW-scale industrial installation reducing energy bill by 88% with zero downtime.',
    highlights: ['250kW Capacity', '88% Bill Reduction', '600+ Panels', 'Remote SCADA'],
  },
  {
    id: 'p2', title: 'Green Valley Villa 10kW Hybrid Solar',
    location: { street: 'Jayanagar', city: 'Bengaluru', state: 'Karnataka', pincode: '560041', country: 'India' },
    capacity: '10 kW', type: 'residential', status: 'completed', completedDate: 'Mar 2024',
    images: [], clientName: 'Priya Sharma',
    description: 'High-end residential system with 15kWh lithium battery storage and grid export.',
    highlights: ['10kW Capacity', '15kWh Battery', 'Zero Electricity Bill', 'Smart Home Sync'],
  },
  {
    id: 'p3', title: 'Sunrise Public School 80kW System',
    location: { street: 'Vesu', city: 'Surat', state: 'Gujarat', pincode: '395007', country: 'India' },
    capacity: '80 kW', type: 'government', status: 'completed', completedDate: 'Nov 2023',
    images: [], clientName: 'Sunrise Trust',
    description: 'Institutional installation with live educational dashboard for 2,000+ students.',
    highlights: ['80kW Capacity', '₹28L Subsidy Received', 'Net Metering', 'Live Dashboard'],
  },
  {
    id: 'p4', title: 'Mehta Hospital 500kW Hybrid Plant',
    location: { street: 'SG Highway', city: 'Ahmedabad', state: 'Gujarat', pincode: '380054', country: 'India' },
    capacity: '500 kW', type: 'commercial', status: 'completed', completedDate: 'Dec 2023',
    images: [], clientName: 'Mehta Healthcare',
    description: 'Critical hospital power system with 24/7 uninterrupted solar-battery backup.',
    highlights: ['500kW Capacity', '100% Power Uptime', 'Emergency Cutover', 'Annual Saving ₹85L'],
  },
]

const Projects: React.FC = () => {
  const [filter, setFilter] = useState<string>('all')
  const [citySearch, setCitySearch] = useState<string>('')

  const filtered = mockProjects.filter(p => {
    if (filter !== 'all' && p.type !== filter) return false
    if (citySearch && !p.location.city.toLowerCase().includes(citySearch.toLowerCase())) return false
    return true
  })

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.06)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Zap size={12} /> Project Showcase
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-hero text-white mb-4">
            Our Featured <span className="gradient-text-solar">Projects</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Explore 10,000+ completed solar installations across residential, commercial, industrial, and government sectors.
          </motion.p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
        <div className="container-custom px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2 flex-wrap">
            {[
              { id: 'all', label: 'All Projects' },
              { id: 'residential', label: 'Residential' },
              { id: 'commercial', label: 'Commercial' },
              { id: 'industrial', label: 'Industrial' },
              { id: 'government', label: 'Government' },
            ].map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filter === f.id
                    ? 'bg-[#FDB813] text-[#0F172A]'
                    : 'bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--border-color)] hover:text-[#FDB813]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="relative min-w-[200px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text" placeholder="Filter by city..."
              value={citySearch} onChange={e => setCitySearch(e.target.value)}
              className="input-premium pl-8 py-2 text-xs"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map(p => (
              <TiltCard key={p.id} glowColor="rgba(253,184,19,0.3)" intensity={6}>
                <div className="glass-card p-8 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="tag-solar text-xs">{p.capacity}</span>
                      <span className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1">
                        <MapPin size={12} /> {p.location.city}, {p.location.state}
                      </span>
                    </div>

                    <h3 className="font-bold text-[var(--text-primary)] text-xl mb-3">{p.title}</h3>
                    <p className="text-[var(--text-secondary)] text-sm mb-6 leading-relaxed">{p.description}</p>

                    <div className="grid grid-cols-2 gap-2 mb-6">
                      {p.highlights.map(h => (
                        <div key={h} className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                          <CheckCircle size={14} className="text-[#FDB813]" /> {h}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border-color)] flex justify-between items-center text-xs text-[var(--text-muted)]">
                    <span>Client: {p.clientName}</span>
                    <span>Completed: {p.completedDate}</span>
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

export default Projects
