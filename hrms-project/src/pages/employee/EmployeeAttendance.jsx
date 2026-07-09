import { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { MapPin, CheckCircle, Clock, XCircle, Navigation, AlertCircle, Timer, CalendarDays, TrendingUp } from 'lucide-react'

const PURPLE = '#820A78'
const GOLD = '#C89A45'
const GREEN = '#22C55E'
const RED = '#EF4444'

const weeklyHours = [{ week: 'Jun W3', hours: 44 }, { week: 'Jun W4', hours: 40 }, { week: 'Jul W1', hours: 43 }, { week: 'Jul W2', hours: 18 }]
const myHistory = [{ date: 'Jul 8', day: 'Tuesday', in: '08:02', out: '17:05', hours: '9h 3m', status: 'On Time', site: 'HQ' }, { date: 'Jul 7', day: 'Monday', in: '09:14', out: '18:00', hours: '8h 46m', status: 'Late', site: 'HQ' }, { date: 'Jul 3', day: 'Wednesday', in: '—', out: '—', hours: '—', status: 'Absent', site: '—' }]

const statusStyle = {
  'On Time': { color: GREEN, Icon: CheckCircle },
  Late: { color: GOLD, Icon: Clock },
  Absent: { color: RED, Icon: XCircle },
}

export default function EmployeeAttendance({ user }) {
  const [now, setNow] = useState(new Date())
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState(null)
  const [checkOutTime, setCheckOutTime] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const handleAttendanceToggle = () => {
    const nextState = !checkedIn
    setCheckedIn(nextState)

    if (nextState) {
      setCheckInTime(now.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' }))
    } else {
      setCheckOutTime(now.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' }))
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        {[{ label: 'This Month Present', value: '18', Icon: CheckCircle, color: GREEN }, { label: 'Late Arrivals', value: '2', Icon: Clock, color: GOLD }, { label: 'Absences', value: '1', Icon: XCircle, color: RED }, { label: 'Total Hours', value: '161h', Icon: Timer, color: PURPLE }].map((item) => {
          const Icon = item.Icon
          return (
            <div key={item.label} style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 3, background: `${item.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon size={18} color={item.color} /></div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{item.value}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{item.label}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div style={{ background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div>
            <h3 style={{ margin: 0 }}>Today — {user.name}</h3>
            <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{now.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</div>
          </div>
          <div style={{ color: GREEN, fontSize: 12 }}>GPS Verified</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6b7280', fontSize: 13 }}><MapPin size={13} /> Eminence HQ, Makati City</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: GREEN, fontSize: 13, marginTop: 4 }}><Navigation size={13} /> Approved zone</div>
          </div>
          <button onClick={handleAttendanceToggle} style={{ border: 'none', borderRadius: 3, background: PURPLE, color: '#fff', padding: '10px 14px', cursor: 'pointer' }}>
            {checkedIn ? 'Check Out' : 'Check In'}
          </button>
        </div>
      </div>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <div style={{ padding: 14, borderBottom: '1px solid #ececec', fontWeight: 700 }}>My Attendance History</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 70px 70px 80px 100px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #ececec', background: '#fafafa', fontSize: 12, color: '#9ca3af', fontWeight: 700 }}>
          <span>Date</span><span>Location</span><span>In</span><span>Out</span><span>Hours</span><span>Status</span>
        </div>
        {myHistory.map((row, index) => {
          const st = statusStyle[row.status]
          const Icon = st.Icon
          return (
            <div key={index} style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 70px 70px 80px 100px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #f3f4f6', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700 }}>{row.date}</div>
                <div style={{ fontSize: 12, color: '#9ca3af' }}>{row.day}</div>
              </div>
              <div>{row.site}</div>
              <div>{row.in}</div>
              <div>{row.out}</div>
              <div>{row.hours}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: st.color }}><Icon size={13} /> {row.status}</div>
            </div>
          )
        })}
      </div>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
        <h3 style={{ margin: '0 0 10px' }}>Weekly Hours Worked</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={weeklyHours}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
            <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <YAxis domain={[30, 50]} tick={{ fontSize: 12, fill: '#9ca3af' }} />
            <Tooltip />
            <Line type="monotone" dataKey="hours" stroke={PURPLE} strokeWidth={2.5} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
