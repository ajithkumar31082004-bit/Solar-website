import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail, Eye, EyeOff, Zap, ArrowRight, Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useAuth } from '@/context/AuthContext'
import toast from 'react-hot-toast'

const Login: React.FC = () => {
  const [email, setEmail] = useState('demo@solartech.ai')
  const [password, setPassword] = useState('password123')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Demo mock login
      await new Promise(r => setTimeout(r, 1000))
      // Mock call login context
      localStorage.setItem('solartech-token', 'demo-jwt-token-12345')
      toast.success('Successfully logged in!')
      navigate('/dashboard')
    } catch (err) {
      toast.error('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-[var(--bg-primary)] px-4 relative overflow-hidden">
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[#FDB813]/10 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[#2563EB]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md glass-card p-8 sm:p-10 relative z-10"
      >
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center">
              <Zap size={22} className="text-[#0F172A]" fill="#0F172A" />
            </div>
            <span className="font-display font-bold text-xl text-[var(--text-primary)]">
              Solar<span className="text-[#FDB813]">Tech</span>
            </span>
          </Link>
          <h1 className="text-2xl font-display font-bold text-[var(--text-primary)]">Welcome Back</h1>
          <p className="text-[var(--text-muted)] text-sm mt-1">Access your solar dashboard & energy telemetry</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-[var(--text-secondary)] mb-1.5 uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type="email" required value={email} onChange={e => setEmail(e.target.value)}
                className="input-premium pl-10"
                placeholder="name@company.com"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">Password</label>
              <a href="#" className="text-xs text-[#FDB813] hover:underline font-medium">Forgot?</a>
            </div>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
              <input
                type={showPassword ? 'text' : 'password'} required value={password} onChange={e => setPassword(e.target.value)}
                className="input-premium pl-10 pr-10"
                placeholder="••••••••"
              />
              <button
                type="button" onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-[var(--text-secondary)]">
              <input
                type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)}
                className="rounded text-[#FDB813] focus:ring-0"
              />
              Remember me on this device
            </label>
          </div>

          <Button variant="solar" size="lg" fullWidth isLoading={loading} rightIcon={<ArrowRight size={18} />}>
            Sign In to Dashboard
          </Button>

          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-[var(--border-color)]" /></div>
            <span className="relative bg-[var(--card-bg)] px-3 text-xs text-[var(--text-muted)] uppercase">Or continue with</span>
          </div>

          <button
            type="button"
            onClick={() => { localStorage.setItem('solartech-token', 'demo-jwt'); navigate('/dashboard'); }}
            className="w-full py-2.5 rounded-xl border border-[var(--border-color)] bg-[var(--bg-secondary)] hover:bg-[var(--bg-tertiary)] font-semibold text-xs flex items-center justify-center gap-2 text-[var(--text-primary)] transition-all"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
            Sign in with Google
          </button>
        </form>

        <p className="text-center text-xs text-[var(--text-muted)] mt-8">
          Don't have an account?{' '}
          <Link to="/register" className="text-[#FDB813] font-bold hover:underline">
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default Login
