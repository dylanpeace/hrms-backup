import { useState } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Search, Download, CheckCircle, Clock, XCircle, Users, TrendingUp, Timer, CalendarDays, Filter, Edit2 } from 'lucide-react'

const PURPLE = '#820A78'
const GOLD = '#C89A45'
const GREEN = '#22C55E'
const RED = '#EF4444'

const allRecords = [
  { name: 'Maria Santos', dept: 'Operations', in: '08:02', out: '17:05', hours: '9h 3m', status: 'On Time', site: 'HQ', date: 'Jul 8' },
  { name: 'Carlo Mendoza', dept: 'IT', in: '09:14', out: '18:00', hours: '8h 46m', status: 'Late', site: 'HQ', date: 'Jul 8' },
  { name: 'Ana Reyes', dept: 'Finance', in: '07:58', out: '17:00', hours: '9h 2m', status: 'On Time', site: 'HQ', date: 'Jul 8' },
  { name: 'Luisa Garcia', dept: 'HR', in: '—', out: '—', hours: '—', status: 'Absent', site: '—', date: 'Jul 8' },
]

const weeklyTrend = [{ day: 'Mon', onTime: 198, late: 9, absent: 11 }, { day: 'Tue', onTime: 202, late: 7, absent: 8 }, { day: 'Wed', onTime: 210, late: 5, absent: 8 }, { day: 'Thu', onTime: 193, late: 12, absent: 15 }, { day: 'Fri', onTime: 185, late: 11, absent: 24 }]
const monthlyRate = [{ week: 'W1', rate: 96.2 }, { week: 'W2', rate: 94.1 }, { week: 'W3', rate: 97.3 }, { week: 'W4', rate: 93.8 }]

const statusStyle = {
  'On Time': { color: GREEN, bg: '#F0FDF4', Icon: CheckCircle },
  Late: { color: GOLD, bg: `${GOLD}15`, Icon: Clock },
  Absent: { color: RED, bg: '#FEF2F2', Icon: XCircle },
}

export default function AdminAttendance() {
  const [search, setSearch] = useState('')
  const filtered = allRecords.filter((row) => `${row.name} ${row.dept}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        {[{ label: 'Present Today', value: '196', Icon: Users, color: PURPLE }, { label: 'Late Arrivals', value: '8', Icon: Clock, color: GOLD }, { label: 'Absent Today', value: '24', Icon: XCircle, color: RED }, { label: 'Avg Hours', value: '8.7h', Icon: Timer, color: PURPLE }].map((item) => {
          const Icon = item.Icon
          return (
            <div key={item.label} style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 40, height: 40, borderRadius: 3, background: `${item.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={18} color={item.color} />
              </div>
              <div>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{item.value}</div>
                <div style={{ fontSize: 12, color: '#6b7280' }}>{item.label}</div>
              </div>
            </div>
          )
        })}
      </div>
      <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderBottom: '1px solid #ececec' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
            <Search size={15} color="#9ca3af" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search employees…" style={{ border: 'none', outline: 'none', width: '100%' }} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button style={styles.ghostButton}><Filter size={13} /> Filter</button>
            <button style={styles.primaryButton}><Download size={13} /> Export CSV</button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 70px 70px 80px 100px 70px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #ececec', background: '#fafafa', fontSize: 12, color: '#9ca3af', fontWeight: 700 }}>
          <span>Employee</span><span>Department</span><span>In</span><span>Out</span><span>Hours</span><span>Status</span><span>Actions</span>
        </div>
        {filtered.map((row, index) => {
          const st = statusStyle[row.status]
          const Icon = st.Icon
          return (
            <div key={index} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 70px 70px 80px 100px 70px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #f3f4f6', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 32, height: 32, borderRadius: 3, background: PURPLE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>{row.name.charAt(0)}</div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{row.name}</div>
                  <div style={{ fontSize: 11, color: '#9ca3af' }}>{row.date} · {row.site}</div>
                </div>
              </div>
              <div style={{ color: '#6b7280' }}>{row.dept}</div>
              <div>{row.in}</div>
              <div>{row.out}</div>
              <div>{row.hours}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: st.color }}>
                <Icon size={13} /> {row.status}
              </div>
              <button style={styles.ghostButton}><Edit2 size={11} /> Edit</button>
            </div>
          )
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px' }}>Weekly Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip />
              <Bar dataKey="onTime" fill={PURPLE} />
              <Bar dataKey="late" fill={GOLD} />
              <Bar dataKey="absent" fill={RED} />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px' }}>Monthly Attendance Rate (%)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyRate}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis domain={[88, 100]} tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip />
              <Line type="monotone" dataKey="rate" stroke={GOLD} strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

const styles = {
  primaryButton: { display: 'flex', alignItems: 'center', gap: 6, border: 'none', borderRadius: 3, background: PURPLE, color: '#fff', padding: '8px 10px', cursor: 'pointer' },
  ghostButton: { display: 'flex', alignItems: 'center', gap: 6, border: '1px solid #e5e7eb', background: '#fff', borderRadius: 3, padding: '8px 10px', cursor: 'pointer', color: '#6b7280' },
}
