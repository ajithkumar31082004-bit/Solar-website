import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote, Zap } from 'lucide-react'
import { useScrollAnimation, fadeInUp, staggerChildren } from '@/hooks/useScrollAnimation'

const testimonials = [
  {
    id: 1,
    name: 'Rajesh Kumar',
    role: 'Factory Owner',
    company: 'Kumar Steel Works',
    city: 'Pune, Maharashtra',
    avatar: 'RK',
    rating: 5,
    text: "SolarTech transformed our factory's energy costs. We reduced our monthly electricity bill from ₹4.5 lakh to just ₹40,000. The AI monitoring caught a panel issue before it became a problem. Incredible ROI in just 18 months!",
    savings: '₹51 Lakh/Year',
    capacity: '250 kW System',
    color: '#FDB813',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    role: 'Homeowner',
    company: 'Residential Customer',
    city: 'Bengaluru, Karnataka',
    avatar: 'PS',
    rating: 5,
    text: "The AI recommendation was spot-on. They suggested the perfect 6kW system for our 3BHK and we're now generating excess power we sell back to the grid. The app makes monitoring so easy! Best investment we've made.",
    savings: '₹1.2 Lakh/Year',
    capacity: '6 kW System',
    color: '#2563EB',
  },
  {
    id: 3,
    name: 'Dr. Anand Mehta',
    role: 'Hospital Administrator',
    company: 'Mehta Multi-specialty Hospital',
    city: 'Ahmedabad, Gujarat',
    avatar: 'AM',
    rating: 5,
    text: "For a hospital, uninterrupted power is life or death. SolarTech's hybrid system with battery backup has been flawless. The 24/7 monitoring gives us complete peace of mind. Their support team is exceptionally responsive.",
    savings: '₹85 Lakh/Year',
    capacity: '500 kW System',
    color: '#10B981',
  },
  {
    id: 4,
    name: 'Sunita Patel',
    role: 'School Principal',
    company: 'Sunrise Public School',
    city: 'Surat, Gujarat',
    avatar: 'SP',
    rating: 5,
    text: "We installed 80kW for our school and the process was seamless. Kids are excited to learn about solar energy in real-time from the dashboard. We received ₹28 lakh in government subsidy too! Highly recommend SolarTech.",
    savings: '₹22 Lakh/Year',
    capacity: '80 kW System',
    color: '#FF8C42',
  },
  {
    id: 5,
    name: 'Vikram Singh',
    role: 'CEO',
    company: 'Singh Agro Industries',
    city: 'Jaipur, Rajasthan',
    avatar: 'VS',
    rating: 5,
    text: "Agriculture-sector subsidy combined with SolarTech's system design reduced our water pump electricity costs to zero. The daytime generation perfectly matches our irrigation schedule. Game-changer for Indian farmers!",
    savings: '₹35 Lakh/Year',
    capacity: '150 kW System',
    color: '#7C3AED',
  },
]

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { ref, controls } = useScrollAnimation(0.05)

  const next = () => setCurrentIndex((i) => (i + 1) % testimonials.length)
  const prev = () => setCurrentIndex((i) => (i - 1 + testimonials.length) % testimonials.length)

  const current = testimonials[currentIndex]

  return (
    <section className="section-padding bg-[#0A0F1E] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(253,184,19,0.03)_0%,transparent_70%)]" />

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
              <Star size={12} /> Customer Stories
            </span>
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-section-title text-white mb-4">
            Trusted by <span className="gradient-text-solar">10,000+</span> Happy Customers
          </motion.h2>
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} className="text-[#FDB813]" fill="#FDB813" />
            ))}
            <span className="text-white/60 text-sm ml-2">4.9/5 Average Rating • 10,000+ Reviews</span>
          </motion.div>
        </motion.div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 50, scale: 0.97 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -50, scale: 0.97 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="glass-card p-8 sm:p-12 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 right-8 opacity-10">
                <Quote size={80} className="text-[#FDB813]" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-[#FDB813]" fill="#FDB813" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/80 text-lg leading-relaxed mb-8 relative z-10">
                "{current.text}"
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap gap-4 mb-8">
                <div
                  className="px-4 py-2.5 rounded-xl text-sm font-bold"
                  style={{ background: `${current.color}20`, color: current.color, border: `1px solid ${current.color}30` }}
                >
                  Savings: {current.savings}
                </div>
                <div className="px-4 py-2.5 rounded-xl text-sm font-semibold bg-white/5 text-white/60 border border-white/10">
                  {current.capacity}
                </div>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white"
                  style={{ background: `linear-gradient(135deg, ${current.color}, ${current.color}88)` }}
                >
                  {current.avatar}
                </div>
                <div>
                  <div className="font-bold text-white">{current.name}</div>
                  <div className="text-white/60 text-sm">{current.role} · {current.company}</div>
                  <div className="text-[#FDB813]/70 text-xs mt-0.5">{current.city}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-8">
            {/* Dot indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className="transition-all duration-300"
                >
                  <div
                    className="h-2 rounded-full transition-all duration-300"
                    style={{
                      width: i === currentIndex ? '24px' : '8px',
                      background: i === currentIndex ? '#FDB813' : 'rgba(255,255,255,0.2)',
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Arrows */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={prev}
                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-[#FDB813] hover:border-[rgba(253,184,19,0.3)] flex items-center justify-center transition-all"
              >
                <ChevronLeft size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={next}
                className="w-11 h-11 rounded-xl bg-[#FDB813]/10 border border-[rgba(253,184,19,0.3)] text-[#FDB813] flex items-center justify-center hover:bg-[#FDB813]/20 transition-all"
              >
                <ChevronRight size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
