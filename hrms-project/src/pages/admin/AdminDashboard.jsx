import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { Users, UserCheck, UserPlus, CalendarCheck, Clock, Briefcase, Bot, Mic, CheckCircle, BarChart2, Eye, PlusCircle, TrendingUp } from 'lucide-react'

const P = '#820A78'
const G = '#C89A45'
const GR = '#22C55E'
const RE = '#EF4444'
const AM = '#F59E0B'

const kpis = [
  { label: 'Total Employees', value: '248', Icon: Users, change: '+12', up: true, color: P },
  { label: 'Active Employees', value: '231', Icon: UserCheck, change: '+8', up: true, color: GR },
  { label: "Today's Attendance", value: '196', Icon: CalendarCheck, change: '-3', up: false, color: P },
  { label: 'Pending Interviews', value: '6', Icon: Mic, change: '+1', up: true, color: G },
]

const empGrowth = [
  { month: 'Jan', employees: 198 }, { month: 'Feb', employees: 205 }, { month: 'Mar', employees: 211 }, { month: 'Apr', employees: 219 }, { month: 'May', employees: 230 }, { month: 'Jun', employees: 241 }, { month: 'Jul', employees: 248 },
]

const attendanceTrend = [
  { day: 'Mon', present: 220, absent: 11, late: 9 }, { day: 'Tue', present: 218, absent: 13, late: 7 }, { day: 'Wed', present: 225, absent: 8, late: 5 }, { day: 'Thu', present: 215, absent: 16, late: 11 }, { day: 'Fri', present: 196, absent: 28, late: 8 },
]

const departments = [
  { name: 'Operations', value: 89, color: P }, { name: 'IT', value: 52, color: G }, { name: 'Finance', value: 34, color: GR }, { name: 'HR', value: 21, color: '#a50d99' }, { name: 'Sales', value: 52, color: AM },
]

export default function AdminDashboard({ user, onNavigate }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ background: '#fff', borderRadius: 3, padding: 18, border: '1px solid #e5e7eb' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ margin: 0, color: '#111827', fontSize: 24 }}>👋 Good afternoon</h2>
            <h1 style={{ margin: '8px 0 0', color: '#111827', fontSize: 32, fontWeight: 800 }}>{user.name}</h1>
            <p style={{ margin: '4px 0 0', color: '#6b7280', fontSize: 14 }}>Administrator - Full system access</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, textAlign: 'right' }}>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#111827' }}>248</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Total</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#111827' }}>196</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>Present</div>
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#111827' }}>12</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>On Leave</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        {kpis.map((kpi) => {
          const Icon = kpi.Icon
          return (
            <div key={kpi.label} style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 3, background: `${kpi.color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={16} color={kpi.color} />
                </div>
                <span style={{ color: kpi.up ? GR : RE, fontSize: 12, fontWeight: 700 }}>{kpi.change}</span>
              </div>
              <div style={{ fontSize: 24, fontWeight: 800 }}>{kpi.value}</div>
              <div style={{ fontSize: 12, color: '#6b7280' }}>{kpi.label}</div>
            </div>
          )
        })}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', color: '#111827' }}>Employee Growth</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={empGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip />
              <Area type="monotone" dataKey="employees" stroke={P} fill={`${P}20`} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', color: '#111827' }}>Departments</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={departments} dataKey="value" innerRadius={40} outerRadius={70} stroke="none">
                {departments.map((entry, index) => <Cell key={index} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', color: '#111827' }}>Weekly Attendance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={attendanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <YAxis tick={{ fontSize: 12, fill: '#9ca3af' }} />
              <Tooltip />
              <Bar dataKey="present" fill={P} />
              <Bar dataKey="late" fill={G} />
              <Bar dataKey="absent" fill={RE} />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 16 }}>
          <h3 style={{ margin: '0 0 10px', color: '#111827' }}>Quick Actions</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            {[{ Icon: PlusCircle, label: 'Add Employee' }, { Icon: Bot, label: 'View Applicants' }, { Icon: CalendarCheck, label: 'Attendance' }, { Icon: BarChart2, label: 'Reports' }].map(({ Icon, label }) => (
              <button key={label} onClick={() => onNavigate('employees')} style={{ display: 'flex', alignItems: 'center', gap: 8, border: '1px solid #e5e7eb', background: '#fff', borderRadius: 3, padding: '12px 10px', cursor: 'pointer' }}>
                <Icon size={16} color={P} />
                <span style={{fontSize: 13}}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
