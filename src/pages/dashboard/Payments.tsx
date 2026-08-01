import React from 'react'
import { DollarSign, CheckCircle, CreditCard } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'

const mockPayments = [
  { id: 'PAY-881', date: '15 Jan 2024', method: 'UPI / NetBanking', amount: 70000, status: 'Success', note: 'Down Payment 6kW System' },
  { id: 'PAY-904', date: '15 Feb 2024', method: 'Auto-Debit EMI', amount: 5400, status: 'Success', note: 'Monthly EMI 1/60' },
]

const Payments: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="customer" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">Payment History</h1>
        <div className="glass-card p-6">
          <div className="space-y-4">
            {mockPayments.map((p) => (
              <div key={p.id} className="flex items-center justify-between py-3 border-b border-[var(--border-color)]">
                <div>
                  <div className="font-bold text-sm text-[var(--text-primary)]">{p.note}</div>
                  <div className="text-xs text-[var(--text-muted)]">{p.date} • {p.method}</div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-sm text-[#10B981]">₹{p.amount.toLocaleString('en-IN')}</div>
                  <span className="text-[10px] font-semibold text-emerald-400">Success</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Payments
