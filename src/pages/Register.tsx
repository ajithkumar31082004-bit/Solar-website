import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { User, Mail, Phone, Lock, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

const Register: React.FC = () => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
    role: 'customer', city: '',
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      if (!formData.name || !formData.email || !formData.phone) {
        toast.error('Please fill in all personal details')
        return
      }
      setStep(2)
    } else if (step === 2) {
      if (formData.password !== formData.confirmPassword) {
        toast.error('Passwords do not match')
        return
      }
      setLoading(true)
      setTimeout(() => {
        setLoading(false)
        localStorage.setItem('solartech-token', 'registered-demo-token')
        toast.success('Registration complete! Welcome to SolarTech.')
        navigate('/dashboard')
      }, 1200)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-[var(--bg-primary)] px-4 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#FDB813]/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#10B981]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg glass-card p-8 sm:p-10 relative z-10"
      >
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center">
              <Zap size={22} className="text-[#0F172A]" fill="#0F172A" />
            </div>
            <span className="font-display font-bold text-xl text-[var(--text-primary)]">
              Solar<span className="text-[#FDB813]">Tech</span>
            </span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)]">Create Your Account</h1>
          <p className="text-[var(--text-muted)] text-sm mt-1">Join 10,000+ smart energy producers</p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-8 px-6 relative">
          <div className="absolute top-1/2 left-12 right-12 h-0.5 bg-[var(--border-color)] -translate-y-1/2 z-0" />
          <div
            className="absolute top-1/2 left-12 h-0.5 bg-[#FDB813] -translate-y-1/2 z-0 transition-all duration-300"
            style={{ width: step === 1 ? '0%' : '100%' }}
          />

          {[
            { num: 1, label: 'Personal Info' },
            { num: 2, label: 'Security & Role' },
          ].map((s) => (
            <div key={s.num} className="relative z-10 flex flex-col items-center gap-1.5">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step >= s.num
                    ? 'bg-[#FDB813] text-[#0F172A]'
                    : 'bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-muted)]'
                }`}
              >
                {step > s.num ? <CheckCircle2 size={16} /> : s.num}
              </div>
              <span className="text-[11px] font-semibold text-[var(--text-muted)]">{s.label}</span>
            </div>
          ))}
        </div>

        <form onSubmit={handleNext} className="space-y-4">
          {step === 1 ? (
            <>
              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="input-premium pl-10" placeholder="Anand Sharma"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="input-premium pl-10" placeholder="anand@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="tel" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="input-premium pl-10" placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">City / State</label>
                <input
                  type="text" required value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })}
                  className="input-premium" placeholder="Mumbai, Maharashtra"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Account Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'customer', label: 'Homeowner / Business' },
                    { id: 'technician', label: 'Solar Technician' },
                  ].map(r => (
                    <button
                      key={r.id} type="button"
                      onClick={() => setFormData({ ...formData, role: r.id })}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all ${
                        formData.role === r.id
                          ? 'border-[#FDB813] bg-[#FDB813]/10 text-[#FDB813]'
                          : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="password" required value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })}
                    className="input-premium pl-10" placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1 uppercase tracking-wider">Confirm Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
                  <input
                    type="password" required value={formData.confirmPassword} onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                    className="input-premium pl-10" placeholder="••••••••"
                  />
                </div>
              </div>
            </>
          )}

          <div className="pt-4 flex gap-3">
            {step === 2 && (
              <Button type="button" variant="glass" size="lg" onClick={() => setStep(1)}>
                Back
              </Button>
            )}
            <Button variant="solar" size="lg" fullWidth isLoading={loading} rightIcon={<ArrowRight size={18} />}>
              {step === 1 ? 'Continue to Security' : 'Complete Registration'}
            </Button>
          </div>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)] mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-[#FDB813] font-bold hover:underline">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default Register
