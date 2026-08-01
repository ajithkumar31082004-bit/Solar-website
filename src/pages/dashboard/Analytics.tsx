import React from 'react'
import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Zap, DollarSign, Users, Award } from 'lucide-react'
import { BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Sidebar from '@/components/layout/Sidebar'

const monthlyMetrics = [
  { month: 'Jan', revenue: 42, installations: 42, powerGen: 310 },
  { month: 'Feb', revenue: 58, installations: 58, powerGen: 450 },
  { month: 'Mar', revenue: 74, installations: 79, powerGen: 620 },
  { month: 'Apr', revenue: 69, installations: 74, powerGen: 590 },
  { month: 'May', revenue: 89, installations: 98, powerGen: 810 },
  { month: 'Jun', revenue: 112, installations: 124, powerGen: 1050 },
]

const Analytics: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="mb-8">
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider">Enterprise Analytics & Intelligence</span>
          <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mt-1">Platform Analytics</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="glass-card p-6">
            <h3 className="font-bold text-[var(--text-primary)] text-lg mb-4">Power Generation Trend (MWh)</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="powerGen" stroke="#10B981" fill="#10B981" fillOpacity={0.2} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-card p-6">
            <h3 className="font-bold text-[var(--text-primary)] text-lg mb-4">Monthly Installations Completed</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyMetrics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fill: 'var(--text-muted)' }} />
                  <Tooltip />
                  <Bar dataKey="installations" fill="#FDB813" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default Analytics
