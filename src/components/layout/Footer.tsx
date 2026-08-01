import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Zap, Mail, Phone, MapPin, ArrowRight, Shield, Award,
  Globe, MessageCircle, Share2, Play, ExternalLink
} from 'lucide-react'
import { useScrollAnimation, fadeInUp, staggerChildren } from '@/hooks/useScrollAnimation'

const footerLinks = {
  products: [
    { label: 'Solar Panels', href: '/products?category=solar-panel' },
    { label: 'Inverters', href: '/products?category=inverter' },
    { label: 'Batteries', href: '/products?category=battery' },
    { label: 'Complete Systems', href: '/products?category=complete-system' },
    { label: 'Accessories', href: '/products?category=accessories' },
  ],
  services: [
    { label: 'Residential Solar', href: '/services#residential' },
    { label: 'Commercial Projects', href: '/services#commercial' },
    { label: 'Industrial Solar', href: '/services#industrial' },
    { label: 'Government Projects', href: '/services#government' },
    { label: 'Maintenance & AMC', href: '/services#maintenance' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Careers', href: '/careers' },
    { label: 'Contact', href: '/contact' },
  ],
  tools: [
    { label: 'EMI Calculator', href: '/emi-calculator' },
    { label: 'Savings Calculator', href: '/savings-calculator' },
    { label: 'AI Recommendation', href: '/ai-recommendation' },
    { label: 'Customer Portal', href: '/dashboard' },
  ],
}

const socials = [
  { icon: <Globe size={18} />, href: '#', label: 'Facebook' },
  { icon: <MessageCircle size={18} />, href: '#', label: 'Twitter' },
  { icon: <Share2 size={18} />, href: '#', label: 'Instagram' },
  { icon: <ExternalLink size={18} />, href: '#', label: 'LinkedIn' },
  { icon: <Play size={18} />, href: '#', label: 'YouTube' },
]

const awards = [
  'Best Solar Company 2024',
  'ISO 9001:2015 Certified',
  'MNRE Approved',
  'Green Energy Award',
]

const Footer: React.FC = () => {
  const { ref, controls } = useScrollAnimation(0.05)

  return (
    <footer className="relative overflow-hidden bg-[#0A0F1E] text-white">
      {/* Top gradient divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FDB813] to-transparent opacity-30" />

      {/* Glow accents */}
      <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full bg-[#FDB813]/5 blur-3xl" />
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-[#2563EB]/5 blur-3xl" />

      {/* Newsletter Section */}
      <div className="border-b border-white/5">
        <div className="container-custom section-padding py-16">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerChildren}
            className="flex flex-col lg:flex-row items-center justify-between gap-8"
          >
            <motion.div variants={fadeInUp} className="text-center lg:text-left">
              <h3 className="text-2xl font-display font-bold mb-2">
                Stay <span className="gradient-text-solar">Powered Up</span>
              </h3>
              <p className="text-white/60 text-sm max-w-md">
                Get the latest updates on solar technology, government subsidies, and energy savings delivered to your inbox.
              </p>
            </motion.div>
            <motion.form
              variants={fadeInUp}
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row gap-3 w-full max-w-md"
            >
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-[#FDB813] transition-colors text-sm"
              />
              <button type="submit" className="btn-solar whitespace-nowrap flex items-center gap-2">
                Subscribe <ArrowRight size={16} />
              </button>
            </motion.form>
          </motion.div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-custom px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FDB813, #FF8C42)' }}>
                <Zap size={22} className="text-[#0F172A]" fill="#0F172A" />
              </div>
              <div>
                <div className="font-display font-bold text-xl">Solar<span className="text-[#FDB813]">Tech</span></div>
                <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase font-mono">AI Powered</div>
              </div>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Enterprise-grade AI-powered solar energy management. Transforming how India harnesses renewable energy since 1999.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 mb-6">
              {[
                { icon: <Phone size={14} />, text: '+91 1800-123-4567' },
                { icon: <Mail size={14} />, text: 'hello@solartech.ai' },
                { icon: <MapPin size={14} />, text: 'Mumbai, Maharashtra, India' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2.5 text-sm text-white/50 hover:text-[#FDB813] transition-colors">
                  <span className="text-[#FDB813]/60">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-white/40 hover:text-[#FDB813] bg-white/5 hover:bg-[rgba(253,184,19,0.1)] border border-white/5 hover:border-[rgba(253,184,19,0.2)] transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white/90 font-semibold text-sm uppercase tracking-wider mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/50 hover:text-[#FDB813] text-sm transition-colors duration-200 flex items-center gap-1 group"
                    >
                      <span className="w-0 group-hover:w-3 overflow-hidden transition-all duration-200">
                        <ArrowRight size={12} />
                      </span>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Awards */}
        <div className="mt-16 pt-8 border-t border-white/5">
          <div className="flex flex-wrap gap-3 mb-8">
            {awards.map((award) => (
              <div key={award} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <Award size={12} className="text-[#FDB813]" />
                <span className="text-white/60 text-xs">{award}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              © 2024 SolarTech Inc. All rights reserved. Made with ☀️ in India
            </p>
            <div className="flex items-center gap-6">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Sitemap'].map((link) => (
                <a key={link} href="#" className="text-white/30 hover:text-white/70 text-xs transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
