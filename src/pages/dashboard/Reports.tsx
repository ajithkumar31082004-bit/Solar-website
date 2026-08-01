import React from 'react'
import { FileText, Download } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import Button from '@/components/ui/Button'

const Reports: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">System & Financial Reports</h1>
        <div className="space-y-4">
          {['Monthly Financial Revenue Q1', 'MNRE Subsidy Audit 2024', 'Panel Efficiency Performance Metrics'].map((r) => (
            <div key={r} className="glass-card p-6 flex items-center justify-between">
              <div>
                <div className="font-bold text-[var(--text-primary)]">{r}</div>
                <div className="text-xs text-[var(--text-muted)]">Generated: 01 Mar 2024 • PDF / Excel</div>
              </div>
              <div className="flex gap-2">
                <Button variant="solar" size="sm" leftIcon={<Download size={14} />}>Export PDF</Button>
                <Button variant="glass" size="sm" leftIcon={<Download size={14} />}>Export Excel</Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Reports
