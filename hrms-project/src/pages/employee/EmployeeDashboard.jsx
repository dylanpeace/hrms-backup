import { useEffect, useState } from 'react'
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { CheckCircle, XCircle, AlertTriangle, Timer, MapPin, Wifi, CalendarDays, TrendingUp, Activity, Sun, Sunset, Moon } from 'lucide-react'

const P = '#820A78'
const G = '#C89A45'
const GR = '#22C55E'
const RE = '#EF4444'
const AM = '#F59E0B'

const monthlyTrend = [
  { month: 'Feb', present: 17, absent: 2, late: 3 },
  { month: 'Mar', present: 20, absent: 1, late: 2 },
  { month: 'Apr', present: 18, absent: 3, late: 1 },
  { month: 'May', present: 21, absent: 0, late: 2 },
  { month: 'Jun', present: 19, absent: 2, late: 1 },
  { month: 'Jul', present: 5, absent: 1, late: 0 },
]

const weeklyHours = [{ week: 'Jun 2', hours: 42.5 }, { week: 'Jun 9', hours: 39.0 }, { week: 'Jun 16', hours: 44.0 }, { week: 'Jun 23', hours: 40.5 }, { week: 'Jun 30', hours: 38.0 }]
const checkinData = [{ day: 'Mon', checkin: 7.9, checkout: 17.1 }, { day: 'Tue', checkin: 8.1, checkout: 17.3 }, { day: 'Wed', checkin: 7.8, checkout: 17.0 }, { day: 'Thu', checkin: 8.4, checkout: 17.5 }, { day: 'Fri', checkin: 8.0, checkout: 16.8 }]

export default function EmployeeDashboard({ user }) {
  const [time, setTime] = useState(new Date())
  const [checkedIn, setCheckedIn] = useState(false)
  const [checkInTime, setCheckInTime] = useState(null)

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const hour = time.getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const GreetIcon = hour < 12 ? Sun : hour < 17 ? Sunset : Moon
  const firstName = user.name.split(' ')[0]
  const timeStr = time.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const dateStr = time.toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#9ca3af' }}><GreetIcon size={15} /> {greeting}</div>
          <h2 style={{ margin: '4px 0 0', color: '#111827' }}>{firstName}</h2>
          <p style={{ margin: '4px 0 0', color: '#6b7280' }}>{user.position || 'Employee'} · {user.department || 'Operations'}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: P }}>{timeStr}</div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>{dateStr}</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12 }}>
        {[{ label: 'Days Present', value: '5', sub: 'July 2025', Icon: CheckCircle, color: GR }, { label: 'Days Absent', value: '1', sub: 'July 2025', Icon: XCircle, color: RE }, { label: 'Late Arrivals', value: '1', sub: 'July 2025', Icon: AlertTriangle, color: AM }, { label: 'Overtime Hours', value: '4.5', sub: 'July 2025', Icon: Timer, color: G }].map((item) => {
          const Icon = item.Icon
          return (
            <div key={item.label} style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 14 }}>
              <div style={{ width: 36, height: 36, borderRadius: 3, background: `${item.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 8 }}><Icon size={16} color={item.color} /></div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{item.value}</div>
              <div style={{ fontSize: 12, color: '#374151' }}>{item.label}</div>
              <div style={{ fontSize: 11, color: '#d1d5db' }}>{item.sub}</div>
            </div>
          )
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <h3 style={{ margin: 0 }}>Today's Attendance</h3>
            <div style={{ color: GR, fontSize: 12 }}>GPS Active</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#6b7280', fontSize: 13 }}><MapPin size={13} /> Eminence HQ, Makati City</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: GR, fontSize: 13, marginTop: 4 }}><Wifi size={13} /> Within 200m radius</div>
            </div>
            <button onClick={() => setCheckedIn((value) => !value)} style={{ border: 'none', borderRadius: 3, background: P, color: '#fff', padding: '10px 14px', cursor: 'pointer' }}>
              {checkedIn ? 'Check Out' : 'Check In'}
            </button>
          </div>
          {checkedIn && <div style={{ color: '#6b7280', fontSize: 13, marginBottom: 10 }}>Checked in at {checkInTime ? checkInTime.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' }) : '—'}</div>}
        </div>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px' }}>Attendance Rate</h3>
          <div style={{ fontSize: 32, fontWeight: 800, color: P }}>92%</div>
          <div style={{ fontSize: 12, color: '#6b7280' }}>Present 5 / 6 working days</div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}><h3 style={{ margin: 0 }}>Monthly Attendance Trend</h3><Activity size={14} color="#9ca3af" /></div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip />
              <Area type="monotone" dataKey="present" stroke={P} fill={`${P}20`} />
              <Area type="monotone" dataKey="late" stroke={G} fill="none" />
              <Area type="monotone" dataKey="absent" stroke={RE} fill="none" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}><h3 style={{ margin: 0 }}>Weekly Working Hours</h3><TrendingUp size={14} color="#9ca3af" /></div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklyHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
              <Tooltip />
              <Bar dataKey="hours" fill={P} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
