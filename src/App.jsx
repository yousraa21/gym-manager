import { useState } from 'react'
import { PLANS, STATUS, getPaymentStatus } from './constants.js'
import { StatCard, NotificationBanner, MemberCard } from './components.jsx'
import { MemberModal, AddMemberModal } from './modals.jsx'
import { useMembers } from './useMembers.js'

export default function App() {
  const { members, addMember, updateMember, markPaid, deleteMember } = useMembers()
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')
  const [viewMember, setViewMember] = useState(null)
  const [showAdd, setShowAdd] = useState(false)

  const overdue  = members.filter(m => getPaymentStatus(m) === 'overdue').length
  const dueSoon  = members.filter(m => getPaymentStatus(m) === 'due_soon').length
  const revenue  = members.reduce((sum, m) => {
    const s = getPaymentStatus(m)
    return (s === 'paid' || s === 'single') ? sum + PLANS[m.plan].price : sum
  }, 0)

  const filtered = members.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.phone.includes(search)
    const s = getPaymentStatus(m)
    if (tab === 'alerts') return matchSearch && (s === 'overdue' || s === 'due_soon')
    if (tab === 'paid')   return matchSearch && (s === 'paid' || s === 'single')
    return matchSearch
  })

  const liveViewMember = viewMember ? members.find(m => m.id === viewMember.id) : null

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0E0E0E',
      color: '#F5F0E8',
      fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
      maxWidth: 420,
      margin: '0 auto',
      paddingBottom: 80,
    }}>

      {/* ── HEADER ── */}
      <div style={{
        padding: '28px 20px 16px',
        borderBottom: '1px solid #1A1A1A',
        position: 'sticky', top: 0,
        background: '#0E0E0E', zIndex: 10,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ color: '#FF6B35', fontWeight: 800, fontSize: 22, letterSpacing: '-0.02em' }}>
              GymPay
            </div>
            <div style={{ color: '#3A3A3A', fontSize: 12, marginTop: 1 }}>
              {members.length} member{members.length !== 1 ? 's' : ''}
            </div>
          </div>
          <button
            onClick={() => setShowAdd(true)}
            style={{
              background: '#FF6B35', color: '#000', border: 'none',
              borderRadius: 10, padding: '10px 18px',
              fontWeight: 800, fontSize: 13, cursor: 'pointer',
            }}
          >
            + Add
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by name or phone…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%', marginTop: 14,
            background: '#161616', border: '1px solid #222',
            borderRadius: 10, padding: '10px 14px',
            color: '#F5F0E8', fontSize: 14, outline: 'none',
            boxSizing: 'border-box',
          }}
        />
      </div>

      {/* ── BODY ── */}
      <div style={{ padding: '18px 20px 0' }}>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 18 }}>
          <StatCard label="Members"  value={members.length} />
          <StatCard label="Overdue"  value={overdue}  accent="#EF4444" />
          <StatCard label="Due soon" value={dueSoon}  accent="#FFB020" />
          <StatCard label="Revenue"  value={`${(revenue / 1000).toFixed(1)}k`} accent="#22C55E" />
        </div>

        {/* Alert banner */}
        <NotificationBanner members={members} />

        {/* Tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
          {[
            { key: 'all',    label: 'All' },
            { key: 'alerts', label: `Alerts${overdue + dueSoon > 0 ? ` (${overdue + dueSoon})` : ''}` },
            { key: 'paid',   label: 'Paid' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              style={{
                background: tab === t.key ? '#FF6B35' : '#161616',
                color:      tab === t.key ? '#000'    : '#5A5A5A',
                border: 'none', borderRadius: 8,
                padding: '7px 14px', fontSize: 12,
                fontWeight: 700, cursor: 'pointer',
                letterSpacing: '0.03em',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Member list */}
        {filtered.length === 0 ? (
          <div style={{
            textAlign: 'center', color: '#2A2A2A',
            padding: '60px 0', fontSize: 14,
          }}>
            {search ? 'No members match your search.' : 'No members here yet.'}
          </div>
        ) : (
          filtered.map(m => (
            <MemberCard
              key={m.id}
              member={m}
              onMarkPaid={markPaid}
              onDelete={deleteMember}
              onView={setViewMember}
            />
          ))
        )}
      </div>

      {/* ── MODALS ── */}
      {liveViewMember && (
        <MemberModal
          member={liveViewMember}
          onClose={() => setViewMember(null)}
          onMarkPaid={markPaid}
          onUpdate={updateMember}
          onDelete={(id) => { deleteMember(id); setViewMember(null) }}
        />
      )}

      {showAdd && (
        <AddMemberModal
          onClose={() => setShowAdd(false)}
          onAdd={addMember}
        />
      )}
    </div>
  )
}
