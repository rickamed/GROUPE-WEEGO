'use client'
import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { User, Settings, Bell, LogOut, ChevronRight } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { currentUser } from '@/data/mock'

export default function ProfileMenu() {
  const { setShowProfileMenu, unreadCount } = useApp()
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowProfileMenu(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [setShowProfileMenu])

  const items = [
    { icon: User, label: 'Mon profil', action: () => { setShowProfileMenu(false) } },
    { icon: Bell, label: `Notifications`, badge: unreadCount, action: () => { setShowProfileMenu(false); router.push('/dashboard/notifications') } },
    { icon: Settings, label: 'Paramètres', action: () => { setShowProfileMenu(false) } },
  ]

  return (
    <div ref={ref} className="absolute top-full right-0 mt-2 w-64 rounded-xl overflow-hidden z-50"
      style={{ background: 'white', boxShadow: '0 8px 32px rgba(13,51,32,0.18)', border: '1px solid #C8DDD0' }}>
      {/* User info */}
      <div className="px-4 py-4 border-b" style={{ borderColor: '#EAF4ED', background: '#F5F9F6' }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
            style={{ background: '#0D3320', color: '#5FAF72' }}>
            AW
          </div>
          <div className="min-w-0">
            <p className="font-bold text-sm truncate" style={{ color: '#0D3320' }}>
              Abdou Wahab Ben Geloune
            </p>
            <p className="text-xs truncate" style={{ color: '#556B60' }}>
              abdouwahab@groupeweego.com
            </p>
            <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
              style={{ background: '#EAF4ED', color: '#3A7A4A' }}>
              Super Admin
            </span>
          </div>
        </div>
      </div>

      {/* Menu items */}
      <div className="py-1">
        {items.map(item => (
          <button key={item.label} onClick={item.action}
            className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
            style={{ color: '#0D3320' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#F0FAF4')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
            <item.icon size={15} style={{ color: '#3A7A4A' }} />
            <span className="flex-1 text-sm font-medium">{item.label}</span>
            {item.badge ? (
              <span className="text-xs px-1.5 py-0.5 rounded-full font-bold"
                style={{ background: '#3A7A4A', color: 'white' }}>{item.badge}</span>
            ) : (
              <ChevronRight size={12} style={{ color: '#9CB8A5' }} />
            )}
          </button>
        ))}
      </div>

      {/* Logout */}
      <div className="border-t py-1" style={{ borderColor: '#EAF4ED' }}>
        <button onClick={() => { setShowProfileMenu(false); router.push('/login') }}
          className="w-full flex items-center gap-3 px-4 py-3 text-left transition-colors"
          onMouseEnter={e => (e.currentTarget.style.background = '#FEF2F2')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
          <LogOut size={15} style={{ color: '#DC2626' }} />
          <span className="text-sm font-medium" style={{ color: '#DC2626' }}>Se déconnecter</span>
        </button>
      </div>
    </div>
  )
}
