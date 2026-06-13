import { PLANS, STATUS, getPaymentStatus, getDaysLeft } from './constants.js'

// ─── STAT CARD ────────────────────────────────────────────────────
export function StatCard({ label, value, accent }) {
  return (
    <div style={{
      background: '#161616', borderRadius: 12,
      padding: '14px 16px', flex: 1, minWidth: 0,
    }}>
      <div style={{
        color: accent || '#FF6B35', fontFamily: 'monospace',
        fontSize: 24, fontWeight: 800, lineHeight: 1,
      }}>{value}</div>
      <div style={{
        color: '#5A5A5A', fontSize: 10, marginTop: 4,
        textTransform: 'uppercase', letterSpacing: '0.07em',
      }}>{label}</div>
    </div>
  )
}

// ─── NOTIFICATION BANNER ─────────────────────────────────────────
export function NotificationBanner({ members }) {
  const alerts = members.filter(m => {
    const s = getPaymentStatus(m)
    return s === 'overdue' || s === 'due_soon'
  })
  if (!alerts.length) return null

  return (
    <div style={{
      background: '#1A0A00', border: '1px solid #FF6B3560',
      borderRadius: 12, padding: '14px 16px', marginBottom: 18,
    }}>
      <div style={{
        color: '#FF6B35', fontWeight: 700, fontSize: 11,
        letterSpacing: '0.1em', marginBottom: 10,
        textTransform: 'uppercase',
      }}>⚠ Payment Alerts</div>
      {alerts.map(m => {
        const s = getPaymentStatus(m)
        const daysLeft = getDaysLeft(m)
        return (
          <div key={m.id} style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', padding: '7px 0',
            borderBottom: '1px solid #2A1500',
          }}>
            <span style={{ color: '#F5F0E8', fontSize: 13 }}>{m.name}</span>
            <span style={{
              color: STATUS[s].color, fontSize: 11, fontWeight: 700,
              background: STATUS[s].color + '22',
              padding: '3px 10px', borderRadius: 20,
            }}>
              {s === 'overdue' ? 'Overdue' : `${daysLeft}d left`}
            </span>
          </div>
        )
      })}
    </div>
  )
}

// ─── MEMBER CARD ─────────────────────────────────────────────────
export function MemberCard({ member, onMarkPaid, onDelete, onView }) {
  const status = getPaymentStatus(member)
  const daysLeft = getDaysLeft(member)
  const plan = PLANS[member.plan]
  const pct = daysLeft !== null ? Math.min(100, (daysLeft / 30) * 100) : 100

  return (
    <div
      onClick={() => onView(member)}
      style={{
        background: '#161616', borderRadius: 14,
        padding: '16px', marginBottom: 10,
        display: 'flex', gap: 12, alignItems: 'stretch',
        borderLeft: `4px solid ${STATUS[status].color}`,
        cursor: 'pointer', WebkitTapHighlightColor: 'transparent',
      }}
    >
      {/* Vertical payment-time bar */}
      <div style={{
        width: 5, background: '#252525', borderRadius: 6,
        flexShrink: 0, position: 'relative', minHeight: 68,
      }}>
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          height: `${pct}%`, background: STATUS[status].color,
          borderRadius: 6, transition: 'height 0.4s ease',
        }} />
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
          <div style={{
            color: '#F5F0E8', fontWeight: 700, fontSize: 15,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          }}>{member.name}</div>
          <span style={{
            color: STATUS[status].color, fontSize: 10, fontWeight: 700,
            background: STATUS[status].color + '22',
            padding: '3px 9px', borderRadius: 20,
            textTransform: 'uppercase', letterSpacing: '0.05em',
            flexShrink: 0,
          }}>{STATUS[status].label}</span>
        </div>

        <div style={{ color: plan.color, fontSize: 12, marginTop: 3, fontWeight: 600 }}>
          {plan.label} · <span style={{ fontFamily: 'monospace' }}>{plan.price.toLocaleString()} DA</span>
        </div>

        <div style={{ color: '#5A5A5A', fontSize: 12, marginTop: 2 }}>
          {member.phone}
          {daysLeft !== null && (
            <span style={{ marginLeft: 10, color: STATUS[status].color }}>
              {daysLeft === 0 ? 'Due today' : `${daysLeft}d left`}
            </span>
          )}
        </div>

        <div
          style={{ display: 'flex', gap: 8, marginTop: 12 }}
          onClick={e => e.stopPropagation()}
        >
          {(status === 'overdue' || status === 'due_soon') && (
            <button onClick={() => onMarkPaid(member.id)} style={btnStyle('#22C55E')}>
              Mark Paid
            </button>
          )}
          {status === 'paid' && (
            <button onClick={() => onMarkPaid(member.id)} style={btnStyle('#333', '#7A7A7A', 'transparent')}>
              Renew
            </button>
          )}
          <button onClick={() => onDelete(member.id)} style={btnStyle('#333', '#555', 'transparent')}>
            Remove
          </button>
        </div>
      </div>
    </div>
  )
}

function btnStyle(border, color = '#000', bg) {
  return {
    background: bg !== undefined ? bg : border + '22',
    color: color === '#000' ? '#000' : color,
    border: `1px solid ${border}44`,
    borderRadius: 8, padding: '6px 13px',
    fontSize: 12, fontWeight: 700, cursor: 'pointer',
  }
}

// ─── FIELD ───────────────────────────────────────────────────────
export function Field({ label, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={{
        color: '#5A5A5A', fontSize: 11, textTransform: 'uppercase',
        letterSpacing: '0.07em', display: 'block', marginBottom: 6,
      }}>{label}</label>
      {children}
    </div>
  )
}

export const inputStyle = {
  width: '100%', background: '#252525',
  border: '1px solid #333', borderRadius: 9,
  padding: '10px 12px', color: '#F5F0E8',
  fontSize: 14, outline: 'none',
}
