import React, { useState } from 'react'
import { Wrench, Plus, Clock, CheckCircle } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import Button from '@/components/ui/Button'
import toast from 'react-hot-toast'

const mockTickets = [
  { id: 'TKT-104', title: 'Routine Panel Cleaning & Inspection', type: 'Maintenance', status: 'Assigned', priority: 'Medium', date: '28 Feb 2024' },
]

const ServiceRequests: React.FC = () => {
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Service ticket created! Technician assigned.')
    setShowModal(false)
  }

  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="customer" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-display font-bold text-[var(--text-primary)]">Service Tickets</h1>
          <Button variant="solar" size="sm" leftIcon={<Plus size={14} />} onClick={() => setShowModal(true)}>
            Create New Ticket
          </Button>
        </div>

        <div className="space-y-4">
          {mockTickets.map((t) => (
            <div key={t.id} className="glass-card p-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-base text-[var(--text-primary)]">{t.title}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2563EB]/10 text-[#2563EB]">{t.priority} Priority</span>
                </div>
                <div className="text-xs text-[var(--text-muted)]">Ticket: {t.id} • Category: {t.type} • Created: {t.date}</div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-400">{t.status}</span>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="glass-card p-6 w-full max-w-md">
              <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">Create Service Ticket</h2>
              <form onSubmit={handleCreate} className="space-y-4">
                <input
                  type="text" required placeholder="Issue Title (e.g. Panel Cleaning)"
                  value={title} onChange={e => setTitle(e.target.value)}
                  className="input-premium"
                />
                <textarea rows={3} placeholder="Describe the issue..." className="input-premium" />
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="glass" size="sm" onClick={() => setShowModal(false)}>Cancel</Button>
                  <Button variant="solar" size="sm">Submit Ticket</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default ServiceRequests
