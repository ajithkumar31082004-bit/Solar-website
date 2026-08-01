import React from 'react'
import { motion } from 'framer-motion'
import Hero from '@/sections/Hero'
import Features from '@/sections/Features'
import HowItWorks from '@/sections/HowItWorks'
import Testimonials from '@/sections/Testimonials'
import CTA from '@/sections/CTA'
import { Zap, ArrowRight, TrendingUp, Leaf, DollarSign } from 'lucide-react'
import { Link } from 'react-router-dom'
import TiltCard from '@/components/ui/TiltCard'

// Quick stats banner
const QuickStats: React.FC = () => (
  <section className="py-8 bg-gradient-to-r from-[#FDB813] via-[#FF8C42] to-[#FDB813] relative overflow-hidden">
    <div className="absolute inset-0 bg-black/10" />
    <div className="container-custom px-4">
      <div className="flex flex-wrap items-center justify-center gap-8 text-center">
        {[
          { icon: <TrendingUp size={18} />, stat: '40%', label: 'Average Bill Reduction' },
          { icon: <DollarSign size={18} />, stat: '₹1.2Cr', label: 'Avg Lifetime Savings' },
          { icon: <Leaf size={18} />, stat: '2.5T', label: 'CO₂ Saved Per System' },
          { icon: <Zap size={18} />, stat: '48hrs', label: 'Installation Time' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className="text-[#0F172A]/70">{item.icon}</div>
            <div className="text-left">
              <div className="text-xl font-display font-black text-[#0F172A]">{item.stat}</div>
              <div className="text-[10px] font-semibold text-[#0F172A]/60 uppercase tracking-wider">{item.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
)

// Services preview
const ServicesPreview: React.FC = () => {
  const services = [
    {
      title: 'Residential Solar',
      desc: 'Perfect for homes. 1kW to 20kW systems with battery backup and grid export.',
      icon: '🏠',
      color: '#FDB813',
      href: '/services#residential',
    },
    {
      title: 'Commercial Solar',
      desc: 'Reduce operational costs for offices, malls, and commercial buildings.',
      icon: '🏢',
      color: '#2563EB',
      href: '/services#commercial',
    },
    {
      title: 'Industrial Solar',
      desc: 'High-capacity solar solutions for factories and manufacturing plants.',
      icon: '🏭',
      color: '#10B981',
      href: '/services#industrial',
    },
    {
      title: 'Government Projects',
      desc: 'Turnkey solar solutions for government buildings, schools, and hospitals.',
      icon: '🏛️',
      color: '#FF8C42',
      href: '/services#government',
    },
  ]

  return (
    <section className="section-padding bg-[var(--bg-secondary)]">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="section-label mb-4 inline-flex"><Zap size={12} /> Our Services</span>
          <h2 className="text-section-title text-[var(--text-primary)] mt-4">
            Solar Solutions for <span className="gradient-text-solar">Every Need</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <TiltCard key={s.title} glowColor={`${s.color}40`} intensity={10}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-6 h-full group cursor-pointer"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="font-bold text-[var(--text-primary)] mb-2">{s.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm mb-5 leading-relaxed">{s.desc}</p>
                <Link
                  to={s.href}
                  className="flex items-center gap-2 text-sm font-semibold transition-all group-hover:gap-3"
                  style={{ color: s.color }}
                >
                  Learn more <ArrowRight size={14} />
                </Link>
              </motion.div>
            </TiltCard>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/services" className="btn-glass inline-flex items-center gap-2">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

// Partners / logos
const Partners: React.FC = () => {
  const brands = ['Waaree', 'Loom Solar', 'Adani Solar', 'Vikram Solar', 'Growatt', 'SMA', 'Havells', 'Luminous']

  return (
    <section className="py-12 border-y border-[var(--border-color)] bg-[var(--bg-primary)] overflow-hidden">
      <div className="container-custom px-4 mb-6 text-center">
        <p className="text-[var(--text-muted)] text-sm uppercase tracking-widest font-medium">
          Trusted Brands We Install
        </p>
      </div>
      <div className="relative">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="flex gap-12 items-center whitespace-nowrap"
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-muted)] font-bold text-sm hover:text-[#FDB813] hover:border-[rgba(253,184,19,0.3)] transition-all"
            >
              {brand}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// Main Home Page
const Home: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Hero />
      <QuickStats />
      <Features />
      <HowItWorks />
      <ServicesPreview />
      <Testimonials />
      <Partners />
      <CTA />
    </motion.div>
  )
}

export default Home
