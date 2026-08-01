import React, { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sun, Moon, Menu, X, ChevronDown, Bell, ShoppingCart,
  Zap, Shield, Home, Info, Briefcase, Box, FolderOpen,
  BookOpen, Phone, Calculator, Brain, User, LogOut,
  Settings, LayoutDashboard, Globe, Search, Sliders
} from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'
import { useAuth } from '@/context/AuthContext'
import { useCart } from '@/context/CartContext'
import { clsx } from 'clsx'

interface NavItem {
  label: string
  href?: string
  icon?: React.ReactNode
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { label: 'Home', href: '/', icon: <Home size={16} /> },
  {
    label: 'Products',
    icon: <Box size={16} />,
    children: [
      { label: 'Solar Panels', href: '/products?category=solar-panel', icon: <Zap size={14} /> },
      { label: 'Inverters', href: '/products?category=inverter', icon: <Zap size={14} /> },
      { label: 'Batteries', href: '/products?category=battery', icon: <Shield size={14} /> },
      { label: 'Complete Systems', href: '/products?category=complete-system', icon: <Box size={14} /> },
      { label: 'All Products', href: '/products', icon: <Search size={14} /> },
    ],
  },
  {
    label: 'Services',
    icon: <Briefcase size={16} />,
    children: [
      { label: 'Residential', href: '/services#residential', icon: <Home size={14} /> },
      { label: 'Commercial', href: '/services#commercial', icon: <Briefcase size={14} /> },
      { label: 'Industrial', href: '/services#industrial', icon: <Shield size={14} /> },
      { label: 'Maintenance & AMC', href: '/services#maintenance', icon: <Settings size={14} /> },
    ],
  },
  {
    label: 'Tools',
    icon: <Calculator size={16} />,
    children: [
      { label: '3D Configurator', href: '/configurator', icon: <Sliders size={14} /> },
      { label: 'EMI Calculator', href: '/emi-calculator', icon: <Calculator size={14} /> },
      { label: 'Savings Calculator', href: '/savings-calculator', icon: <Zap size={14} /> },
      { label: 'AI Recommendation', href: '/ai-recommendation', icon: <Brain size={14} /> },
    ],
  },
  { label: 'Projects', href: '/projects', icon: <FolderOpen size={16} /> },
  { label: 'Blog', href: '/blog', icon: <BookOpen size={16} /> },
  { label: 'About', href: '/about', icon: <Info size={16} /> },
  { label: 'Contact', href: '/contact', icon: <Phone size={16} /> },
]

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [notifOpen, setNotifOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const { theme, toggleTheme, isDark } = useTheme()
  const { isAuthenticated, user, logout } = useAuth()
  const { itemCount } = useCart()
  const location = useLocation()
  const menuTimeoutRef = useRef<NodeJS.Timeout>()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setActiveMenu(null)
  }, [location])

  const handleMenuEnter = (label: string) => {
    clearTimeout(menuTimeoutRef.current)
    setActiveMenu(label)
  }

  const handleMenuLeave = () => {
    menuTimeoutRef.current = setTimeout(() => setActiveMenu(null), 150)
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        className={clsx(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'glass-nav shadow-lg py-2'
            : 'bg-transparent py-4'
        )}
      >
        <div className="container-custom flex items-center justify-between px-4 sm:px-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.6 }}
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FDB813, #FF8C42)' }}
            >
              <Zap size={20} className="text-[#0F172A]" fill="#0F172A" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-none text-white group-hover:text-[#FDB813] transition-colors">
                Solar<span className="text-[#FDB813]">Tech</span>
              </span>
              <span className="text-[9px] font-mono tracking-[0.2em] text-white/50 uppercase">
                AI Powered
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && handleMenuEnter(item.label)}
                onMouseLeave={handleMenuLeave}
              >
                {item.href && !item.children ? (
                  <NavLink
                    to={item.href}
                    className={({ isActive }) => clsx(
                      'relative flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-200',
                      'text-white/80 hover:text-white hover:bg-white/10',
                      isActive && 'text-[#FDB813] bg-white/5'
                    )}
                  >
                    {({ isActive }) => (
                      <>
                        {item.label}
                        {isActive && (
                          <motion.div
                            layoutId="navIndicator"
                            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#FDB813]"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ) : (
                  <button
                    className={clsx(
                      'flex items-center gap-1 px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-200',
                      'text-white/80 hover:text-white hover:bg-white/10',
                      activeMenu === item.label && 'text-[#FDB813] bg-white/10'
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      className={clsx(
                        'transition-transform duration-200 text-[#FDB813]',
                        activeMenu === item.label && 'rotate-180'
                      )}
                    />
                  </button>
                )}

                {/* Dropdown Menu */}
                {item.children && (
                  <AnimatePresence>
                    {activeMenu === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute top-full left-0 pt-2 z-50 min-w-[230px]"
                        onMouseEnter={() => handleMenuEnter(item.label)}
                        onMouseLeave={handleMenuLeave}
                      >
                        <div className="bg-[#0F172A]/95 border border-white/15 backdrop-blur-2xl p-2 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] space-y-1">
                          {item.children.map((child) => (
                            <Link
                              key={child.label}
                              to={child.href || '/'}
                              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs xl:text-sm font-medium text-white/80 hover:text-[#FDB813] hover:bg-white/10 transition-all duration-150 group"
                            >
                              <span className="text-[#FDB813] group-hover:scale-110 transition-transform">
                                {child.icon}
                              </span>
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Toggle theme"
            >
              <AnimatePresence mode="wait">
                {isDark ? (
                  <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Sun size={18} />
                  </motion.div>
                ) : (
                  <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                    <Moon size={18} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Language */}
            <button className="hidden md:flex w-9 h-9 rounded-lg items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all">
              <Globe size={18} />
            </button>

            {/* Notifications */}
            {isAuthenticated && (
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="relative w-9 h-9 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
                >
                  <Bell size={18} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FDB813] animate-pulse" />
                </button>
              </div>
            )}

            {/* Cart */}
            <Link to="/products" className="relative w-9 h-9 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all">
              <ShoppingCart size={18} />
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#FDB813] text-[#0F172A] text-[10px] font-bold flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </Link>

            {/* Auth CTA */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setUserOpen(!userOpen)}
                  className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 transition-all"
                >
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#FDB813] to-[#FF8C42] flex items-center justify-center text-xs font-bold text-[#0F172A]">
                    {user?.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="text-white text-sm font-medium hidden sm:block max-w-[80px] truncate">
                    {user?.name}
                  </span>
                  <ChevronDown size={14} className="text-white/60" />
                </button>

                <AnimatePresence>
                  {userOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.95 }}
                      className="absolute right-0 top-full pt-2 z-50"
                    >
                      <div className="glass-card p-2 min-w-[180px] space-y-1">
                        <Link to={user?.role === 'admin' ? '/admin' : '/dashboard'} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[#FDB813] hover:bg-[rgba(253,184,19,0.08)] transition-all">
                          <LayoutDashboard size={15} /> Dashboard
                        </Link>
                        <Link to="/dashboard/service-requests" className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-[var(--text-secondary)] hover:text-[#FDB813] hover:bg-[rgba(253,184,19,0.08)] transition-all">
                          <Settings size={15} /> Settings
                        </Link>
                        <div className="my-1 h-px bg-[var(--border-color)]" />
                        <button onClick={logout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-500/10 transition-all">
                          <LogOut size={15} /> Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-lg hover:bg-white/10 transition-all">
                  Sign In
                </Link>
                <Link to="/register" className="btn-solar text-xs px-4 py-2">
                  Get Started
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-80 bg-[#0F172A] border-l border-white/10 overflow-y-auto">
              <div className="pt-20 pb-8 px-6">
                {navItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border-b border-white/5"
                  >
                    {item.href ? (
                      <Link
                        to={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 py-3.5 text-white/80 hover:text-[#FDB813] transition-colors"
                      >
                        <span className="text-[#FDB813]/60">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    ) : (
                      <div>
                        <button
                          onClick={() => setActiveMenu(activeMenu === item.label ? null : item.label)}
                          className="w-full flex items-center justify-between py-3.5 text-white/80 hover:text-[#FDB813] transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-[#FDB813]/60">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                          </div>
                          <ChevronDown size={14} className={clsx('transition-transform', activeMenu === item.label && 'rotate-180')} />
                        </button>
                        <AnimatePresence>
                          {activeMenu === item.label && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="overflow-hidden pl-8 pb-2 space-y-1"
                            >
                                {item.children?.map(child => (
                                  <Link
                                    key={child.label}
                                    to={child.href || '/'}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-2.5 py-2.5 px-3 rounded-lg text-sm text-white/70 hover:text-[#FDB813] hover:bg-white/5 transition-all"
                                  >
                                    <span className="text-[#FDB813]">{child.icon}</span>
                                    {child.label}
                                  </Link>
                                ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </motion.div>
                ))}

                <div className="mt-6 space-y-3">
                  <Link to="/login" className="block w-full text-center py-3 rounded-xl border border-white/20 text-white/80 font-medium">
                    Sign In
                  </Link>
                  <Link to="/register" className="block w-full text-center py-3 rounded-xl btn-solar">
                    Get Started Free
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
