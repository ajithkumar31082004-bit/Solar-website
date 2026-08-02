import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  Home, Building2, Factory, Landmark, Wrench, Zap,
  CheckCircle, ArrowRight, Star, Shield, Clock, Headphones
} from 'lucide-react'
import { useScrollAnimation, fadeInUp, staggerChildren } from '@/hooks/useScrollAnimation'
import TiltCard from '@/components/ui/TiltCard'

const services = [
  {
    id: 'residential',
    Icon: Home,
    title: 'Residential Solar',
    subtitle: 'For Homes & Apartments',
    description: 'Transform your home with smart solar energy. We design and install customized solar systems from 1kW to 20kW with battery backup, net metering, and AI monitoring to maximize your savings.',
    features: [
      'Custom design for your roof',
      'Battery backup for power cuts',
      'Net metering & grid export',
      'Government subsidy assistance',
      'EMI from ₹2,500/month',
      '25-year panel warranty',
    ],
    startingPrice: '₹89,999',
    savings: 'Save ₹1.2L/Year',
    color: '#FDB813',
    gradient: 'from-[#FDB813]/10 to-transparent',
    image: '🏠',
    badge: 'Most Popular',
  },
  {
    id: 'commercial',
    Icon: Building2,
    title: 'Commercial Solar',
    subtitle: 'Offices, Malls & Complexes',
    description: 'Reduce operational costs significantly for your commercial establishment. Our commercial solar solutions range from 20kW to 500kW with advanced monitoring and automated reporting.',
    features: [
      'Load analysis & optimization',
      'Peak demand reduction',
      'RESCO & PPA models',
      'Tax benefits (80% depreciation)',
      'Carbon credit generation',
      'Online energy management',
    ],
    startingPrice: '₹5,99,999',
    savings: 'Save ₹8L+/Year',
    color: '#2563EB',
    gradient: 'from-[#2563EB]/10 to-transparent',
    image: '🏢',
    badge: 'High ROI',
  },
  {
    id: 'industrial',
    Icon: Factory,
    title: 'Industrial Solar',
    subtitle: 'Factories & Manufacturing',
    description: 'Enterprise-grade solar solutions for large-scale industrial facilities. We install MW-scale systems with dedicated energy management, SCADA integration, and 24/7 remote monitoring.',
    features: [
      'MW-scale installations',
      'SCADA integration',
      'HT panel connection',
      'Group captive structures',
      'Third-party power purchase',
      'Dedicated project manager',
    ],
    startingPrice: 'Custom Pricing',
    savings: 'Save ₹50L+/Year',
    color: '#10B981',
    gradient: 'from-[#10B981]/10 to-transparent',
    image: '🏭',
    badge: 'Enterprise',
  },
  {
    id: 'government',
    Icon: Landmark,
    title: 'Government Projects',
    subtitle: 'PSU, Schools & Hospitals',
    description: 'Specialized solar turnkey projects for government institutions. We handle DPR, tender support, MNRE coordination, subsidy paperwork, and complete project documentation.',
    features: [
      'DPR & tender preparation',
      'MNRE subsidy coordination',
      'PM-KUSUM scheme expert',
      'Complete documentation',
      'Commissioning & handover',
      'O&M for 5-25 years',
    ],
    startingPrice: 'Tender Based',
    savings: 'Up to 90% Subsidy',
    color: '#FF8C42',
    gradient: 'from-[#FF8C42]/10 to-transparent',
    image: '🏛️',
    badge: 'Subsidy Available',
  },
  {
    id: 'maintenance',
    Icon: Wrench,
    title: 'Maintenance & AMC',
    subtitle: 'Keep Your System Peak Performing',
    description: 'Protect your solar investment with our comprehensive Annual Maintenance Contract. AI-powered remote monitoring detects issues before they cause downtime, with certified technician visits.',
    features: [
      'Quarterly preventive maintenance',
      '24/7 AI remote monitoring',
      'Panel cleaning & inspection',
      'Inverter health check',
      'Performance report',
      'Emergency response within 4hrs',
    ],
    startingPrice: '₹2,999/Year',
    savings: '99.5% Uptime',
    color: '#7C3AED',
    gradient: 'from-[#7C3AED]/10 to-transparent',
    image: '🔧',
    badge: 'Must Have',
  },
]

const Services: React.FC = () => {
  const { ref, controls } = useScrollAnimation(0.05)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Hero */}
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.08)_0%,transparent_60%)]" />
        <div className="container-custom px-4 relative text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Zap size={12} /> Our Services
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-page-hero text-white mb-5">
            Solar Solutions for <span className="gradient-text-solar">Every Scale</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg">
            From a single rooftop to an entire industrial campus — SolarTech delivers end-to-end solar solutions with cutting-edge technology and unmatched service.
          </motion.p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom space-y-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className={`glass-card p-8 lg:p-12 bg-gradient-to-br ${service.gradient}`}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  {/* Left */}
                  <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="p-4 rounded-2xl flex-shrink-0"
                        style={{ background: `${service.color}15`, color: service.color }}
                      >
                        <service.Icon size={32} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h2 className="text-2xl font-display font-bold text-[var(--text-primary)]">
                            {service.title}
                          </h2>
                          <span
                            className="text-xs font-bold px-2.5 py-1 rounded-full"
                            style={{ background: `${service.color}15`, color: service.color }}
                          >
                            {service.badge}
                          </span>
                        </div>
                        <p className="text-[var(--text-muted)] text-sm">{service.subtitle}</p>
                      </div>
                    </div>
                    <p className="text-[var(--text-secondary)] leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                      {service.features.map((f) => (
                        <div key={f} className="flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
                          <CheckCircle size={15} style={{ color: service.color }} />
                          {f}
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4">
                      <Link to="/contact" className="btn-solar flex items-center gap-2">
                        Get Quote <ArrowRight size={16} />
                      </Link>
                      <a
                        href={`#${service.id}`}
                        onClick={(e) => {
                          e.preventDefault()
                          document.getElementById(service.id)?.scrollIntoView({ behavior: 'smooth' })
                        }}
                        className="flex items-center gap-2 text-sm font-semibold cursor-pointer"
                        style={{ color: service.color }}
                      >
                        Learn more <ArrowRight size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Right – Stats Card */}
                  <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                    <div
                      className="rounded-3xl p-8 text-center relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}15, ${service.color}05)`,
                        border: `1px solid ${service.color}20`,
                      }}
                    >
                      <div className="text-7xl mb-4">{service.image}</div>
                      <div className="text-4xl font-display font-black mb-1" style={{ color: service.color }}>
                        {service.startingPrice}
                      </div>
                      <p className="text-[var(--text-muted)] text-sm mb-4">Starting Price</p>
                      <div
                        className="inline-block px-5 py-2.5 rounded-xl font-bold text-sm"
                        style={{ background: `${service.color}20`, color: service.color }}
                      >
                        🌟 {service.savings}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom text-center">
          <h2 className="text-section-title text-[var(--text-primary)] mb-12">
            Why <span className="gradient-text-solar">10,000+</span> Customers Choose Us
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { Icon: Star, stat: '4.9★', label: 'Customer Rating', color: '#FDB813' },
              { Icon: Shield, stat: '25 Yrs', label: 'Panel Warranty', color: '#2563EB' },
              { Icon: Clock, stat: '48 Hrs', label: 'Installation Time', color: '#10B981' },
              { Icon: Headphones, stat: '24/7', label: 'Support Available', color: '#FF8C42' },
            ].map((item) => (
              <TiltCard key={item.label} glowColor={`${item.color}40`} intensity={8}>
                <div className="glass-card p-6 text-center">
                  <div
                    className="inline-flex p-3 rounded-2xl mb-4"
                    style={{ background: `${item.color}15`, color: item.color }}
                  >
                    <item.Icon size={24} />
                  </div>
                  <div className="text-3xl font-display font-black mb-1" style={{ color: item.color }}>
                    {item.stat}
                  </div>
                  <p className="text-[var(--text-secondary)] text-sm">{item.label}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Services
