import { LayoutDashboard, Users, CalendarCheck, UserCog, Settings, PanelLeftClose, Menu } from 'lucide-react'
import logo from '../assets/eminencelogo.png'

const BRAND = '#820A78'
const GOLD = '#C89A45'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { id: 'recruitment', label: 'Recruitment', Icon: Users },
  { id: 'attendance', label: 'Attendance', Icon: CalendarCheck },
  { id: 'employees', label: 'Employee Management', Icon: UserCog },
  { id: 'settings', label: 'Settings', Icon: Settings },
]

export default function AdminSidebar({ currentPage, onNavigate, collapsed, onToggle, userName }) {
  return (
    <aside style={{ ...styles.sidebar, width: collapsed ? 72 : 256 }}>
      <div style={{ ...styles.branding, justifyContent: collapsed ? 'center' : 'space-between' }}>
        {!collapsed && <img src={logo} alt="Eminence" style={styles.logo} />}
        <button onClick={onToggle} style={styles.toggle}>
          {collapsed ? <Menu size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>
      <nav style={styles.nav}>
        {navItems.map(({ id, label, Icon }) => {
          const active = currentPage === id
          return (
            <button key={id} onClick={() => onNavigate(id)} style={{ ...styles.navButton, ...(active ? styles.navButtonActive : {}) }} title={collapsed ? label : ''}>
              <Icon size={16} />
              {!collapsed && <span>{label}</span>}
            </button>
          )
        })}
      </nav>
      <div style={{ ...styles.userBox, alignItems: collapsed ? 'center' : 'flex-start' }}>
        <div style={{ color: '#fff', fontWeight: 700, fontSize: collapsed ? 12 : 14 }}>{collapsed ? userName.split(' ')[0][0] + userName.split(' ')[1][0] : userName}</div>
        {!collapsed && <div style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12 }}>Administrator</div>}
      </div>
    </aside>
  )
}

const styles = {
  sidebar: { flexShrink: 0, height: '100%', background: 'linear-gradient(170deg, #9E1094 0%, #820A78 42%, #4E0649 100%)', color: '#fff', display: 'flex', flexDirection: 'column', transition: 'width 220ms ease' },
  branding: { display: 'flex', alignItems: 'center', padding: '16px 12px', borderBottom: '1px solid rgba(255,255,255,0.12)' },
  logo: { height: 40, width: 'auto', borderRadius: 3 },
  toggle: { width: 34, height: 34, borderRadius: 3, border: '1px solid rgba(255,255,255,0.22)', background: 'rgba(255,255,255,0.13)', color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  nav: { display: 'flex', flexDirection: 'column', gap: 6, padding: 8, flex: 1 },
  navButton: { display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', border: 'none', borderRadius: 3, background: 'transparent', color: 'rgba(255,255,255,0.8)', cursor: 'pointer', textAlign: 'left', transition: 'all 200ms' },
  navButtonActive: { background: 'rgba(255,255,255,0.16)', color: '#fff', fontWeight: 700 },
  userBox: { padding: '14px 12px', borderTop: '1px solid rgba(255,255,255,0.12)', display: 'flex', flexDirection: 'column', gap: 4 },
}
