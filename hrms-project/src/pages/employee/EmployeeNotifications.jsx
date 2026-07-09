import { Bell, Sparkles, CalendarDays, BadgeCheck, CircleAlert } from 'lucide-react'

const notifications = [
  { id: 1, title: 'Payroll Reminder', body: 'Your payslip for July is ready to review.', time: '10 mins ago', type: 'info' },
  { id: 2, title: 'Attendance Review', body: 'Your late arrival for July 7 was logged and needs approval.', time: '1 hour ago', type: 'warning' },
  { id: 3, title: 'Training Invitation', body: 'Join the employee wellness webinar this Friday.', time: '3 hours ago', type: 'success' },
]

const iconByType = {
  info: Bell,
  warning: CircleAlert,
  success: BadgeCheck,
}

export default function EmployeeNotifications() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#820A78', fontWeight: 700 }}><Bell size={16} /> Notifications</div>
          <div style={{ fontSize: 13, color: '#6b7280', marginTop: 4 }}>Keep track of important updates and reminders from HR.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af' }}><Sparkles size={14} /> 3 new</div>
      </div>
      {notifications.map((item) => {
        const Icon = iconByType[item.type]
        return (
          <div key={item.id} style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16, display: 'flex', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: 3, background: '#f7e8fb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={18} color="#820A78" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong>{item.title}</strong>
                <span style={{ fontSize: 11, color: '#9ca3af' }}>{item.time}</span>
              </div>
              <div style={{ marginTop: 4, color: '#6b7280', fontSize: 13 }}>{item.body}</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
