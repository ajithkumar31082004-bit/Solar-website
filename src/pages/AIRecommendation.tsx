import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Brain, Zap, MapPin, Home, DollarSign, Sun,
  CheckCircle, Cpu, Battery, TrendingUp, ArrowRight,
  BarChart3, Clock, Award, Leaf
} from 'lucide-react'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'
import { AIRecommendationInputs } from '@/types'

interface AIResult {
  panel: { name: string; brand: string; capacity: string; efficiency: string; price: number }
  inverter: { name: string; brand: string; power: string; price: number }
  battery: { name: string; brand: string; capacity: string; price: number } | null
  systemCapacity: number
  estimatedCost: number
  subsidyAmount: number
  netCost: number
  monthlySavings: number
  annualSavings: number
  roi: number
  paybackPeriod: number
  installationTime: string
  confidenceScore: number
  reasoning: string
}

const generateRecommendation = (inputs: AIRecommendationInputs): AIResult => {
  const { monthlyBill, budget, roofArea, gridConnection } = inputs
  const tariff = 8
  const sunHours = 5.5

  // Size recommendation
  const billBased = monthlyBill / (tariff * sunHours * 30)
  const roofBased = roofArea * 0.008
  const systemCapacity = Math.min(Math.ceil(Math.min(billBased, roofBased) * 10) / 10, budget / 45000)

  const estimatedCost = systemCapacity * 45000
  const subsidyRate = systemCapacity <= 3 ? 0.40 : systemCapacity <= 10 ? 0.20 : 0.10
  const subsidyAmount = estimatedCost * subsidyRate
  const netCost = estimatedCost - subsidyAmount
  const monthlySavings = Math.min(systemCapacity * sunHours * 30 * tariff * 0.85, monthlyBill)
  const annualSavings = monthlySavings * 12
  const roi = (annualSavings / netCost) * 100
  const paybackPeriod = netCost / annualSavings

  const confidence = Math.min(95, 75 + (inputs.shade === 'none' ? 10 : inputs.shade === 'partial' ? 5 : 0) + (roofArea > 500 ? 5 : 0) + 5)

  return {
    panel: {
      name: systemCapacity >= 10 ? 'Vikram Eldora 550W Bifacial' : 'SolarMax Pro 400W Monocrystalline',
      brand: systemCapacity >= 10 ? 'Vikram Solar' : 'Waaree',
      capacity: systemCapacity >= 10 ? '550W' : '400W',
      efficiency: systemCapacity >= 10 ? '22.3%' : '21.5%',
      price: systemCapacity >= 10 ? 23500 : 18500,
    },
    inverter: {
      name: gridConnection === 'off-grid' ? 'PowerStore 5kW Off-Grid Inverter' : 'PowerTech 5kW Hybrid Inverter',
      brand: 'Growatt',
      power: `${Math.ceil(systemCapacity)}kW`,
      price: systemCapacity * 9000,
    },
    battery: gridConnection !== 'on-grid' ? {
      name: 'EnergyStore LiFePO4 Battery',
      brand: 'Luminous',
      capacity: `${Math.ceil(systemCapacity * 2)}kWh`,
      price: systemCapacity * 37000,
    } : null,
    systemCapacity, estimatedCost, subsidyAmount, netCost,
    monthlySavings, annualSavings, roi, paybackPeriod,
    installationTime: systemCapacity <= 5 ? '1-2 Days' : systemCapacity <= 20 ? '3-5 Days' : '1-2 Weeks',
    confidenceScore: confidence,
    reasoning: `Based on your ${monthlyBill.toLocaleString()} monthly bill and ${roofArea} sqft roof area in ${inputs.location}, a ${systemCapacity}kW ${gridConnection} system is optimal. ${inputs.shade !== 'none' ? 'Partial shading noted — MPPT optimizer recommended. ' : ''}${systemCapacity <= 3 ? 'You qualify for 40% PM-KUSUM subsidy!' : 'You qualify for 20% government subsidy.'}`,
  }
}

const AIRecommendation: React.FC = () => {
  const [step, setStep] = useState(1)
  const [inputs, setInputs] = useState<AIRecommendationInputs>({
    location: 'Mumbai, Maharashtra',
    roofArea: 600,
    budget: 300000,
    monthlyBill: 5000,
    roofType: 'flat',
    shade: 'none',
    gridConnection: 'on-grid',
  })
  const [result, setResult] = useState<AIResult | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleGenerate = async () => {
    setIsProcessing(true)
    await new Promise(r => setTimeout(r, 2500)) // Simulate AI processing
    setResult(generateRecommendation(inputs))
    setIsProcessing(false)
    setStep(2)
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.08)_0%,transparent_60%)]" />
        {/* Animated neural network decoration */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-[#2563EB] animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6" style={{ color: '#2563EB', background: 'rgba(37,99,235,0.1)', borderColor: 'rgba(37,99,235,0.2)' }}>
            <Brain size={12} /> AI Recommendation Engine
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-hero text-white mb-4">
            Let AI Design Your <span className="gradient-text-blue">Perfect System</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Our AI engine analyzes 50+ parameters to recommend the optimal solar configuration for your specific situation.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4 max-w-5xl">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="glass-card p-10"
              >
                <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-8 flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#2563EB]/10">
                    <Brain size={22} className="text-[#2563EB]" />
                  </div>
                  Tell Our AI About Your Needs
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Location */}
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      📍 Location / City
                    </label>
                    <input
                      type="text"
                      value={inputs.location}
                      onChange={(e) => setInputs(p => ({ ...p, location: e.target.value }))}
                      placeholder="e.g. Mumbai, Maharashtra"
                      className="input-premium"
                    />
                  </div>

                  {/* Roof Area */}
                  <div>
                    <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      <span>📐 Roof Area</span>
                      <span className="text-[#FDB813]">{inputs.roofArea} sq ft</span>
                    </label>
                    <input
                      type="range" min={100} max={10000} step={100}
                      value={inputs.roofArea}
                      onChange={(e) => setInputs(p => ({ ...p, roofArea: parseInt(e.target.value) }))}
                      className="w-full h-2 rounded-full" style={{ accentColor: '#FDB813' }}
                    />
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      <span>💰 Budget</span>
                      <span className="text-[#10B981]">₹{inputs.budget.toLocaleString()}</span>
                    </label>
                    <input
                      type="range" min={50000} max={5000000} step={25000}
                      value={inputs.budget}
                      onChange={(e) => setInputs(p => ({ ...p, budget: parseInt(e.target.value) }))}
                      className="w-full h-2 rounded-full" style={{ accentColor: '#10B981' }}
                    />
                  </div>

                  {/* Monthly Bill */}
                  <div>
                    <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      <span>⚡ Monthly Bill</span>
                      <span className="text-[#2563EB]">₹{inputs.monthlyBill.toLocaleString()}</span>
                    </label>
                    <input
                      type="range" min={500} max={100000} step={500}
                      value={inputs.monthlyBill}
                      onChange={(e) => setInputs(p => ({ ...p, monthlyBill: parseInt(e.target.value) }))}
                      className="w-full h-2 rounded-full" style={{ accentColor: '#2563EB' }}
                    />
                  </div>

                  {/* Roof Type */}
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text-secondary)] mb-2">🏠 Roof Type</label>
                    <div className="flex gap-2 flex-wrap">
                      {[
                        { value: 'flat', label: 'Flat' },
                        { value: 'pitched', label: 'Pitched' },
                        { value: 'metal', label: 'Metal' },
                        { value: 'concrete', label: 'Concrete' },
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => setInputs(p => ({ ...p, roofType: option.value as any }))}
                          className={`px-4 py-2 rounded-xl text-sm font-medium border transition-all ${
                            inputs.roofType === option.value
                              ? 'bg-[#FDB813] text-[#0F172A] border-[#FDB813]'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)] hover:border-[#FDB813]'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Shading */}
                  <div>
                    <label className="block text-sm font-semibold text-[var(--text-secondary)] mb-2">☁️ Roof Shading</label>
                    <div className="flex gap-2">
                      {[
                        { value: 'none', label: 'No Shade' },
                        { value: 'partial', label: 'Partial' },
                        { value: 'heavy', label: 'Heavy' },
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => setInputs(p => ({ ...p, shade: option.value as any }))}
                          className={`flex-1 py-2 rounded-xl text-sm font-medium border transition-all ${
                            inputs.shade === option.value
                              ? 'bg-[#2563EB] text-white border-[#2563EB]'
                              : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-color)]'
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grid Connection */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-semibold text-[var(--text-secondary)] mb-2">🔌 Grid Connection Type</label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { value: 'on-grid', label: 'On-Grid', desc: 'Grid connected, no batteries needed', icon: '⚡' },
                        { value: 'off-grid', label: 'Off-Grid', desc: 'Complete independence from grid', icon: '🔋' },
                        { value: 'hybrid', label: 'Hybrid', desc: 'Best of both worlds', icon: '☯️' },
                      ].map(option => (
                        <button
                          key={option.value}
                          onClick={() => setInputs(p => ({ ...p, gridConnection: option.value as any }))}
                          className={`p-4 rounded-2xl text-left border-2 transition-all ${
                            inputs.gridConnection === option.value
                              ? 'border-[#2563EB] bg-[#2563EB]/10'
                              : 'border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-[#2563EB]/50'
                          }`}
                        >
                          <div className="text-2xl mb-2">{option.icon}</div>
                          <div className="font-bold text-sm text-[var(--text-primary)]">{option.label}</div>
                          <div className="text-xs text-[var(--text-muted)] mt-0.5">{option.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <Button
                    variant="blue"
                    size="xl"
                    fullWidth
                    onClick={handleGenerate}
                    isLoading={isProcessing}
                    leftIcon={isProcessing ? undefined : <Brain size={22} />}
                  >
                    {isProcessing ? 'AI Analyzing Your Requirements...' : 'Generate AI Recommendation'}
                  </Button>
                  {isProcessing && (
                    <div className="mt-4 flex items-center justify-center gap-2 text-sm text-[var(--text-muted)]">
                      <div className="flex gap-1">
                        {['Analyzing roof', 'Calculating savings', 'Selecting products', 'Optimizing system'].map((msg, i) => (
                          <motion.span
                            key={msg}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ delay: i * 0.6, repeat: Infinity, duration: 2.4 }}
                            className="text-[#2563EB]"
                          >
                            {msg}...
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                {/* AI Header */}
                <div className="glass-card p-6 border border-[#2563EB]/30" style={{ background: 'rgba(37,99,235,0.05)' }}>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-[#2563EB]/10">
                      <Brain size={28} className="text-[#2563EB]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h2 className="text-xl font-display font-bold text-[var(--text-primary)]">
                          AI Recommendation Ready
                        </h2>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                          {result?.confidenceScore}% Confidence
                        </span>
                      </div>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">{result?.reasoning}</p>
                    </div>
                  </div>
                </div>

                {/* Recommended Products */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {[
                    { title: 'Recommended Panel', data: result?.panel, icon: <Sun size={22} />, color: '#FDB813', emoji: '🌞' },
                    { title: 'Recommended Inverter', data: result?.inverter, icon: <Zap size={22} />, color: '#2563EB', emoji: '⚡' },
                    ...(result?.battery ? [{ title: 'Recommended Battery', data: result.battery, icon: <Battery size={22} />, color: '#10B981', emoji: '🔋' }] : []),
                  ].map((item) => (
                    <TiltCard key={item.title} glowColor={`${item.color}40`} intensity={8}>
                      <div className="glass-card p-6 h-full">
                        <div className="text-3xl mb-3">{item.emoji}</div>
                        <p className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: item.color }}>
                          {item.title}
                        </p>
                        <h3 className="font-bold text-[var(--text-primary)] text-sm mb-3 leading-tight">
                          {(item.data as any)?.name}
                        </h3>
                        <div className="space-y-1.5 text-xs text-[var(--text-muted)]">
                          <div>Brand: {(item.data as any)?.brand}</div>
                          {'capacity' in (item.data || {}) && <div>Capacity: {(item.data as any)?.capacity}</div>}
                          {'efficiency' in (item.data || {}) && <div>Efficiency: {(item.data as any)?.efficiency}</div>}
                          {'power' in (item.data || {}) && <div>Power: {(item.data as any)?.power}</div>}
                        </div>
                        <div className="mt-3 font-bold text-sm" style={{ color: item.color }}>
                          ₹{(item.data as any)?.price?.toLocaleString('en-IN')}
                        </div>
                      </div>
                    </TiltCard>
                  ))}
                </div>

                {/* Financial Summary */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'System Size', value: `${result?.systemCapacity} kW`, color: '#FDB813' },
                    { label: 'Net Investment', value: `₹${Math.round(result?.netCost || 0).toLocaleString()}`, color: '#2563EB' },
                    { label: 'Annual Savings', value: `₹${Math.round(result?.annualSavings || 0).toLocaleString()}`, color: '#10B981' },
                    { label: 'Payback Period', value: `${result?.paybackPeriod.toFixed(1)} Yrs`, color: '#FF8C42' },
                  ].map(item => (
                    <div key={item.label} className="glass-card p-5 text-center">
                      <div className="text-2xl font-display font-black mb-1" style={{ color: item.color }}>{item.value}</div>
                      <p className="text-xs text-[var(--text-muted)]">{item.label}</p>
                    </div>
                  ))}
                </div>

                {/* Additional Details */}
                <div className="glass-card p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div>
                      <div className="text-lg font-bold text-[#FDB813]">{result?.roi.toFixed(1)}%</div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">ROI</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#10B981]">₹{Math.round((result?.subsidyAmount || 0)).toLocaleString()}</div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">Government Subsidy</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#2563EB]">{result?.installationTime}</div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">Installation Time</p>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#7C3AED]">25 Yrs</div>
                      <p className="text-xs text-[var(--text-muted)] mt-1">Panel Warranty</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <Button variant="solar" size="lg" leftIcon={<Zap size={18} />} onClick={() => window.location.href = '/contact'}>
                    Get This System Installed
                  </Button>
                  <Button variant="glass" size="lg" onClick={() => { setStep(1); setResult(null); }}>
                    Recalculate
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </motion.div>
  )
}

export default AIRecommendation
