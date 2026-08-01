import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const CTA: React.FC = () => {
  return (
    <section className="section-padding relative overflow-hidden bg-[var(--bg-primary)]">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="relative rounded-[32px] overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
          }}
        >
          {/* Background gradient orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-[#FDB813]/10 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full bg-[#2563EB]/10 blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(253,184,19,0.05)_0%,transparent_60%)]" />

          {/* Animated border */}
          <div className="absolute inset-0 rounded-[32px] border border-white/10" />

          {/* Content */}
          <div className="relative z-10 py-20 px-8 sm:px-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FDB813]/10 border border-[#FDB813]/20 text-[#FDB813] text-xs font-bold tracking-wider uppercase mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FDB813] animate-pulse" />
              Limited Time Offer — ₹50,000 Installation Discount
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl sm:text-5xl font-display font-bold text-white mb-6 leading-tight"
            >
              Start Saving with Solar{' '}
              <span className="gradient-text-solar">Today</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-white/60 text-lg max-w-xl mx-auto mb-10"
            >
              Join 10,000+ homes and businesses powered by clean solar energy. Get your free assessment and custom proposal today — no obligations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/contact"
                className="btn-solar flex items-center gap-2 text-base px-8 py-4 rounded-2xl"
              >
                <Zap size={20} fill="currentColor" />
                Get Free Quote Now
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/savings-calculator"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all text-base font-semibold"
              >
                Calculate My Savings
              </Link>
            </motion.div>

            {/* Trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-6 mt-10 text-white/30 text-xs"
            >
              {['No Hidden Fees', 'Zero Down Payment Options', 'Government Subsidy Assistance', '25 Year Warranty', 'Pan India Service'].map(t => (
                <div key={t} className="flex items-center gap-1.5">
                  <div className="w-1 h-1 rounded-full bg-[#10B981]" />
                  {t}
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CTA
