import React from 'react'
import { Box, Plus, Edit, Trash2 } from 'lucide-react'
import Sidebar from '@/components/layout/Sidebar'
import Button from '@/components/ui/Button'

const AdminProducts: React.FC = () => {
  return (
    <div className="min-h-screen flex bg-[var(--bg-primary)]">
      <Sidebar role="admin" />
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-display font-bold text-[var(--text-primary)]">Product Inventory Management</h1>
          <Button variant="solar" size="sm" leftIcon={<Plus size={14} />}>Add Product</Button>
        </div>
        <div className="glass-card p-6">
          <table className="w-full text-left text-sm text-[var(--text-secondary)]">
            <thead className="border-b border-[var(--border-color)] text-xs uppercase text-[var(--text-muted)]">
              <tr><th className="py-3">Product Name</th><th>Category</th><th>Brand</th><th>Price</th><th>Stock</th><th>Action</th></tr>
            </thead>
            <tbody>
              <tr className="border-b border-[var(--border-color)]">
                <td className="py-3 font-bold text-[var(--text-primary)]">SolarMax Pro 400W</td>
                <td>Solar Panel</td><td>Waaree</td><td>₹18,500</td><td className="text-emerald-400 font-bold">142 Units</td>
                <td><button className="text-xs text-[#2563EB] font-bold">Edit</button></td>
              </tr>
              <tr className="border-b border-[var(--border-color)]">
                <td className="py-3 font-bold text-[var(--text-primary)]">PowerTech 5kW Hybrid</td>
                <td>Inverter</td><td>Growatt</td><td>₹45,000</td><td className="text-emerald-400 font-bold">68 Units</td>
                <td><button className="text-xs text-[#2563EB] font-bold">Edit</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}

export default AdminProducts
