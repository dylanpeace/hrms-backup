import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import AdminLayout from './layouts/AdminLayout'
import EmployeeLayout from './layouts/EmployeeLayout'

export default function App() {
  const [user, setUser] = useState(null)
  const [adminPage, setAdminPage] = useState('dashboard')
  const [employeePage, setEmployeePage] = useState('dashboard')

  if (!user) return <LoginPage onLogin={setUser} />

  if (user.role === 'admin') {
    return (
      <AdminLayout
        user={user}
        currentPage={adminPage}
        onNavigate={setAdminPage}
        onLogout={() => {
          setUser(null)
          setAdminPage('dashboard')
        }}
      />
    )
  }

  return (
    <EmployeeLayout
      user={user}
      currentPage={employeePage}
      onNavigate={setEmployeePage}
      onLogout={() => {
        setUser(null)
        setEmployeePage('dashboard')
      }}
    />
  )
}
