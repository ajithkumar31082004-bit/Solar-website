import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Zap, Sun, TrendingUp, DollarSign, Leaf, AlertCircle,
  FileText, ShieldCheck, Download, Bell, Activity, Clock, Sliders, Cloud, CloudRain
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar
} from 'recharts'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'
import Sidebar from '@/components/layout/Sidebar'

const baseTelemetry = [
  { time: '06:00', generation: 0.2, consumption: 0.8 },
  { time: '08:00', generation: 1.5, consumption: 1.2 },
  { time: '10:00', generation: 3.8, consumption: 1.5 },
  { time: '12:00', generation: 5.2, consumption: 2.1 },
  { time: '14:00', generation: 4.9, consumption: 2.4 },
  { time: '16:00', generation: 3.1, consumption: 1.9 },
  { time: '18:00', generation: 1.0, consumption: 2.8 },
  { time: '20:00', generation: 0.0, consumption: 2.5 },
]

const CustomerDashboard: React.FC = () => {
  const [weather, setWeather] = useState<'sunny' | 'cloudy' | 'rainy'>('sunny')
  const [selectedHour, setSelectedHour] = useState<number>(12)

  const weatherFactor = weather === 'sunny' ? 1.0 : weather === 'cloudy' ? 0.6 : 0.25

  const telemetryData = useMemo(() => {
    return baseTelemetry.map(t => ({
      ...t,
      generation: Math.round(t.generation * weatherFactor * 10) / 10,
    }))
  }, [weatherFactor])

  const currentGen = useMemo(() => {
    const item = telemetryData.find(t => parseInt(t.time) === selectedHour) || telemetryData[3]
    return item.generation
  }, [telemetryData, selectedHour])
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="customer" />

      <main className="flex-1 p-4 pt-16 sm:p-6 lg:p-10 lg:pt-10 overflow-y-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <span className="text-xs font-bold text-[#FDB813] uppercase tracking-wider">SolarTech Telemetry Live</span>
            <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mt-1">
              Welcome back, <span className="gradient-text-solar">Anand</span> 👋
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="glass-card px-4 py-2 flex items-center gap-2 text-xs font-semibold text-[#10B981]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-ping" />
              System Status: Optimal (99.8% Efficiency)
            </div>
            <Button variant="solar" size="sm" leftIcon={<Download size={14} />}>
              Export Report
            </Button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Today\'s Generation', value: '28.4 kWh', change: '+12% vs yesterday', color: '#FDB813', icon: <Sun size={22} /> },
            { label: 'Monthly Bill Saved', value: '₹4,850', change: '84% bill offset', color: '#10B981', icon: <DollarSign size={22} /> },
            { label: 'Total Carbon Saved', value: '1.2 Tons', change: 'Equivalent to 48 trees', color: '#2563EB', icon: <Leaf size={22} /> },
            { label: 'Active Warranty', value: '24.2 Yrs', change: 'Waaree 400W PERC', color: '#FF8C42', icon: <ShieldCheck size={22} /> },
          ].map((m) => (
            <TiltCard key={m.label} glowColor={`${m.color}30`} intensity={6}>
              <div className="glass-card p-6 h-full">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">{m.label}</span>
                  <div className="p-2.5 rounded-xl" style={{ background: `${m.color}15`, color: m.color }}>
                    {m.icon}
                  </div>
                </div>
                <div className="text-2xl font-display font-black text-[var(--text-primary)] mb-1">{m.value}</div>
                <div className="text-xs font-semibold" style={{ color: m.color }}>{m.change}</div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Main Telemetry & Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Realtime Generation chart */}
          <div className="lg:col-span-2 glass-card p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h3 className="font-bold text-[var(--text-primary)] text-lg">Solar Generation vs Consumption</h3>
                <p className="text-xs text-[var(--text-muted)]">Live telemetry feed (Weather: {weather.toUpperCase()})</p>
              </div>

              {/* Weather simulation buttons */}
              <div className="flex items-center gap-2">
                {[
                  { id: 'sunny', label: 'Sunny', icon: <Sun size={14} /> },
                  { id: 'cloudy', label: 'Cloudy', icon: <Cloud size={14} /> },
                  { id: 'rainy', label: 'Rainy', icon: <CloudRain size={14} /> },
                ].map(w => (
                  <button
                    key={w.id}
                    onClick={() => setWeather(w.id as any)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      weather === w.id
                        ? 'bg-[#FDB813] text-[#0F172A]'
                        : 'bg-white/5 border border-white/10 text-white/60 hover:text-white'
                    }`}
                  >
                    {w.icon} {w.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={telemetryData}>
                  <defs>
                    <linearGradient id="colorGen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FDB813" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#FDB813" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="time" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} unit="kW" />
                  <Tooltip formatter={(v) => `${v} kW`} />
                  <Area type="monotone" dataKey="generation" stroke="#FDB813" fill="url(#colorGen)" strokeWidth={2.5} name="Solar Gen" />
                  <Area type="monotone" dataKey="consumption" stroke="#2563EB" fill="url(#colorLoad)" strokeWidth={2.5} name="Home Load" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions & Recent Activity */}
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="font-bold text-[var(--text-primary)] text-base mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="solar" size="sm" fullWidth leftIcon={<Zap size={14} />}>
                  Request System Maintenance
                </Button>
                <Button variant="glass" size="sm" fullWidth leftIcon={<FileText size={14} />}>
                  Download Latest Invoice
                </Button>
              </div>
            </div>

            <div className="glass-card p-6">
              <h3 className="font-bold text-[var(--text-primary)] text-base mb-4">System Alerts</h3>
              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs flex gap-2">
                  <AlertCircle size={16} className="text-amber-400 shrink-0" />
                  <div>
                    <strong className="text-amber-300">Routine Cleaning Due:</strong> Panel surface dust buildup detected (-3% efficiency).
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs flex gap-2">
                  <Activity size={16} className="text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-emerald-300">Grid Export Active:</strong> Exporting 2.4 kW back to MSEDCL grid.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default CustomerDashboard
