import { useEffect, useRef, useState } from 'react'
import { UserCircle, Settings, LogOut } from 'lucide-react'

const PURPLE = '#820A78'

export default function AvatarMenu({ name, role, onProfile, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setOpen((value) => !value)} style={styles.button} aria-label="Open profile menu">
        {name.charAt(0).toUpperCase()}
      </button>
      {open && (
        <div style={styles.menu}>
          <div style={styles.header}>
            <div style={{ fontWeight: 700 }}>{name}</div>
            <div style={{ color: '#9ca3af', fontSize: 12 }}>{role}</div>
          </div>
          <button onClick={() => { setOpen(false); onProfile() }} style={styles.item}><UserCircle size={15} /> My Profile</button>
          <button onClick={() => { setOpen(false); onProfile() }} style={styles.item}><Settings size={15} /> Profile Settings</button>
          <button onClick={() => { setOpen(false); onLogout() }} style={{ ...styles.item, color: '#dc2626' }}><LogOut size={15} /> Logout</button>
        </div>
      )}
    </div>
  )
}

const styles = {
  button: { width: 38, height: 38, borderRadius: '50%', border: 'none', background: PURPLE, color: '#fff', cursor: 'pointer', fontWeight: 700 },
  menu: { position: 'absolute', right: 0, top: 46, width: 220, background: '#fff', borderRadius: 3, boxShadow: '0 8px 24px rgba(0,0,0,0.12)', border: '1px solid #e5e7eb', zIndex: 50 },
  header: { padding: '12px 14px', borderBottom: '1px solid #f3f4f6' },
  item: { display: 'flex', alignItems: 'center', gap: 8, width: '100%', border: 'none', background: 'transparent', padding: '10px 14px', cursor: 'pointer', color: '#374151', textAlign: 'left' },
}
