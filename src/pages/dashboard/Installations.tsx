import React from 'react'
import { Zap, CheckCircle, Clock, MapPin, Wrench } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'

const mockInstallations = [
  { id: 'INST-101', capacity: '6 kW', type: 'Residential On-Grid', date: '15 Jan 2024', status: 'Completed', technician: 'Rahul Verma', location: 'Jayanagar, Bengaluru' },
  { id: 'INST-108', capacity: '10 kW', type: 'Commercial Hybrid', date: '28 Feb 2024', status: 'In Progress', technician: 'Amit Patel', location: 'Koramangala, Bengaluru' },
]

const Installations: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="customer" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">My Solar Installations</h1>
        <div className="space-y-4">
          {mockInstallations.map((item) => (
            <div key={item.id} className="glass-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg text-[var(--text-primary)]">{item.id}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${item.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                    {item.status}
                  </span>
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{item.type} • {item.capacity}</p>
                <p className="text-xs text-[var(--text-muted)] mt-1 flex items-center gap-1"><MapPin size={12} /> {item.location} • Tech: {item.technician}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-[var(--text-muted)]">Installed: {item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Installations
