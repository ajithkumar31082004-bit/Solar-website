import React from 'react'
import { motion } from 'framer-motion'
import { Zap, BarChart3, Cpu, Shield, Smartphone, Globe, ArrowRight } from 'lucide-react'
import { useScrollAnimation, fadeInUp, staggerChildren, scaleIn } from '@/hooks/useScrollAnimation'
import TiltCard from '@/components/ui/TiltCard'

const features = [
  {
    Icon: Cpu,
    title: 'AI-Powered Monitoring',
    description: 'Real-time AI analysis detects performance anomalies before they become costly problems. Predictive maintenance at its finest.',
    color: '#FDB813',
    gradient: 'from-[#FDB813]/10 to-[#FF8C42]/5',
  },
  {
    Icon: BarChart3,
    title: 'Advanced Analytics',
    description: 'Comprehensive dashboards with energy production data, savings metrics, and ROI tracking in one beautiful interface.',
    color: '#2563EB',
    gradient: 'from-[#2563EB]/10 to-[#7C3AED]/5',
  },
  {
    Icon: Zap,
    title: 'Smart Optimization',
    description: 'AI algorithms automatically optimize energy distribution, grid export timing, and consumption patterns for maximum savings.',
    color: '#10B981',
    gradient: 'from-[#10B981]/10 to-[#059669]/5',
  },
  {
    Icon: Shield,
    title: 'Enterprise Security',
    description: 'Bank-grade encryption, role-based access control, and compliance with IEC standards. Your data is always protected.',
    color: '#FF8C42',
    gradient: 'from-[#FF8C42]/10 to-[#EF4444]/5',
  },
  {
    Icon: Smartphone,
    title: 'Mobile-First Platform',
    description: 'Monitor your solar installation from anywhere with our PWA mobile app. Real-time alerts and complete control in your pocket.',
    color: '#7C3AED',
    gradient: 'from-[#7C3AED]/10 to-[#4F46E5]/5',
  },
  {
    Icon: Globe,
    title: 'Pan-India Coverage',
    description: 'Network of 2,000+ certified technicians across 28 states. Installation and maintenance within 48 hours, guaranteed.',
    color: '#06B6D4',
    gradient: 'from-[#06B6D4]/10 to-[#0284C7]/5',
  },
]

const Features: React.FC = () => {
  const { ref, controls } = useScrollAnimation(0.05)

  return (
    <section className="section-padding bg-[var(--bg-primary)]">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={staggerChildren}
          className="text-center mb-16"
        >
          <motion.div variants={fadeInUp} className="flex justify-center mb-4">
            <span className="section-label">
              <Zap size={12} /> Platform Features
            </span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-section-title text-[var(--text-primary)] mb-4">
            Everything You Need to{' '}
            <span className="gradient-text-solar">Go Solar Smart</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[var(--text-secondary)] max-w-2xl mx-auto text-lg">
            From installation to optimization, our AI-powered platform handles every aspect of your solar journey with enterprise-grade precision.
          </motion.p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <TiltCard key={feature.title} glowColor={`${feature.color}40`} intensity={8}>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.5, delay: i * 0.08 },
                  },
                }}
                className={`glass-card p-7 h-full bg-gradient-to-br ${feature.gradient} group`}
              >
                {/* Icon */}
                <div
                  className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: `${feature.color}15`,
                    color: feature.color,
                    boxShadow: `0 4px 20px ${feature.color}20`,
                  }}
                >
                  {feature.Icon ? <feature.Icon size={28} /> : null}
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                  {feature.description}
                </p>

                {/* Learn more */}
                <div
                  className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
                  style={{ color: feature.color }}
                >
                  Learn more <ArrowRight size={14} />
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}, transparent)` }}
                />
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
