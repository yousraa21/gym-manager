import { useState, useEffect } from 'react'
import { todayStr } from './constants.js'

const STORAGE_KEY = 'gym_manager_members_v1'

const SEED_MEMBERS = [
  {
    id: 1,
    name: 'Karim Bensaid',
    plan: 'tier2',
    phone: '0771234567',
    lastPayment: (() => { const d = new Date(); d.setDate(d.getDate() - 26); return d.toISOString().split('T')[0] })(),
    joinDate: '2024-01-10',
    notes: '',
  },
  {
    id: 2,
    name: 'Amina Hadj',
    plan: 'tier1',
    phone: '0662345678',
    lastPayment: (() => { const d = new Date(); d.setDate(d.getDate() - 5); return d.toISOString().split('T')[0] })(),
    joinDate: '2024-03-01',
    notes: '',
  },
  {
    id: 3,
    name: 'Youcef Merad',
    plan: 'tier1',
    phone: '0553456789',
    lastPayment: (() => { const d = new Date(); d.setDate(d.getDate() - 35); return d.toISOString().split('T')[0] })(),
    joinDate: '2023-11-15',
    notes: 'Preferred morning sessions',
  },
  {
    id: 4,
    name: 'Sara Ouali',
    plan: 'single',
    phone: '0664567890',
    lastPayment: todayStr(),
    joinDate: '2024-06-01',
    notes: '',
  },
]

function loadMembers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return SEED_MEMBERS
}

function saveMembers(members) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members))
  } catch (_) {}
}

export function useMembers() {
  const [members, setMembersRaw] = useState(loadMembers)

  const setMembers = (updater) => {
    setMembersRaw(prev => {
      const next = typeof updater === 'function' ? updater(prev) : updater
      saveMembers(next)
      return next
    })
  }

  const addMember = (data) => {
    const newMember = { ...data, id: Date.now(), notes: data.notes || '' }
    setMembers(ms => [...ms, newMember])
  }

  const updateMember = (id, patch) => {
    setMembers(ms => ms.map(m => m.id === id ? { ...m, ...patch } : m))
  }

  const markPaid = (id) => {
    updateMember(id, { lastPayment: todayStr() })
  }

  const deleteMember = (id) => {
    setMembers(ms => ms.filter(m => m.id !== id))
  }

  return { members, addMember, updateMember, markPaid, deleteMember }
}
