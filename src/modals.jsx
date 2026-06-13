import { useState } from 'react'
import { PLANS, STATUS, getPaymentStatus, getDaysLeft, todayStr } from './constants.js'
import { Field, inputStyle } from './components.jsx'

export function MemberModal({ member, onClose, onMarkPaid, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ ...member })

  if (!member) return null
  const status = getPaymentStatus(member)
  const daysLeft = getDaysLeft(member)
  const plan = PLANS[member.plan]

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const saveEdit = () => {
    onUpdate(member.id, form)
    setEditing(false)
  }

  return (
    <Overlay onClose={onClose}>
      <div style={{
        background: '#1A1A1A', borderRadius: 20, padding: 24,
        width: '100%', maxWidth: 380,
        borderTop: `4px solid ${STATUS[status].color}`,
        maxHeight: '90vh', overflowY: 'auto',
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ color: '#F5F0E8', fontWeight: 800, fontSize: 18 }}>
            {editing ? 'Edit member' : member.name}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {!editing && (
              <button onClick={() => setEditing(true)} style={iconBtn()}>✏️</button>
            )}
            <button onClick={onClose} style={iconBtn()}>✕</button>
          </div>
        </div>

        {editing ? (
          /* Edit form */
          <>
            <Field label="Full name">
              <input style={inputStyle} value={form.name} onChange={e => set('name', e.target.value)} />
            </Field>
            <Field label="Phone">
              <input style={inputStyle} value={form.phone} onChange={e => set('phone', e.target.value)} />
            </Field>
            <Field label="Last payment">
              <input type="date" style={inputStyle} value={form.lastPayment} onChange={e => set('lastPayment', e.target.value)} />
            </Field>
            <Field label="Notes">
              <textarea
                style={{ ...inputStyle, minHeight: 70, resize: 'vertical' }}
                value={form.notes || ''}
                onChange={e => set('notes', e.target.value)}
              />
            </Field>
            <Field label="Plan">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {Object.entries(PLANS).map(([key, p]) => (
                  <label key={key} style={{
                    display: 'flex', alignItems: 'center', gap: 10,
                    background: form.plan === key ? '#252525' : 'transparent',
                    border: `1px solid ${form.plan === key ? p.color : '#333'}`,
                    borderRadius: 9, padding: '10px 12px', cursor: 'pointer',
                  }}>
                    <input
                      type="radio" name="edit_plan" value={key}
                      checked={form.plan === key}
                      onChange={() => set('plan', key)}
                      style={{ accentColor: p.color }}
                    />
                    <span style={{ color: form.plan === key ? p.color : '#7A7A7A', fontSize: 13, fontWeight: 600 }}>
                      {p.label} — <span style={{ fontFamily: 'monospace' }}>{p.price.toLocaleString()} DA</span>
                    </span>
                  </label>
                ))}
              </div>
            </Field>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button onClick={saveEdit} style={{
                flex: 1, padding: '13px', background: '#FF6B35',
                color: '#000', border: 'none', borderRadius: 10,
                fontWeight: 800, fontSize: 14, cursor: 'pointer',
              }}>Save</button>
              <button onClick={() => { setEditing(false); setForm({ ...member }) }} style={{
                flex: 1, padding: '13px', background: '#252525',
                color: '#7A7A7A', border: '1px solid #333', borderRadius: 10,
                fontWeight: 700, fontSize: 14, cursor: 'pointer',
              }}>Cancel</button>
            </div>
          </>
        ) : (
          /* Detail view */
          <>
            {[
              ['Plan',         plan.label],
              ['Monthly fee',  `${plan.price.toLocaleString()} DA`, true],
              ['Phone',        member.phone],
              ['Joined',       member.joinDate],
              ['Last payment', member.lastPayment || '—'],
              ['Days left',    daysLeft !== null ? `${daysLeft} days` : 'N/A', true],
              ['Status',       STATUS[status].label],
            ].map(([k, v, mono]) => (
              <div key={k} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '9px 0', borderBottom: '1px solid #252525',
              }}>
                <span style={{ color: '#5A5A5A', fontSize: 13 }}>{k}</span>
                <span style={{
                  color: k === 'Status' ? STATUS[status].color : '#F5F0E8',
                  fontSize: 13, fontWeight: 600,
                  fontFamily: mono ? 'monospace' : 'inherit',
                }}>{v}</span>
              </div>
            ))}

            {member.notes ? (
              <div style={{ marginTop: 12, color: '#5A5A5A', fontSize: 12 }}>
                <span style={{ color: '#3A3A3A', textTransform: 'uppercase', fontSize: 10, letterSpacing: '0.07em' }}>Notes</span>
                <p style={{ color: '#7A7A7A', marginTop: 4, lineHeight: 1.5 }}>{member.notes}</p>
              </div>
            ) : null}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 20 }}>
              {(status === 'overdue' || status === 'due_soon') && (
                <button onClick={() => { onMarkPaid(member.id); onClose() }} style={{
                  width: '100%', padding: '13px',
                  background: '#22C55E', color: '#000', border: 'none',
                  borderRadius: 10, fontWeight: 800, fontSize: 14, cursor: 'pointer',
                }}>
                  Mark Paid — {plan.price.toLocaleString()} DA
                </button>
              )}
              {status === 'paid' && (
                <button onClick={() => { onMarkPaid(member.id); onClose() }} style={{
                  width: '100%', padding: '13px',
                  background: '#252525', color: '#7A7A7A',
                  border: '1px solid #333', borderRadius: 10,
                  fontWeight: 700, fontSize: 14, cursor: 'pointer',
                }}>
                  Renew payment
                </button>
              )}
              <button onClick={() => { onDelete(member.id); onClose() }} style={{
                width: '100%', padding: '12px',
                background: 'transparent', color: '#EF4444',
                border: '1px solid #EF444433', borderRadius: 10,
                fontWeight: 700, fontSize: 13, cursor: 'pointer',
              }}>
                Remove member
              </button>
            </div>
          </>
        )}
      </div>
    </Overlay>
  )
}

// ─── ADD MEMBER MODAL ────────────────────────────────────────────
export function AddMemberModal({ onClose, onAdd }) {
  const [form, setForm] = useState({
    name: '', phone: '', plan: 'tier1',
    lastPayment: todayStr(), notes: '',
  })
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const submit = () => {
    if (!form.name.trim() || !form.phone.trim()) return
    onAdd({ ...form, joinDate: todayStr() })
    onClose()
  }

  return (
    <Overlay onClose={onClose}>
      <div style={{
        background: '#1A1A1A', borderRadius: 20, padding: 24,
        width: '100%', maxWidth: 380, borderTop: '4px solid #FF6B35',
        maxHeight: '90vh', overflowY: 'auto',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <div style={{ color: '#F5F0E8', fontWeight: 800, fontSize: 18 }}>Add member</div>
          <button onClick={onClose} style={iconBtn()}>✕</button>
        </div>

        <Field label="Full name">
          <input
            style={inputStyle} placeholder="e.g. Amina Hadj"
            value={form.name} onChange={e => set('name', e.target.value)}
            autoFocus
          />
        </Field>
        <Field label="Phone">
          <input
            style={inputStyle} placeholder="e.g. 0770000000" type="tel"
            value={form.phone} onChange={e => set('phone', e.target.value)}
          />
        </Field>
        <Field label="Payment start date">
          <input
            type="date" style={inputStyle}
            value={form.lastPayment} onChange={e => set('lastPayment', e.target.value)}
          />
        </Field>
        <Field label="Notes (optional)">
          <textarea
            style={{ ...inputStyle, minHeight: 60, resize: 'vertical' }}
            placeholder="Any extra info…"
            value={form.notes} onChange={e => set('notes', e.target.value)}
          />
        </Field>
        <Field label="Plan">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {Object.entries(PLANS).map(([key, p]) => (
              <label key={key} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                background: form.plan === key ? '#252525' : 'transparent',
                border: `1px solid ${form.plan === key ? p.color : '#333'}`,
                borderRadius: 9, padding: '10px 12px', cursor: 'pointer',
              }}>
                <input
                  type="radio" name="plan" value={key}
                  checked={form.plan === key}
                  onChange={() => set('plan', key)}
                  style={{ accentColor: p.color }}
                />
                <span style={{ color: form.plan === key ? p.color : '#7A7A7A', fontSize: 13, fontWeight: 600 }}>
                  {p.label} — <span style={{ fontFamily: 'monospace' }}>{p.price.toLocaleString()} DA</span>
                </span>
              </label>
            ))}
          </div>
        </Field>

        <button onClick={submit} style={{
          width: '100%', marginTop: 8, padding: '14px',
          background: '#FF6B35', color: '#000', border: 'none',
          borderRadius: 10, fontWeight: 800, fontSize: 15, cursor: 'pointer',
        }}>
          Add member
        </button>
      </div>
    </Overlay>
  )
}

// ─── SHARED ───────────────────────────────────────────────────────
function Overlay({ onClose, children }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: '#000000CC',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        zIndex: 100, padding: '0 12px 12px',
      }}
    >
      <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 420 }}>
        {children}
      </div>
    </div>
  )
}

function iconBtn() {
  return {
    background: '#252525', border: '1px solid #333',
    borderRadius: 8, color: '#7A7A7A',
    width: 34, height: 34, cursor: 'pointer',
    fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center',
  }
}
