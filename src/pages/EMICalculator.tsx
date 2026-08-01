import React, { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Calculator, DollarSign, TrendingUp, Zap, ArrowRight } from 'lucide-react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid } from 'recharts'
import Button from '@/components/ui/Button'
import { EMICalculatorInputs, EMICalculatorResult, EMIScheduleRow } from '@/types'

const COLORS = ['#FDB813', '#2563EB', '#10B981']

const calculateEMI = (inputs: EMICalculatorInputs): EMICalculatorResult => {
  const { systemCost, downPayment, interestRate, loanDuration } = inputs
  const loanAmount = systemCost - downPayment
  const monthlyRate = interestRate / 12 / 100
  const emi = monthlyRate === 0
    ? loanAmount / loanDuration
    : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanDuration)) /
      (Math.pow(1 + monthlyRate, loanDuration) - 1)

  const totalPayment = emi * loanDuration + downPayment
  const totalInterest = totalPayment - systemCost

  // Generate amortization schedule
  const schedule: EMIScheduleRow[] = []
  let balance = loanAmount
  for (let month = 1; month <= Math.min(loanDuration, 12); month++) {
    const interest = balance * monthlyRate
    const principal = emi - interest
    balance = Math.max(0, balance - principal)
    schedule.push({ month, emi, principal, interest, balance })
  }

  return { emi, totalInterest, totalPayment, loanAmount, schedule }
}

const EMICalculator: React.FC = () => {
  const [inputs, setInputs] = useState<EMICalculatorInputs>({
    systemCost: 350000,
    downPayment: 70000,
    interestRate: 7.5,
    loanDuration: 60,
  })
  const [result, setResult] = useState<EMICalculatorResult | null>(null)
  const [calculated, setCalculated] = useState(false)

  const handleChange = (field: keyof EMICalculatorInputs, value: number) => {
    setInputs(prev => ({ ...prev, [field]: value }))
    setCalculated(false)
  }

  const handleCalculate = useCallback(() => {
    const res = calculateEMI(inputs)
    setResult(res)
    setCalculated(true)
  }, [inputs])

  const pieData = result ? [
    { name: 'Down Payment', value: inputs.downPayment },
    { name: 'Principal', value: result.loanAmount },
    { name: 'Interest', value: result.totalInterest },
  ] : []

  const areaData = result?.schedule.map(row => ({
    month: `M${row.month}`,
    Principal: Math.round(row.principal),
    Interest: Math.round(row.interest),
    Balance: Math.round(row.balance),
  }))

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.06)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Calculator size={12} /> EMI Calculator
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-hero text-white mb-4">
            Calculate Your Solar <span className="gradient-text-solar">EMI</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Plan your solar investment with our professional EMI calculator. Get monthly payment breakdowns and full amortization schedule.
          </motion.p>
        </div>
      </section>

      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Input Panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-8"
            >
              <h2 className="text-2xl font-display font-bold text-[var(--text-primary)] mb-8 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FDB813]/10">
                  <Calculator size={22} className="text-[#FDB813]" />
                </div>
                Loan Details
              </h2>

              <div className="space-y-8">
                {/* System Cost */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>System Cost (₹)</span>
                    <span className="text-[#FDB813] font-bold">₹{inputs.systemCost.toLocaleString('en-IN')}</span>
                  </label>
                  <input
                    type="range" min={50000} max={2000000} step={10000}
                    value={inputs.systemCost}
                    onChange={(e) => handleChange('systemCost', parseInt(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#FDB813' }}
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5">
                    <span>₹50K</span><span>₹20L</span>
                  </div>
                  <input
                    type="number" value={inputs.systemCost}
                    onChange={(e) => handleChange('systemCost', parseInt(e.target.value))}
                    className="input-premium mt-3"
                  />
                </div>

                {/* Down Payment */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>Down Payment (₹)</span>
                    <span className="text-[#2563EB] font-bold">₹{inputs.downPayment.toLocaleString('en-IN')}</span>
                  </label>
                  <input
                    type="range" min={0} max={inputs.systemCost} step={5000}
                    value={inputs.downPayment}
                    onChange={(e) => handleChange('downPayment', parseInt(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#2563EB' }}
                  />
                  <input
                    type="number" value={inputs.downPayment}
                    onChange={(e) => handleChange('downPayment', parseInt(e.target.value))}
                    className="input-premium mt-3"
                  />
                </div>

                {/* Interest Rate */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>Interest Rate (% p.a.)</span>
                    <span className="text-[#10B981] font-bold">{inputs.interestRate}%</span>
                  </label>
                  <input
                    type="range" min={5} max={15} step={0.1}
                    value={inputs.interestRate}
                    onChange={(e) => handleChange('interestRate', parseFloat(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#10B981' }}
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5">
                    <span>5%</span><span>15%</span>
                  </div>
                </div>

                {/* Loan Duration */}
                <div>
                  <label className="flex justify-between text-sm font-semibold text-[var(--text-secondary)] mb-3">
                    <span>Loan Duration</span>
                    <span className="text-[#FF8C42] font-bold">{inputs.loanDuration} months ({Math.round(inputs.loanDuration / 12)} Yrs)</span>
                  </label>
                  <input
                    type="range" min={12} max={84} step={12}
                    value={inputs.loanDuration}
                    onChange={(e) => handleChange('loanDuration', parseInt(e.target.value))}
                    className="w-full h-2 rounded-full appearance-none cursor-pointer"
                    style={{ accentColor: '#FF8C42' }}
                  />
                  <div className="flex justify-between text-xs text-[var(--text-muted)] mt-1.5">
                    <span>12 mo</span><span>84 mo</span>
                  </div>
                </div>

                <Button variant="solar" size="lg" fullWidth onClick={handleCalculate} leftIcon={<Calculator size={18} />}>
                  Calculate EMI
                </Button>
              </div>
            </motion.div>

            {/* Results Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {calculated && result ? (
                <>
                  {/* Result Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      { label: 'Monthly EMI', value: `₹${Math.round(result.emi).toLocaleString('en-IN')}`, color: '#FDB813', icon: <DollarSign size={20} /> },
                      { label: 'Total Interest', value: `₹${Math.round(result.totalInterest).toLocaleString('en-IN')}`, color: '#2563EB', icon: <TrendingUp size={20} /> },
                      { label: 'Total Payment', value: `₹${Math.round(result.totalPayment).toLocaleString('en-IN')}`, color: '#10B981', icon: <Zap size={20} /> },
                    ].map((item) => (
                      <motion.div
                        key={item.label}
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="glass-card p-5 text-center"
                      >
                        <div className="inline-flex p-2.5 rounded-xl mb-3" style={{ background: `${item.color}15`, color: item.color }}>
                          {item.icon}
                        </div>
                        <div className="text-xl font-display font-black" style={{ color: item.color }}>{item.value}</div>
                        <p className="text-[var(--text-muted)] text-xs mt-1">{item.label}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Pie Chart */}
                  <div className="glass-card p-6">
                    <h3 className="font-bold text-[var(--text-primary)] mb-4">Payment Breakdown</h3>
                    <div className="h-56">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                            {pieData.map((_, index) => (
                              <Cell key={index} fill={COLORS[index]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(v) => `₹${(v as number).toLocaleString('en-IN')}`} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 mt-2">
                      {pieData.map((item, i) => (
                        <div key={item.name} className="flex items-center gap-2 text-sm">
                          <div className="w-3 h-3 rounded-full" style={{ background: COLORS[i] }} />
                          <span className="text-[var(--text-secondary)]">{item.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Area Chart - 12 month schedule */}
                  <div className="glass-card p-6">
                    <h3 className="font-bold text-[var(--text-primary)] mb-4">First Year Repayment Schedule</h3>
                    <div className="h-48">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={areaData}>
                          <defs>
                            <linearGradient id="colorP" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#FDB813" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#FDB813" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorI" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                          <YAxis tick={{ fontSize: 11, fill: 'var(--text-muted)' }} />
                          <Tooltip formatter={(v) => `₹${(v as number).toLocaleString('en-IN')}`} />
                          <Area type="monotone" dataKey="Principal" stroke="#FDB813" fill="url(#colorP)" strokeWidth={2} />
                          <Area type="monotone" dataKey="Interest" stroke="#2563EB" fill="url(#colorI)" strokeWidth={2} />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </>
              ) : (
                <div className="glass-card p-16 text-center h-full flex flex-col items-center justify-center min-h-[400px]">
                  <div className="text-6xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">Ready to Calculate</h3>
                  <p className="text-[var(--text-secondary)] text-sm max-w-xs">
                    Fill in your loan details and click Calculate EMI to see your payment breakdown and charts.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default EMICalculator
