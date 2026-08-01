import React from 'react'
import { motion } from 'framer-motion'
import {
  Users, DollarSign, Zap, Box, TrendingUp, AlertTriangle,
  ArrowUpRight, ArrowDownRight, RefreshCw, FileText
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts'
import Sidebar from '@/components/layout/Sidebar'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'

const revenueData = [
  { month: 'Jan', revenue: 4200000, orders: 48, installations: 42 },
  { month: 'Feb', revenue: 5800000, orders: 62, installations: 58 },
  { month: 'Mar', revenue: 7400000, orders: 85, installations: 79 },
  { month: 'Apr', revenue: 6900000, orders: 78, installations: 74 },
  { month: 'May', revenue: 8900000, orders: 104, installations: 98 },
  { month: 'Jun', revenue: 11200000, orders: 132, installations: 124 },
]

const categoryDist = [
  { name: 'Solar Panels', value: 45, color: '#FDB813' },
  { name: 'Inverters', value: 25, color: '#2563EB' },
  { name: 'Batteries', value: 20, color: '#10B981' },
  { name: 'Complete Systems', value: 10, color: '#FF8C42' },
]

const AdminDashboard: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />

      <main className="flex-1 p-4 pt-16 sm:p-6 lg:p-10 lg:pt-10 overflow-y-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">SolarTech Executive Admin</span>
            <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mt-1">
              Enterprise Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="solar" size="sm" leftIcon={<FileText size={14} />}>
              Generate Monthly Executive Report
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Total Revenue (YTD)', value: '₹4.44 Cr', change: '+24.5%', isUp: true, color: '#FDB813', icon: <DollarSign size={22} /> },
            { label: 'Total Active Customers', value: '10,482', change: '+380 this mo', isUp: true, color: '#2563EB', icon: <Users size={22} /> },
            { label: 'Installed Capacity', value: '524 MW', change: '+18 MW this mo', isUp: true, color: '#10B981', icon: <Zap size={22} /> },
            { label: 'Pending Installations', value: '34 Sites', change: '-4 vs last wk', isUp: false, color: '#FF8C42', icon: <Box size={22} /> },
          ].map((s) => (
            <TiltCard key={s.label} glowColor={`${s.color}30`} intensity={6}>
              <div className="glass-card p-6 h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{s.label}</span>
                  <div className="p-2.5 rounded-xl" style={{ background: `${s.color}15`, color: s.color }}>
                    {s.icon}
                  </div>
                </div>
                <div className="text-2xl font-display font-black text-[var(--text-primary)] mb-1">{s.value}</div>
                <div className={`text-xs font-semibold flex items-center gap-1 ${s.isUp ? 'text-emerald-400' : 'text-amber-400'}`}>
                  {s.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />} {s.change}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Revenue & Installations Chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-[var(--text-primary)] text-lg">Monthly Revenue & Commissioning</h3>
                <p className="text-xs text-[var(--text-muted)]">Financial performance 2024</p>
              </div>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FDB813" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#FDB813" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} formatter={(v) => `₹${(v/100000).toFixed(0)}L`} />
                  <Tooltip formatter={(v) => `₹${(v as number).toLocaleString('en-IN')}`} />
                  <Area type="monotone" dataKey="revenue" stroke="#FDB813" fill="url(#colorRev)" strokeWidth={2.5} name="Revenue" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Product Category Distribution */}
          <div className="glass-card p-6">
            <h3 className="font-bold text-[var(--text-primary)] text-lg mb-4">Revenue by Category</h3>
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={categoryDist} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                    {categoryDist.map((item, idx) => (
                      <Cell key={idx} fill={item.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2 mt-2">
              {categoryDist.map(item => (
                <div key={item.name} className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                    <span className="text-[var(--text-secondary)]">{item.name}</span>
                  </div>
                  <span className="font-bold text-[var(--text-primary)]">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminDashboard
