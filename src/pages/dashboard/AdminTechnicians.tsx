import React from 'react'
import { Wrench, Star, Phone, CheckCircle } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'

const AdminTechnicians: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">Field Technicians Roster</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-card p-6 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FDB813]/20 text-[#FDB813] font-bold flex items-center justify-center">RV</div>
            <div>
              <h3 className="font-bold text-[var(--text-primary)]">Rahul Verma</h3>
              <p className="text-xs text-[var(--text-muted)]">Senior Solar Installer • 4.9★ (142 Jobs)</p>
              <span className="text-[10px] font-bold text-emerald-400">Available • Bengaluru Region</span>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default AdminTechnicians
