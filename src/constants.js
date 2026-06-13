// ─── PLANS ───────────────────────────────────────────────────────
export const PLANS = {
  tier1: { label: '3 sessions / week', price: 1500, sessions: 3, color: '#FF6B35' },
  tier2: { label: '4 sessions / week', price: 2000, sessions: 4, color: '#FFB020' },
  single: { label: 'Single session',   price: 200,  sessions: 1, color: '#6C8EBF' },
}

// ─── STATUS ──────────────────────────────────────────────────────
export const STATUS = {
  paid:     { label: 'Paid',     color: '#22C55E' },
  due_soon: { label: 'Due soon', color: '#FFB020' },
  overdue:  { label: 'Overdue',  color: '#EF4444' },
  single:   { label: 'Single',   color: '#6C8EBF' },
}

// ─── HELPERS ─────────────────────────────────────────────────────
export function getPaymentStatus(member) {
  if (member.plan === 'single') return 'single'
  if (!member.lastPayment) return 'overdue'
  const diffDays = Math.floor((Date.now() - new Date(member.lastPayment)) / 86400000)
  if (diffDays > 30) return 'overdue'
  if (diffDays >= 25) return 'due_soon'
  return 'paid'
}

export function getDaysLeft(member) {
  if (!member.lastPayment || member.plan === 'single') return null
  const diffDays = Math.floor((Date.now() - new Date(member.lastPayment)) / 86400000)
  return Math.max(0, 30 - diffDays)
}

export function todayStr() {
  return new Date().toISOString().split('T')[0]
}
