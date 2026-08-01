import React from 'react'
import { motion } from 'framer-motion'
import { Award, Target, Eye, Shield, Users, CheckCircle, Zap, ArrowRight, Heart } from 'lucide-react'
import TiltCard from '@/components/ui/TiltCard'
import Button from '@/components/ui/Button'
import { Link } from 'react-router-dom'

const timeline = [
  { year: '1999', title: 'Company Founded', desc: 'SolarTech started operations in Mumbai with a mission to bring clean renewable energy to Indian homes.' },
  { year: '2008', title: '100 MW Installed', desc: 'Crossed major milestone of 100 MW cumulative installed capacity across 5 states.' },
  { year: '2015', title: 'Government Partnership', desc: 'Partnered with MNRE for large-scale rural electrification and agricultural solar pumps.' },
  { year: '2020', title: 'AI Monitoring Platform', desc: 'Launched India\'s first AI-powered predictive solar monitoring SaaS platform.' },
  { year: '2024', title: '10,000+ Customers', desc: 'Crossed 10,000+ satisfied residential and commercial installations pan-India.' },
]

const values = [
  { icon: <Zap size={24} />, title: 'Innovation First', desc: 'Leveraging AI, IoT, and advanced WebGL monitoring for ultimate efficiency.', color: '#FDB813' },
  { icon: <Shield size={24} />, title: 'Uncompromising Quality', desc: 'Tier-1 components, certified technicians, and rigorous quality testing.', color: '#2563EB' },
  { icon: <Heart size={24} />, title: 'Customer Obsession', desc: '24/7 dedicated support and transparent pricing with zero hidden fees.', color: '#10B981' },
  { icon: <Award size={24} />, title: 'Sustainability', desc: 'Committed to accelerating India\'s transition to 100% clean green energy.', color: '#FF8C42' },
]

const About: React.FC = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.08)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Users size={12} /> About SolarTech
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-page-hero text-white mb-5">
            Pioneering Renewable Energy <span className="gradient-text-solar">Since 1999</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
            We are on a mission to democratize clean energy using artificial intelligence and state-of-the-art solar technology.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <TiltCard glowColor="rgba(253,184,19,0.3)" intensity={8}>
              <div className="glass-card p-10 h-full">
                <div className="p-3 rounded-2xl bg-[#FDB813]/10 text-[#FDB813] inline-flex mb-6">
                  <Target size={28} />
                </div>
                <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-4">Our Mission</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed text-base">
                  To empower 1,000,000+ Indian households and businesses with intelligent, affordable, and high-efficiency solar energy systems by 2030, drastically reducing carbon emissions and electricity bills.
                </p>
              </div>
            </TiltCard>

            <TiltCard glowColor="rgba(37,99,235,0.3)" intensity={8}>
              <div className="glass-card p-10 h-full">
                <div className="p-3 rounded-2xl bg-[#2563EB]/10 text-[#2563EB] inline-flex mb-6">
                  <Eye size={28} />
                </div>
                <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-4">Our Vision</h2>
                <p className="text-[var(--text-secondary)] leading-relaxed text-base">
                  To be the global benchmark for AI-integrated solar energy management — creating a zero-carbon future where every rooftop becomes an autonomous clean power generation node.
                </p>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-[var(--bg-secondary)]">
        <div className="container-custom px-4">
          <div className="text-center mb-16">
            <span className="section-label mb-4 inline-flex"><Zap size={12} /> Our Journey</span>
            <h2 className="text-section-title text-[var(--text-primary)] mt-3">
              Milestones that <span className="gradient-text-solar">Define Us</span>
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FDB813] via-[#2563EB] to-[#10B981] -translate-x-1/2" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`flex flex-col md:flex-row items-center ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="w-full md:w-1/2 p-4">
                    <div className="glass-card p-6">
                      <span className="text-[#FDB813] font-display font-black text-xl mb-1 block">{item.year}</span>
                      <h3 className="font-bold text-[var(--text-primary)] text-lg mb-2">{item.title}</h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="text-center mb-12">
            <h2 className="text-section-title text-[var(--text-primary)]">
              Our Core <span className="gradient-text-solar">Values</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <TiltCard key={v.title} glowColor={`${v.color}40`} intensity={8}>
                <div className="glass-card p-6 h-full text-center">
                  <div className="p-3 rounded-xl inline-flex mb-4" style={{ background: `${v.color}15`, color: v.color }}>
                    {v.icon}
                  </div>
                  <h3 className="font-bold text-[var(--text-primary)] mb-2">{v.title}</h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{v.desc}</p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="section-padding bg-[#0F172A] text-white">
        <div className="container-custom px-4 max-w-4xl">
          <div className="glass-card p-10 lg:p-14 relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center text-4xl font-black text-[#0F172A] shrink-0">
                AK
              </div>
              <div>
                <p className="text-white/80 italic text-lg leading-relaxed mb-6">
                  "At SolarTech, we believe clean energy shouldn't be a privilege — it's the future of our nation. By pairing state-of-the-art solar technology with artificial intelligence, we make renewable energy smarter, more reliable, and accessible to everyone."
                </p>
                <div className="font-bold text-white text-lg">Anand K. Sharma</div>
                <div className="text-[#FDB813] text-sm font-medium">Founder & CEO, SolarTech</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default About
