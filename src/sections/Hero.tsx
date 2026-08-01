import React, { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, ChevronDown, Zap, Shield, TrendingUp, Award } from 'lucide-react'
import { useInView } from 'react-intersection-observer'
import CountUp from 'react-countup'
import Button from '@/components/ui/Button'

const SolarScene = lazy(() => import('@/components/three/SolarScene'))

const stats = [
  { value: 10000, suffix: '+', label: 'Happy Customers', Icon: Award, color: '#FDB813' },
  { value: 500, suffix: ' MW', label: 'Installed Capacity', Icon: Zap, color: '#2563EB' },
  { value: 98, suffix: '%', label: 'Customer Satisfaction', Icon: Shield, color: '#10B981' },
  { value: 25, suffix: ' Yrs', label: 'Warranty', Icon: TrendingUp, color: '#FF8C42' },
]

const Hero: React.FC = () => {
  const [statsRef, statsInView] = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      {/* ── 3D Background ─────────────────────────────────────── */}
      <div className="absolute inset-0">
        {/* Gradient overlay on top of 3D */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 via-[#0F172A]/40 to-[#0F172A] z-10 pointer-events-none" />
        {/* Side gradients */}
        <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-[#0F172A]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#0F172A]/40 to-transparent z-10 pointer-events-none" />

        <Suspense fallback={
          <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] flex items-center justify-center">
            <div className="w-16 h-16 border-2 border-[#FDB813]/30 border-t-[#FDB813] rounded-full animate-spin" />
          </div>
        }>
          <SolarScene />
        </Suspense>
      </div>

      {/* ── Hero Content ──────────────────────────────────────── */}
      <div className="relative z-20 flex flex-col justify-center min-h-screen">
        <div className="container-custom px-4 sm:px-6 pt-24 pb-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#FDB813]/30 bg-[#FDB813]/10 text-[#FDB813] text-xs font-bold tracking-wider uppercase mb-8"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FDB813] animate-pulse" />
              AI-Powered Solar Platform • India's #1 Choice
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-hero text-white mb-6 leading-[1.05]"
            >
              Power Your{' '}
              <span className="relative">
                <span className="gradient-text-solar">Future</span>
                <motion.svg
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.9 }}
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path d="M2 8 Q50 2 100 8 Q150 14 198 8" stroke="#FDB813" strokeWidth="2.5" strokeLinecap="round" />
                </motion.svg>
              </span>{' '}
              with Smart Solar Energy
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="text-lg sm:text-xl text-white/70 mb-10 max-w-xl leading-relaxed"
            >
              Enterprise-grade AI-powered solar energy management platform. Monitor, optimize, and maximize your renewable energy investment with real-time insights.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4 mb-12"
            >
              <Button
                variant="solar"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
                glow
                onClick={() => window.location.href = '/contact'}
              >
                Get Free Quote
              </Button>
              <Button
                variant="glass"
                size="lg"
                rightIcon={<ArrowRight size={18} />}
                onClick={() => window.location.href = '/products'}
              >
                Explore Products
              </Button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group"
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 border border-white/20 group-hover:bg-[#FDB813]/20 group-hover:border-[#FDB813]/40 transition-all">
                  <Play size={16} className="ml-1 text-[#FDB813]" fill="#FDB813" />
                </div>
                <span className="text-sm font-medium">Watch Demo</span>
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap items-center gap-4 text-white/40 text-xs"
            >
              {['MNRE Approved', 'ISO 9001:2015', '25 Year Warranty', 'Pan India Service'].map((tag) => (
                <div key={tag} className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#FDB813]" />
                  {tag}
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── Scroll Indicator ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-[#FDB813]" />
          </motion.div>
        </motion.div>
      </div>

      {/* ── Stats Bar ─────────────────────────────────────────── */}
      <div ref={statsRef} className="relative z-20 bg-[#0F172A]/90 backdrop-blur-xl border-t border-white/5">
        <div className="container-custom px-4 sm:px-6 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center lg:items-start gap-2 text-center lg:text-left"
              >
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg" style={{ background: `${stat.color}20`, color: stat.color }}>
                    <stat.Icon size={20} />
                  </div>
                </div>
                <div className="text-3xl sm:text-4xl font-display font-bold" style={{ color: stat.color }}>
                  {statsInView ? (
                    <>
                      <CountUp
                        start={0}
                        end={stat.value}
                        duration={2.5}
                        delay={i * 0.15}
                        separator=","
                      />
                      {stat.suffix}
                    </>
                  ) : '0'}
                </div>
                <p className="text-white/50 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
