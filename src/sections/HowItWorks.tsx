import React from 'react'
import { motion } from 'framer-motion'
import { Phone, Calculator, Cpu, Zap, CheckCircle } from 'lucide-react'
import { useScrollAnimation, fadeInUp, staggerChildren } from '@/hooks/useScrollAnimation'

const steps = [
  {
    num: '01',
    Icon: Phone,
    title: 'Free Consultation',
    description: 'Talk to our solar expert. We assess your energy needs, roof condition, and budget to design the perfect system.',
    color: '#FDB813',
    duration: '30 min',
  },
  {
    num: '02',
    Icon: Calculator,
    title: 'Custom Proposal',
    description: 'Receive a detailed proposal with system design, cost breakdown, subsidy calculation, and ROI analysis.',
    color: '#2563EB',
    duration: '24 hrs',
  },
  {
    num: '03',
    Icon: Cpu,
    title: 'AI-Optimized Design',
    description: 'Our AI engine designs the optimal panel layout, inverter sizing, and battery configuration for your roof.',
    color: '#10B981',
    duration: '48 hrs',
  },
  {
    num: '04',
    Icon: Zap,
    title: 'Professional Installation',
    description: 'Certified technicians install your system with precision. Typically completed in 1-3 days with zero hassle.',
    color: '#FF8C42',
    duration: '1-3 days',
  },
  {
    num: '05',
    Icon: CheckCircle,
    title: 'Go Live & Monitor',
    description: 'Your system goes live! Monitor real-time production, savings, and performance from your dashboard anytime.',
    color: '#7C3AED',
    duration: 'Lifetime',
  },
]

const HowItWorks: React.FC = () => {
  const { ref, controls } = useScrollAnimation(0.05)

  return (
    <section className="section-padding relative overflow-hidden bg-[var(--bg-secondary)]">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#FDB813]/3 blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#2563EB]/3 blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="container-custom relative">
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
              <Zap size={12} /> Simple Process
            </span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-section-title text-[var(--text-primary)] mb-4">
            How It <span className="gradient-text-solar">Works</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-[var(--text-secondary)] max-w-xl mx-auto">
            Going solar has never been easier. From consultation to installation, we handle everything in 5 simple steps.
          </motion.p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute top-16 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[rgba(253,184,19,0.3)] to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step Number Circle */}
                <div className="relative mb-6">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="relative w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:shadow-lg"
                    style={{
                      background: `${step.color}15`,
                      border: `1.5px solid ${step.color}30`,
                      color: step.color,
                    }}
                  >
                    <step.Icon size={24} />
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-black text-white"
                      style={{ background: step.color }}
                    >
                      {parseInt(step.num)}
                    </div>
                  </motion.div>
                </div>

                {/* Duration badge */}
                <span
                  className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full mb-3"
                  style={{ background: `${step.color}15`, color: step.color }}
                >
                  {step.duration}
                </span>

                <h3 className="font-bold text-[var(--text-primary)] mb-2">{step.title}</h3>
                <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
