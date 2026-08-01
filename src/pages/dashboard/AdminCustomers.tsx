import React from 'react'
import { Users, Mail, Phone, MapPin } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'

const AdminCustomers: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <h1 className="text-3xl font-display font-bold text-[var(--text-primary)] mb-6">Customer Directory</h1>
        <div className="glass-card p-6">
          <table className="w-full text-left text-sm text-[var(--text-secondary)]">
            <thead className="border-b border-[var(--border-color)] text-xs uppercase text-[var(--text-muted)]">
              <tr><th className="py-3">Name</th><th>Contact</th><th>Location</th><th>System Capacity</th><th>Status</th></tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--border-color)]">
                <td className="py-3 font-bold text-[var(--text-primary)]">Rajesh Kumar</td>
                <td>rajesh@kumarsteel.com</td><td>Pune, MH</td><td>250 kW</td><td><span className="text-emerald-400 font-bold text-xs">Active</span></td>
              </tr>
              <tr className="border-b border-[var(--border-color)]">
                <td className="py-3 font-bold text-[var(--text-primary)]">Priya Sharma</td>
                <td>priya@gmail.com</td><td>Bengaluru, KA</td><td>10 kW</td><td><span className="text-emerald-400 font-bold text-xs">Active</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default AdminCustomers
