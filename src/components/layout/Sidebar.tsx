import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Zap, Box, Users, Wrench, FileText,
  DollarSign, BarChart3, Settings, Shield, ChevronLeft, LogOut, Menu, X
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

interface SidebarProps {
  role: 'customer' | 'admin'
}

const Sidebar: React.FC<SidebarProps> = ({ role }) => {
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)

  const customerLinks = [
    { label: 'Overview', href: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { label: 'My Installations', href: '/dashboard/installations', icon: <Zap size={18} /> },
    { label: 'Invoices', href: '/dashboard/invoices', icon: <FileText size={18} /> },
    { label: 'Payments', href: '/dashboard/payments', icon: <DollarSign size={18} /> },
    { label: 'Service Requests', href: '/dashboard/service-requests', icon: <Wrench size={18} /> },
  ]

  const adminLinks = [
    { label: 'Admin Home', href: '/admin', icon: <LayoutDashboard size={18} /> },
    { label: 'Analytics', href: '/admin/analytics', icon: <BarChart3 size={18} /> },
    { label: 'Products', href: '/admin/products', icon: <Box size={18} /> },
    { label: 'Customers', href: '/admin/customers', icon: <Users size={18} /> },
    { label: 'Technicians', href: '/admin/technicians', icon: <Wrench size={18} /> },
    { label: 'Reports', href: '/admin/reports', icon: <FileText size={18} /> },
  ]

  const links = role === 'admin' ? adminLinks : customerLinks

  const SidebarContent = () => (
    <>
      {/* Brand */}
      <div className="p-6 border-b border-white/10">
        <NavLink to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center">
            <Zap size={18} className="text-[#0F172A]" fill="#0F172A" />
          </div>
          <div>
            <div className="font-display font-bold text-white text-base">Solar<span className="text-[#FDB813]">Tech</span></div>
            <div className="text-[9px] tracking-[0.2em] text-white/40 uppercase font-mono">{role.toUpperCase()} PORTAL</div>
          </div>
        </NavLink>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.label}
            to={link.href}
            end={link.href === '/dashboard' || link.href === '/admin'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `
              flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
              ${isActive
                ? 'bg-[#FDB813] text-[#0F172A] font-bold shadow-md'
                : 'text-white/70 hover:text-white hover:bg-white/5'}
            `}
          >
            {link.icon}
            {link.label}
          </NavLink>
        ))}
      </nav>

      {/* User Footer */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <NavLink to="/" className="flex items-center gap-2 px-3 py-2 text-xs text-white/60 hover:text-white transition-colors">
          <ChevronLeft size={14} /> Back to Website
        </NavLink>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </>
  )

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 rounded-xl bg-[#0F172A] border border-white/10 flex items-center justify-center text-white shadow-lg"
        aria-label="Open sidebar"
      >
        <Menu size={20} />
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-64 bg-[#0F172A] border-r border-white/10 flex-col shrink-0 min-h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile overlay + drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="absolute left-0 top-0 bottom-0 w-72 bg-[#0F172A] border-r border-white/10 flex flex-col"
            >
              {/* Close button */}
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white"
              >
                <X size={16} />
              </button>
              <SidebarContent />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Sidebar
