import { useState } from 'react'
import { Search, Plus, CheckCircle, Clock, UserCog } from 'lucide-react'

const initialEmployeeList = [
  { id: 'EMP-001', name: 'Maria Santos', role: 'Operations Manager', department: 'Operations', status: 'active' },
  { id: 'EMP-002', name: 'Mark Villanueva', role: 'Sales Manager', department: 'Sales', status: 'active' },
  { id: 'EMP-003', name: 'Rizal Bautista', role: 'IT Support', department: 'IT', status: 'probation' },
]

const statusMeta = {
  active: { label: 'Active', color: '#22C55E', Icon: CheckCircle },
  probation: { label: 'Probation', color: '#C89A45', Icon: Clock },
}

export default function EmployeeManagement() {
  const [search, setSearch] = useState('')
  const [employees] = useState(initialEmployeeList)

  const filtered = employees.filter((employee) => `${employee.name} ${employee.role} ${employee.department}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottom: '1px solid #ececec' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
          <Search size={15} color="#9ca3af" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employees…" style={{ border: 'none', outline: 'none', width: '100%' }} />
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: 8, border: 'none', background: '#820A78', color: '#fff', borderRadius: 3, padding: '8px 12px', cursor: 'pointer' }}><Plus size={15} /> Add Employee</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.2fr 1fr 100px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #ececec', background: '#fafafa', fontSize: 12, color: '#9ca3af', fontWeight: 700 }}>
        <span>Employee</span><span>Position</span><span>Department</span><span>Status</span>
      </div>
      {filtered.map((employee) => {
        const meta = statusMeta[employee.status]
        const Icon = meta.Icon
        return (
          <div key={employee.id} style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.2fr 1fr 100px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #f3f4f6', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 34, height: 34, borderRadius: 3, background: '#820A78', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{employee.name.charAt(0)}</div>
              <div>
                <div style={{ fontWeight: 700 }}>{employee.name}</div>
                <div style={{ fontSize: 12, color: '#9ca3af' }}>{employee.id}</div>
              </div>
            </div>
            <div>{employee.role}</div>
            <div>{employee.department}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: meta.color }}><Icon size={13} /> {meta.label}</div>
          </div>
        )
      })}
    </div>
  )
}
