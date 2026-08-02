import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Zap, Sun, RotateCw, DollarSign, Leaf, ArrowRight, ShieldCheck, Download, Sliders, Check } from 'lucide-react'
import Button from '@/components/ui/Button'
import TiltCard from '@/components/ui/TiltCard'
import toast from 'react-hot-toast'

const RooftopConfigurator: React.FC = () => {
  const [panelCount, setPanelCount] = useState<number>(12)
  const [roofType, setRoofType] = useState<'flat' | 'pitched' | 'commercial'>('flat')
  const [tiltAngle, setTiltAngle] = useState<number>(20)
  const [orientation, setOrientation] = useState<'South' | 'South-West' | 'East-West'>('South')
  const [panelWattage, setPanelWattage] = useState<number>(400) // Watts per panel

  // Calculations
  const totalCapacityKW = useMemo(() => (panelCount * panelWattage) / 1000, [panelCount, panelWattage])
  
  // Sunlight multiplier based on orientation & tilt
  const orientationFactor = orientation === 'South' ? 1.0 : orientation === 'South-West' ? 0.95 : 0.88
  const tiltFactor = 1 - Math.abs(tiltAngle - 22) * 0.005 // Optimal ~22deg in India
  
  const dailyKWh = useMemo(() => {
    return Math.round(totalCapacityKW * 4.8 * orientationFactor * tiltFactor * 10) / 10
  }, [totalCapacityKW, orientationFactor, tiltFactor])

  const annualKWh = useMemo(() => Math.round(dailyKWh * 365), [dailyKWh])
  const annualSavingsINR = useMemo(() => Math.round(annualKWh * 8.2), [annualKWh]) // avg ₹8.2/unit
  const systemCostINR = useMemo(() => Math.round(totalCapacityKW * 45000), [totalCapacityKW])
  const subsidyINR = useMemo(() => Math.round(totalCapacityKW <= 3 ? systemCostINR * 0.4 : systemCostINR * 0.2), [systemCostINR, totalCapacityKW])
  const netCostINR = useMemo(() => systemCostINR - subsidyINR, [systemCostINR, subsidyINR])
  const paybackYears = useMemo(() => Math.round((netCostINR / annualSavingsINR) * 10) / 10, [netCostINR, annualSavingsINR])
  const co2OffsetTons = useMemo(() => Math.round((annualKWh * 0.82) / 100) / 10, [annualKWh])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* Hero */}
      <section className="pt-36 sm:pt-40 lg:pt-44 pb-16 bg-[#0F172A] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(253,184,19,0.08)_0%,transparent_60%)]" />
        <div className="container-custom px-4 text-center relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 section-label mb-6">
            <Sliders size={12} /> Interactive 3D Tool
          </motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="text-hero text-white mb-4">
            3D Rooftop Solar <span className="gradient-text-solar">Configurator</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
            className="text-white/60 max-w-xl mx-auto">
            Design your rooftop solar panel layout in real time. Adjust panel count, tilt angle, and orientation for instant wattage and ROI readout.
          </motion.p>
        </div>
      </section>

      {/* Main Interactive Studio */}
      <section className="section-padding bg-[var(--bg-primary)]">
        <div className="container-custom px-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* 3D Visual Preview Canvas - 7 cols */}
            <div className="lg:col-span-7 glass-card p-6 flex flex-col justify-between relative overflow-hidden min-h-[480px] bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#020617]">
              {/* Roof Simulation Display */}
              <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4 z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">Live Simulation Rendering</span>
                </div>
                <span className="text-xs font-mono text-[#FDB813] font-bold">{panelCount} Panels • {totalCapacityKW} kWp</span>
              </div>

              {/* 3D Graphic Canvas Representation */}
              <div className="flex-1 flex items-center justify-center my-6 relative z-10">
                <div 
                  className="w-full max-w-md aspect-[4/3] rounded-3xl p-6 relative flex flex-col items-center justify-center transition-all duration-500 border border-white/10 shadow-2xl"
                  style={{
                    background: roofType === 'flat' 
                      ? 'linear-gradient(145deg, #1E293B, #0F172A)' 
                      : roofType === 'pitched'
                      ? 'linear-gradient(145deg, #334155, #1E293B)'
                      : 'linear-gradient(145deg, #0F172A, #020617)',
                    transform: `rotate(${tiltAngle > 25 ? (tiltAngle - 20) * 0.5 : 0}deg)`,
                  }}
                >
                  <div className="absolute top-4 left-4 text-[10px] font-bold text-white/50 uppercase tracking-widest">
                    Roof Type: {roofType.toUpperCase()} | Tilt: {tiltAngle}°
                  </div>

                  {/* Panel Grid Layout */}
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 w-full max-w-xs my-auto">
                    {Array.from({ length: Math.min(panelCount, 24) }).map((_, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: idx * 0.02 }}
                        className="aspect-[3/4] rounded-md bg-[#0F172A] border border-[#FDB813]/60 shadow-lg relative overflow-hidden group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FDB813]/20 to-transparent" />
                        <div className="w-full h-full border-t border-b border-[#FDB813]/30 my-1" />
                      </motion.div>
                    ))}
                  </div>

                  {/* Sun ray indicator */}
                  <div className="absolute top-3 right-4 flex items-center gap-1.5 text-xs text-[#FDB813]">
                    <Sun size={18} className="animate-spin [animation-duration:12s]" />
                    <span className="font-bold">{orientation}</span>
                  </div>
                </div>
              </div>

              {/* Bottom Canvas Telemetry Bar */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-center z-10">
                <div>
                  <div className="text-white/40 text-[10px] uppercase font-semibold">Daily Output</div>
                  <div className="text-lg font-display font-bold text-[#FDB813]">{dailyKWh} kWh</div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px] uppercase font-semibold">Annual Energy</div>
                  <div className="text-lg font-display font-bold text-[#10B981]">{annualKWh.toLocaleString()} kWh</div>
                </div>
                <div>
                  <div className="text-white/40 text-[10px] uppercase font-semibold">CO₂ Prevented</div>
                  <div className="text-lg font-display font-bold text-[#2563EB]">{co2OffsetTons} Tons/Yr</div>
                </div>
              </div>
            </div>

            {/* Controls Panel - 5 cols */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card p-6">
                <h3 className="text-xl font-display font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
                  <Sliders size={20} className="text-[#FDB813]" /> Configurator Controls
                </h3>

                <div className="space-y-6">
                  {/* Panel Count Slider */}
                  <div>
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      <span>Solar Panels Count</span>
                      <span className="text-[#FDB813] font-bold text-base">{panelCount} Panels ({totalCapacityKW} kW)</span>
                    </div>
                    <input
                      type="range" min={4} max={40} step={2}
                      value={panelCount}
                      onChange={(e) => setPanelCount(parseInt(e.target.value))}
                      className="w-full h-2 rounded-full cursor-pointer accent-[#FDB813]"
                    />
                    <div className="flex justify-between text-[10px] text-[var(--text-muted)] mt-1">
                      <span>4 Panels (1.6kW)</span>
                      <span>40 Panels (16kW)</span>
                    </div>
                  </div>

                  {/* Panel Model Selector */}
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Panel Model</label>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: 'Waaree 400W PERC', watt: 400 },
                        { name: 'Vikram 550W Bifacial', watt: 550 },
                      ].map((m) => (
                        <button
                          key={m.watt}
                          onClick={() => setPanelWattage(m.watt)}
                          className={`p-3 rounded-xl border text-xs font-bold transition-all text-left ${
                            panelWattage === m.watt 
                              ? 'border-[#FDB813] bg-[#FDB813]/10 text-[#FDB813]' 
                              : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          <div>{m.name}</div>
                          <div className="text-[10px] opacity-70 mt-0.5">{m.watt} Watts / Panel</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Roof Structure Type */}
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Roof Structure</label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'flat', label: 'Flat RCC' },
                        { id: 'pitched', label: 'Pitched Tile' },
                        { id: 'commercial', label: 'Industrial Metal' },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setRoofType(t.id as any)}
                          className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                            roofType === t.id
                              ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#2563EB]'
                              : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tilt Angle Slider */}
                  <div>
                    <div className="flex justify-between items-center text-sm font-semibold text-[var(--text-secondary)] mb-2">
                      <span>Mounting Tilt Angle</span>
                      <span className="text-[#10B981] font-bold">{tiltAngle}°</span>
                    </div>
                    <input
                      type="range" min={10} max={45} step={1}
                      value={tiltAngle}
                      onChange={(e) => setTiltAngle(parseInt(e.target.value))}
                      className="w-full h-2 rounded-full cursor-pointer accent-[#10B981]"
                    />
                  </div>

                  {/* Orientation */}
                  <div>
                    <label className="block text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider mb-2">Orientation Facing</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['South', 'South-West', 'East-West'] as const).map((o) => (
                        <button
                          key={o}
                          onClick={() => setOrientation(o)}
                          className={`py-2 px-2 rounded-xl border text-xs font-semibold transition-all ${
                            orientation === o
                              ? 'border-[#FF8C42] bg-[#FF8C42]/10 text-[#FF8C42]'
                              : 'border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-secondary)]'
                          }`}
                        >
                          {o}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Quotation Summary Card */}
              <div className="glass-card p-6 border-t-4 border-[#FDB813]">
                <h4 className="font-bold text-[var(--text-primary)] text-sm mb-4">Financial Summary</h4>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Gross System Cost:</span>
                    <span className="font-bold text-[var(--text-primary)]">₹{systemCostINR.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-[#10B981]">
                    <span>Govt. Subsidy Assistance:</span>
                    <span className="font-bold">-₹{subsidyINR.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold border-t border-[var(--border-color)] pt-2 text-[#FDB813]">
                    <span>Net Investment:</span>
                    <span>₹{netCostINR.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-[var(--text-secondary)]">Estimated Payback Period:</span>
                    <span className="font-bold text-[#2563EB]">{paybackYears} Years</span>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button
                    variant="solar" size="md" fullWidth
                    onClick={() => toast.success(`Configuration for ${totalCapacityKW}kW system saved!`)}
                  >
                    Save & Get Quote
                  </Button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </motion.div>
  )
}

export default RooftopConfigurator
