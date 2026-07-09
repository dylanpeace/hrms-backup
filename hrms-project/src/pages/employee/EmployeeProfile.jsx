import { UserCircle2, Mail, Phone, Briefcase, Building2, CalendarDays, BadgeCheck, Sparkles } from 'lucide-react'

export default function EmployeeProfile({ user }) {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: 3, background: 'linear-gradient(135deg, #820A78 0%, #C89A45 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><UserCircle2 size={36} /></div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#111827' }}>{user.name}</div>
          <div style={{ color: '#6b7280', marginTop: 4 }}>{user.position || 'Operations Specialist'} · {user.department || 'Operations'}</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 10, color: '#820A78', fontSize: 13, fontWeight: 700 }}><BadgeCheck size={15} /> Active Employee</div>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <h3 style={{ margin: 0 }}>Personal Information</h3>
          <div style={{ color: '#820A78', fontSize: 12, fontWeight: 700 }}><Sparkles size={14} /> Verified</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {[{ label: 'Email', value: user.email || 'maria@eminence.com', Icon: Mail }, { label: 'Phone', value: user.phone || '+63 912 345 6789', Icon: Phone }, { label: 'Department', value: user.department || 'Operations', Icon: Building2 }, { label: 'Employee ID', value: user.id || 'EMP-004', Icon: Briefcase }].map((item) => {
            const Icon = item.Icon
            return (
              <div key={item.label} style={{ background: '#f8fafc', borderRadius: 3, padding: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6b7280', fontSize: 12 }}><Icon size={14} /> {item.label}</div>
                <div style={{ marginTop: 6, fontWeight: 700 }}>{item.value}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
