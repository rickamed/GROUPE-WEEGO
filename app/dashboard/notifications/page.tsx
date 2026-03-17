'use client'
import { Bell, CheckCircle, AlertTriangle, Info, Check } from 'lucide-react'
import { useApp } from '@/context/AppContext'

const typeStyle: Record<string, any> = {
  danger:  { bg: '#FEF2F2', icon: '#E53935', border: '#FECACA', comp: AlertTriangle },
  warning: { bg: '#FFFBEB', icon: '#F59E0B', border: '#FDE68A', comp: AlertTriangle },
  info:    { bg: '#EAF4ED', icon: '#3A7A4A', border: '#C8DDD0', comp: Info },
  success: { bg: '#EAF4ED', icon: '#3A7A4A', border: '#C8DDD0', comp: CheckCircle },
}

const moduleColors: Record<string, any> = {
  'Flotte': { bg: '#EAF4ED', color: '#1A4731' },
  'Achat':  { bg: '#FFF7ED', color: '#C2410C' },
  'CRM':    { bg: '#EAF4ED', color: '#3A7A4A' },
  'Projet': { bg: '#F5F3FF', color: '#7C3AED' },
  'Stock':  { bg: '#FFFBEB', color: '#D97706' },
}

export default function NotificationsPage() {
  const { notifications, markNotifRead, markAllRead, unreadCount } = useApp()

  return (
    <div className="p-4 lg:p-6 max-w-3xl" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0D3320' }}>Notifications</h1>
          <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>{unreadCount} non lue{unreadCount !== 1 ? 's' : ''}</p>
        </div>
        {unreadCount > 0 && (
          <button onClick={markAllRead}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg"
            style={{ background: '#EAF4ED', color: '#3A7A4A' }}>
            <Check size={12} />Tout marquer lu
          </button>
        )}
      </div>

      <div className="space-y-2">
        {notifications.map(n => {
          const ts = typeStyle[n.type] || typeStyle.info
          const mc = moduleColors[n.module] || { bg: '#F5F9F6', color: '#556B60' }
          const Icon = ts.comp
          return (
            <div key={n.id} onClick={() => markNotifRead(n.id)}
              className="flex gap-4 p-4 rounded-xl border cursor-pointer transition-all"
              style={{ background: n.lu ? 'white' : ts.bg, borderColor: n.lu ? '#C8DDD0' : ts.border, boxShadow: '0 1px 4px rgba(13,51,32,0.05)' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = '#3A7A4A')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = n.lu ? '#C8DDD0' : ts.border)}>
              <div className="flex-shrink-0 mt-0.5">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${ts.icon}15` }}>
                  <Icon size={16} style={{ color: ts.icon }} />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: mc.bg, color: mc.color }}>{n.module}</span>
                    {!n.lu && <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: '#3A7A4A' }} />}
                  </div>
                  <span className="text-xs flex-shrink-0" style={{ color: '#9CB8A5' }}>{n.time}</span>
                </div>
                <p className="font-semibold text-sm mb-0.5" style={{ color: '#0D3320' }}>{n.titre}</p>
                <p className="text-xs leading-relaxed" style={{ color: '#556B60' }}>{n.desc}</p>
              </div>
            </div>
          )
        })}
        {notifications.length === 0 && (
          <div className="text-center py-16">
            <Bell size={40} style={{ color: '#C8DDD0', margin: '0 auto 12px' }} />
            <p className="font-semibold" style={{ color: '#9CB8A5' }}>Aucune notification</p>
          </div>
        )}
      </div>
    </div>
  )
}
