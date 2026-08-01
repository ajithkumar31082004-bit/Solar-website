import React from 'react'
import { FileText, Download, CheckCircle, Clock } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import Button from '@/components/ui/Button'

const mockInvoices = [
  { id: 'INV-2024-001', number: 'INV-2024-001', date: '15 Jan 2024', amount: 350000, status: 'Paid' },
  { id: 'INV-2024-014', number: 'INV-2024-014', date: '01 Mar 2024', amount: 12500, status: 'Pending' },
]

const Invoices: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="customer" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">Invoices & Statements</h1>
        <div className="space-y-4">
          {mockInvoices.map((inv) => (
            <div key={inv.id} className="glass-card p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <FileText size={18} className="text-[#FDB813]" />
                  <span className="font-bold text-lg text-[var(--text-primary)]">{inv.number}</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${inv.status === 'Paid' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                    {inv.status}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)]">Issued: {inv.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-display font-bold text-lg text-[#FDB813]">₹{inv.amount.toLocaleString('en-IN')}</span>
                <Button variant="glass" size="sm" leftIcon={<Download size={14} />}>
                  PDF
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}

export default Invoices
