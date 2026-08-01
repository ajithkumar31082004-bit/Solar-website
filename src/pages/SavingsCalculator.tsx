import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sun, Zap, Leaf, TrendingUp, DollarSign, MapPin,
  Home, Calculator, ArrowRight, CheckCircle
} from 'lucide-react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell
} from 'recharts'
import Button from '@/components/ui/Button'
import { SavingsCalculatorInputs, SavingsCalculatorResult } from '@/types'

const STATES_SUNLIGHT: Record<string, number> = {
  'Rajasthan': 6.5, 'Gujarat': 6.2, 'Maharashtra': 5.8,
  'Tamil Nadu': 5.7, 'Karnataka': 5.5, 'Andhra Pradesh': 5.6,
  'Telangana': 5.4, 'Madhya Pradesh': 5.9, 'Delhi': 5.3,
  'Punjab': 5.1, 'Haryana': 5.2, 'Kerala': 4.8,
  'West Bengal': 4.7, 'Bihar': 4.9, 'Uttar Pradesh': 5.0,
  'Other': 5.2,
}

const calculateSavings = (inputs: SavingsCalculatorInputs): SavingsCalculatorResult => {
  const { monthlyBill, roofSize, location, sunlightHours } = inputs
  const tariff = 8 // avg ₹8/kWh
  const panelDensity = 0.008 // kW per sq ft
  const maxCapacity = Math.floor(roofSize * panelDensity * 10) / 10
  const requiredCapacity = Math.min(maxCapacity, monthlyBill / (tariff * sunlightHours * 30))
  const recommendedCapacity = Math.ceil(requiredCapacity * 10) / 10

  const monthlyGeneration = recommendedCapacity * sunlightHours * 30 * 0.85
  const monthlyBillSaving = Math.min(monthlyGeneration * tariff, monthlyBill)
  const annualSaving = monthlyBillSaving * 12

  const costPerKW = 45000
  const estimatedCost = recommendedCapacity * costPerKW
  const subsidyRate = recommendedCapacity <= 3 ? 0.40 : recommendedCapacity <= 10 ? 0.20 : 0.10
  const governmentSubsidy = estimatedCost * subsidyRate
  const netCost = estimatedCost - governmentSubsidy

  const paybackPeriod = annualSaving > 0 ? netCost / annualSaving : 25
  const roi = annualSaving > 0 ? (annualSaving / netCost) * 100 : 0
  const carbonSaved = monthlyGeneration * 12 * 0.82 // kg CO2/year
  const lifetimeSaving = annualSaving * 25

  return {
    recommendedCapacity, estimatedCost, governmentSubsidy,
    netCost, monthlyGeneration, monthlyBillSaving,
    annualSaving, paybackPeriod, roi, carbonSaved, lifetimeSaving,
  }
}

const SavingsCalculator: React.FC = () => {
  const [inputs, setInputs] = useState<SavingsCalculatorInputs>({
    monthlyBill: 5000,
    roofSize: 800,
    location: 'Maharashtra',
    sunlightHours: STATES_SUNLIGHT['Maharashtra'],
  })
  const [result, setResult] = useState<SavingsCalculatorResult | null>(null)

  const handleLocationChange = (location: string) => {
    setInputs(prev => ({
      ...prev,
      location,
      sunlightHours: STATES_SUNLIGHT[location] || 5.2,
    }))
  }

  const handleCalculate = () => {
    setResult(calculateSavings(inputs))
  }

  // 25-year projection data
  const projectionData = result
    ? Array.from({ length: 25 }, (_, i) => ({
        year: `Yr ${i + 1}`,
        savings: Math.round(result.annualSaving * (1 + i * 0.03)), // 3% tariff increase
        cumulative: Math.round(result.annualSaving * (1 + i * 0.03) * (i + 1) * 0.5),
      }))
    : []

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.06)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6" style={{ color: '#10B981', background: 'rgba(16,185,129,0.1)', borderColor: 'rgba(16,185,129,0.2)' }}>
            <Sun size={12} /> Savings Calculator
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-hero text-white mb-4">
            How Much Can You <span className="gradient-text-green">Save?</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Get a personalized solar savings estimate including government subsidies, ROI, and 25-year projection.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Input Panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 glass-card p-8"
            >
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-8 flex items-center gap-3">
                <div className="p-2.5 rounded-xl" style={{ background: 'rgba(16,185,129,0.1)' }}>
                  <Sun size={22} className="text-[#10B981]" />
                </div>
                Your Details
              </h2>

              <div className="space-y-6">
                {/* Monthly Bill */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>Monthly Electricity Bill</span>
                    <span className="text-[#10B981] font-bold">₹{inputs.monthlyBill.toLocaleString()}</span>
                  </label>
                  <input
                    type="range" min={500} max={100000} step={500}
                    value={inputs.monthlyBill}
                    onChange={(e) => setInputs(p => ({ ...p, monthlyBill: parseInt(e.target.value) }))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#10B981' }}
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5">
                    <span>₹500</span><span>₹1 Lakh</span>
                  </div>
                </div>

                {/* Roof Size */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>Available Roof Area</span>
                    <span className="text-[#FDB813] font-bold">{inputs.roofSize} sq ft</span>
                  </label>
                  <input
                    type="range" min={100} max={10000} step={100}
                    value={inputs.roofSize}
                    onChange={(e) => setInputs(p => ({ ...p, roofSize: parseInt(e.target.value) }))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#FDB813' }}
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5">
                    <span>100</span><span>10,000 sqft</span>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <MapPin size={14} /> State / Location
                  </label>
                  <select
                    value={inputs.location}
                    onChange={(e) => handleLocationChange(e.target.value)}
                    className="input-premium"
                  >
                    {Object.keys(STATES_SUNLIGHT).map(state => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>

                {/* Sunlight Hours */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-2">
                    <span>Peak Sunlight Hours/Day</span>
                    <span className="text-[#FF8C42] font-bold">{inputs.sunlightHours} hrs</span>
                  </label>
                  <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                    <Sun size={12} className="text-[#FDB813]" />
                    Auto-calculated for {inputs.location}
                  </div>
                </div>

                <Button
                  variant="green"
                  size="lg"
                  fullWidth
                  onClick={handleCalculate}
                  leftIcon={<Calculator size={18} />}
                >
                  Calculate My Savings
                </Button>
              </div>
            </motion.div>

            {/* Results */}
            <div className="lg:col-span-3 space-y-6">
              <AnimatePresence mode="wait">
                {result ? (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {[
                        { label: 'System Size', value: `${result.recommendedCapacity} kW`, color: '#FDB813', icon: <Zap size={18} /> },
                        { label: 'Monthly Savings', value: `₹${Math.round(result.monthlyBillSaving).toLocaleString()}`, color: '#10B981', icon: <DollarSign size={18} /> },
                        { label: 'Annual Savings', value: `₹${Math.round(result.annualSaving).toLocaleString()}`, color: '#2563EB', icon: <TrendingUp size={18} /> },
                        { label: 'Government Subsidy', value: `₹${Math.round(result.governmentSubsidy).toLocaleString()}`, color: '#FF8C42', icon: <Home size={18} /> },
                        { label: 'Payback Period', value: `${result.paybackPeriod.toFixed(1)} Yrs`, color: '#7C3AED', icon: <ArrowRight size={18} /> },
                        { label: 'CO₂ Saved/Year', value: `${Math.round(result.carbonSaved)} kg`, color: '#059669', icon: <Leaf size={18} /> },
                      ].map((item) => (
                        <motion.div
                          key={item.label}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring' }}
                          className="glass-card p-4 text-center"
                        >
                          <div className="inline-flex p-2 rounded-lg mb-2" style={{ background: `${item.color}15`, color: item.color }}>
                            {item.icon}
                          </div>
                          <div className="text-lg font-display font-black" style={{ color: item.color }}>{item.value}</div>
                          <p className="text-[var(--text-muted)] text-[10px] mt-0.5">{item.label}</p>
                        </motion.div>
                      ))}
                    </div>

                    {/* System Cost & Subsidy */}
                    <div className="glass-card p-6">
                      <h3 className="font-bold text-[var(--text-primary)] mb-5">Investment Breakdown</h3>
                      <div className="space-y-3">
                        {[
                          { label: 'Gross System Cost', value: result.estimatedCost, color: '#FDB813' },
                          { label: 'Government Subsidy', value: -result.governmentSubsidy, color: '#10B981' },
                          { label: 'Net Investment', value: result.netCost, color: '#2563EB', bold: true },
                        ].map((row) => (
                          <div key={row.label} className="flex justify-between items-center py-2 border-b border-[var(--border-color)]">
                            <span className={`text-sm ${row.bold ? 'font-bold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}`}>
                              {row.label}
                            </span>
                            <span className={`font-bold ${row.bold ? 'text-lg' : 'text-sm'}`} style={{ color: row.color }}>
                              {row.value < 0 ? '-' : ''}₹{Math.abs(Math.round(row.value)).toLocaleString('en-IN')}
                            </span>
                          </div>
                        ))}
                      </div>
                      <div className="mt-4 p-3 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20">
                        <p className="text-[#10B981] text-sm font-semibold flex items-center gap-2">
                          <CheckCircle size={14} />
                          25-Year Lifetime Savings: ₹{Math.round(result.lifetimeSaving).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>

                    {/* 25-Year Projection Chart */}
                    <div className="glass-card p-6">
                      <h3 className="font-bold text-[var(--text-primary)] mb-4">25-Year Savings Projection</h3>
                      <div className="h-52">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={projectionData}>
                            <defs>
                              <linearGradient id="colorSav" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="year" tick={{ fontSize: 10, fill: 'var(--text-muted)' }} interval={4} />
                            <YAxis tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                            <Tooltip formatter={(v) => `₹${(v as number).toLocaleString('en-IN')}`} />
                            <Area type="monotone" dataKey="savings" stroke="#10B981" fill="url(#colorSav)" strokeWidth={2.5} name="Annual Savings" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="glass-card p-16 text-center flex flex-col items-center justify-center min-h-[500px]"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="text-8xl mb-6"
                    >
                      ☀️
                    </motion.div>
                    <h3 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-3">
                      Your Solar Savings Await
                    </h3>
                    <p className="text-[var(--text-secondary)] max-w-sm text-sm leading-relaxed">
                      Enter your electricity bill, roof size, and location to get a detailed savings report with government subsidy and 25-year ROI projection.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default SavingsCalculator
