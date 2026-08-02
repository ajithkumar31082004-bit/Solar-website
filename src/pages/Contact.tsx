import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, MessageSquare, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '',
    service: 'residential', monthlyBill: '5000', message: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    toast.success('Thank you! Our solar expert will call you within 30 minutes.')
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.06)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Phone size={12} /> Contact Us
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white mb-4 leading-tight">
            Get in Touch with Our <span className="gradient-text-solar">Solar Experts</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Have questions about solar installation, government subsidies, or pricing? We are available 24/7.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="glass-card p-8 lg:p-10">
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-6">
                Request a Free Solar Quote
              </h2>

              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#10B981]/20 text-[#10B981] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-[var(--text-primary)]">Request Received!</h3>
                  <p className="text-[var(--text-secondary)] text-sm max-w-sm mx-auto">
                    Our solar consultant will evaluate your rooftop and call you at <strong className="text-[#FDB813]">{form.phone}</strong> within 30 minutes.
                  </p>
                  <Button variant="glass" size="md" onClick={() => setSubmitted(false)}>
                    Submit Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Full Name</label>
                      <input
                        type="text" required placeholder="John Doe"
                        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                        className="input-premium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Phone Number</label>
                      <input
                        type="tel" required placeholder="+91 98765 43210"
                        value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                        className="input-premium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Email Address</label>
                      <input
                        type="email" required placeholder="john@example.com"
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                        className="input-premium"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">City / Location</label>
                      <input
                        type="text" required placeholder="e.g. Mumbai"
                        value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                        className="input-premium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Interest Category</label>
                      <select
                        value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                        className="input-premium"
                      >
                        <option value="residential">Residential Solar</option>
                        <option value="commercial">Commercial Solar</option>
                        <option value="industrial">Industrial Solar</option>
                        <option value="government">Government / Institution</option>
                        <option value="maintenance">Maintenance / AMC</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Monthly Bill (₹)</label>
                      <input
                        type="number" placeholder="5000"
                        value={form.monthlyBill} onChange={e => setForm({ ...form, monthlyBill: e.target.value })}
                        className="input-premium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Message (Optional)</label>
                    <textarea
                      rows={3} placeholder="Tell us about your rooftop area or specific requirements..."
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                      className="input-premium"
                    />
                  </div>

                  <Button variant="solar" size="lg" fullWidth leftIcon={<Send size={18} />}>
                    Get Instant Free Quote
                  </Button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#FDB813]/10 text-[#FDB813]">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)] text-lg mb-1">Call Toll-Free</h3>
                    <p className="text-xl font-display font-black text-[#FDB813]">+91 1800-123-4567</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">Available 24/7 for support & sales</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)] text-lg mb-1">Email Us</h3>
                    <p className="text-base font-bold text-[var(--text-primary)]">hello@solartech.ai</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1">We respond within 2 hours</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#10B981]/10 text-[#10B981]">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-[var(--text-primary)] text-lg mb-1">Headquarters</h3>
                    <p className="text-sm text-[var(--text-secondary)]">SolarTech Tower, Bandra Kurla Complex, Mumbai, MH 400051</p>
                  </div>
                </div>
              </div>

              {/* Live Status box */}
              <div className="glass-card p-6 border border-[#10B981]/30 bg-[#10B981]/5">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-[#10B981] animate-ping" />
                  <span className="font-bold text-sm text-[var(--text-primary)]">Live Support Online</span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] mt-2">
                  14 solar engineers currently available in your region.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default Contact
