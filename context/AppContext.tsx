'use client'
import { createContext, useContext, useState, ReactNode } from 'react'
import { opportunites as initialOpps, notifications as initialNotifs } from '@/data/mock'

export type Opportunite = {
  id: string; titre: string; entreprise: string; initiales: string
  valeur: number; probabilite: number; etape: string; proprietaire: string
  proprietaireNom: string; dateCloture: string; dernierContact: number
  service: string; filiale: string; description: string
  contacts: { nom: string; poste: string; email: string; tel: string }[]
}

export type Notification = {
  id: string; module: string; titre: string; desc: string
  time: string; lu: boolean; type: string
}

type AppState = {
  filiale: string
  setFiliale: (f: string) => void
  opportunites: Opportunite[]
  addOpportunite: (o: Omit<Opportunite, 'id'>) => void
  updateOpportuniteEtape: (id: string, etape: string) => void
  notifications: Notification[]
  markNotifRead: (id: string) => void
  markAllRead: () => void
  addNotif: (n: Omit<Notification, 'id'>) => void
  unreadCount: number
  showNouveauModal: boolean
  setShowNouveauModal: (v: boolean) => void
  showProfileMenu: boolean
  setShowProfileMenu: (v: boolean) => void
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [filiale, setFiliale] = useState('Groupe')
  const [opps, setOpps] = useState<Opportunite[]>(initialOpps as Opportunite[])
  const [notifs, setNotifs] = useState<Notification[]>(initialNotifs as Notification[])
  const [showNouveauModal, setShowNouveauModal] = useState(false)
  const [showProfileMenu, setShowProfileMenu] = useState(false)

  const addOpportunite = (o: Omit<Opportunite, 'id'>) => {
    const newOpp = { ...o, id: `o${Date.now()}` }
    setOpps(prev => [newOpp, ...prev])
    addNotif({
      module: 'CRM', titre: `Nouvelle opportunité: ${o.titre}`,
      desc: `${o.entreprise} — ${(o.valeur/1_000_000).toFixed(0)}M GNF ajoutée au pipeline.`,
      time: 'À l\'instant', lu: false, type: 'info'
    })
  }

  const updateOpportuniteEtape = (id: string, etape: string) => {
    setOpps(prev => prev.map(o => o.id === id
      ? { ...o, etape, dernierContact: 0 }
      : o
    ))
  }

  const markNotifRead = (id: string) =>
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, lu: true } : n))

  const markAllRead = () =>
    setNotifs(prev => prev.map(n => ({ ...n, lu: true })))

  const addNotif = (n: Omit<Notification, 'id'>) =>
    setNotifs(prev => [{ ...n, id: `n${Date.now()}` }, ...prev])

  const unreadCount = notifs.filter(n => !n.lu).length

  return (
    <AppContext.Provider value={{
      filiale, setFiliale,
      opportunites: opps, addOpportunite, updateOpportuniteEtape,
      notifications: notifs, markNotifRead, markAllRead, addNotif, unreadCount,
      showNouveauModal, setShowNouveauModal,
      showProfileMenu, setShowProfileMenu,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
