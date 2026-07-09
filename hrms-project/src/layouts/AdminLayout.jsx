import { useState } from 'react'
import { Search, Bell } from 'lucide-react'
import AdminSidebar from '../components/AdminSidebar'
import AvatarMenu from '../components/AvatarMenu'
import AdminDashboard from '../pages/admin/AdminDashboard'
import Recruitment from '../pages/Recruitment'
import AdminAttendance from '../pages/admin/AdminAttendance'
import EmployeeManagement from '../pages/admin/EmployeeManagement'

const pageTitles = {
  dashboard: 'Dashboard',
  recruitment: 'Recruitment',
  attendance: 'Attendance Management',
  employees: 'Employee Management',
}

export default function AdminLayout({ user, currentPage, onNavigate, onLogout }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div style={styles.shell}>
      <AdminSidebar currentPage={currentPage} onNavigate={onNavigate} collapsed={collapsed} onToggle={() => setCollapsed((value) => !value)} userName={user.name} />
      <div style={styles.main}>
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <h1 style={styles.title}>{pageTitles[currentPage]}</h1>
          </div>
          <div style={styles.headerCenter}>
            <div style={styles.searchContainer}>
              <Search size={16} color="#6b7280" />
              <input type="text" placeholder="Search..." style={styles.searchInput} />
            </div>
          </div>
          <div style={styles.headerRight}>
            <button style={styles.iconButton}>
              <Bell size={18} color="#6b7280" />
            </button>
            <AvatarMenu name={user.name} role="Administrator" onProfile={() => onNavigate('employees')} onLogout={onLogout} />
          </div>
        </header>
        <main style={styles.content}>
          {currentPage === 'dashboard' && <AdminDashboard user={user} onNavigate={onNavigate} />}
          {currentPage === 'recruitment' && <Recruitment />}
          {currentPage === 'attendance' && <AdminAttendance />}
          {currentPage === 'employees' && <EmployeeManagement />}
        </main>
      </div>
    </div>
  )
}

const styles = {
  shell: { display: 'flex', height: '100vh', background: '#f5f5f7' },
  main: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 },
  header: { display: 'flex', alignItems: 'center', gap: 16, padding: '12px 24px', borderBottom: '1px solid #ececec', background: '#fff', justifyContent: 'space-between' },
  headerLeft: { minWidth: 200 },
  title: { margin: 0, color: '#111827', fontSize: 18, fontWeight: 600 },
  subtitle: { margin: '4px 0 0', color: '#6b7280', fontSize: 13 },
  headerCenter: { flex: 1, display: 'flex', justifyContent: 'center', maxWidth: 400 },
  searchContainer: { display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px', background: '#f3f4f6', borderRadius: 3, width: '100%' },
  searchInput: { border: 'none', background: 'transparent', outline: 'none', fontSize: 14, flex: 1, fontFamily: 'inherit' },
  headerRight: { display: 'flex', alignItems: 'center', gap: 12 },
  iconButton: { width: 36, height: 36, borderRadius: 3, border: '1px solid #ececec', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  content: { flex: 1, overflow: 'auto', padding: 24 },
}
