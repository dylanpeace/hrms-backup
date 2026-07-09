import { useState } from 'react'
import { Bot, Search, Plus, Calendar, XCircle, Mail, Phone, Building2, Briefcase, Award, CheckCircle, Clock } from 'lucide-react'

const PURPLE = '#820A78'
const GOLD = '#C89A45'
const GREEN = '#22C55E'
const RED = '#EF4444'

const applicants = [
  { id: 'ATS-001', name: 'Carlo Mendoza', role: 'Senior Developer', department: 'IT', score: 94, status: 'interview' },
  { id: 'ATS-002', name: 'Luisa Garcia', role: 'HR Specialist', department: 'HR', score: 88, status: 'offered' },
  { id: 'ATS-003', name: 'Mark Villanueva', role: 'Sales Manager', department: 'Sales', score: 91, status: 'hired' },
]

const statusMeta = {
  interview: { label: 'Interview', color: PURPLE, Icon: Clock },
  offered: { label: 'Offered', color: GOLD, Icon: CheckCircle },
  hired: { label: 'Hired', color: GREEN, Icon: CheckCircle },
}

export default function Recruitment() {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(null)

  const filtered = applicants.filter((candidate) => `${candidate.name} ${candidate.role} ${candidate.department}`.toLowerCase().includes(search.toLowerCase()))

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={styles.banner}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Bot size={18} color={PURPLE} />
          <div>
            <div style={{ fontWeight: 700 }}>ATS Integration Active</div>
            <div style={{ fontSize: 13, color: '#6b7280' }}>Qualified applicants are synced and ready for review.</div>
          </div>
        </div>
        <button style={styles.primaryButton}><Plus size={16} /> Add Employee</button>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <div style={styles.searchBox}>
          <Search size={15} color="#9ca3af" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search candidates…" style={styles.input} />
        </div>
        <div style={{ color: '#6b7280', fontSize: 13 }}>{filtered.length} candidates</div>
      </div>
      <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 320, background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', overflow: 'hidden' }}>
          {filtered.map((candidate) => {
            const meta = statusMeta[candidate.status]
            const active = selected?.id === candidate.id
            const Icon = meta.Icon
            return (
              <div key={candidate.id} onClick={() => setSelected(active ? null : candidate)} style={{ ...styles.row, ...(active ? styles.rowActive : {}) }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={styles.avatar}>{candidate.name.charAt(0)}</div>
                  <div>
                    <div style={{ fontWeight: 700 }}>{candidate.name}</div>
                    <div style={{ fontSize: 12, color: '#9ca3af' }}>{candidate.id}</div>
                  </div>
                </div>
                <div>{candidate.role}</div>
                <div>{candidate.department}</div>
                <div style={{ fontWeight: 700, color: candidate.score >= 90 ? GREEN : GOLD }}>{candidate.score}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: meta.color }}>
                  <Icon size={13} /> {meta.label}
                </div>
              </div>
            )
          })}
        </div>
        {selected && (
          <div style={{ width: 320, background: '#fff', borderRadius: 3, border: '1px solid #e5e7eb', padding: 18, alignSelf: 'flex-start' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ color: PURPLE, fontWeight: 700 }}>ATS Qualified</div>
              <button onClick={() => setSelected(null)} style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}><XCircle size={18} color="#9ca3af" /></button>
            </div>
            <div style={{ textAlign: 'center', marginTop: 12 }}>
              <div style={styles.avatarLarge}>{selected.name.charAt(0)}</div>
              <h3 style={{ margin: '8px 0 2px' }}>{selected.name}</h3>
              <div style={{ color: '#6b7280' }}>{selected.role}</div>
            </div>
            <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={styles.detailRow}><Mail size={14} color="#9ca3af" /> <span>{selected.email || 'carlo@email.com'}</span></div>
              <div style={styles.detailRow}><Phone size={14} color="#9ca3af" /> <span>{selected.phone || '+63 912 345 6789'}</span></div>
              <div style={styles.detailRow}><Building2 size={14} color="#9ca3af" /> <span>{selected.department}</span></div>
              <div style={styles.detailRow}><Briefcase size={14} color="#9ca3af" /> <span>5 years</span></div>
              <div style={styles.detailRow}><Calendar size={14} color="#9ca3af" /> <span>Applied Jul 1, 2024</span></div>
            </div>
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#9ca3af', marginBottom: 8 }}>ATS SCORE</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award size={18} color={selected.score >= 90 ? GREEN : GOLD} />
                <span style={{ fontSize: 24, fontWeight: 800, color: selected.score >= 90 ? GREEN : GOLD }}>{selected.score}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  banner: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 18px', borderRadius: 3, background: '#faf5fa', border: '1px solid #f3d9ee' },
  primaryButton: { display: 'flex', alignItems: 'center', gap: 8, border: 'none', borderRadius: 3, background: PURPLE, color: '#fff', padding: '10px 14px', cursor: 'pointer' },
  searchBox: { flex: 1, display: 'flex', alignItems: 'center', gap: 8, borderRadius: 3, border: '1px solid #e5e7eb', padding: '10px 12px', background: '#fff' },
  input: { border: 'none', outline: 'none', width: '100%' },
  row: { display: 'grid', gridTemplateColumns: '2fr 1.2fr 1fr 70px 110px', gap: 8, padding: '12px 14px', borderBottom: '1px solid #f3f4f6', cursor: 'pointer', alignItems: 'center' },
  rowActive: { background: '#f9f3f9' },
  avatar: { width: 34, height: 34, borderRadius: 3, background: PURPLE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 },
  avatarLarge: { width: 58, height: 58, borderRadius: 3, background: PURPLE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 24, margin: '0 auto' },
  detailRow: { display: 'flex', alignItems: 'center', gap: 8, color: '#6b7280', fontSize: 13 },
}
