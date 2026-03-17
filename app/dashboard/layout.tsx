'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard, FolderKanban, ShoppingCart, Truck, Users,
  FileText, Bell, Plus, Building2, BarChart3, Package,
  Zap, Menu, X, Search, ChevronRight, ChevronDown, LogOut
} from 'lucide-react'
import { useApp } from '@/context/AppContext'
import NouveauModal from '@/components/NouveauModal'
import ProfileMenu from '@/components/ProfileMenu'
import { WeegoLogoWhite, WeegoFavicon } from '@/components/WeegoLogo'

const navItems = [
  { section: 'DIRECTION', items: [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Tableau de bord' },
  ]},
  { section: 'PROJETS', items: [
    { href: '/dashboard/projets', icon: FolderKanban, label: 'Projets & BTP' },
  ]},
  { section: 'SUPPLY CHAIN', items: [
    { href: '/dashboard/supply', icon: ShoppingCart, label: 'Achats & Supply' },
    { href: '/dashboard/stocks', icon: Package, label: 'Stocks' },
  ]},
  { section: 'FLOTTE', items: [
    { href: '/dashboard/flotte', icon: Truck, label: 'Véhicules WOMA' },
  ]},
  { section: 'COMMERCIAL', items: [
    { href: '/dashboard/crm', icon: BarChart3, label: 'Pipeline CRM' },
    { href: '/dashboard/contacts', icon: Building2, label: 'Contacts' },
  ]},
  { section: 'ANALYSE', items: [
    { href: '/dashboard/rapport', icon: BarChart3, label: 'Rapport Activités' },
  ]},
  { section: 'SYSTÈME', items: [
    { href: '/dashboard/documents', icon: FileText, label: 'Documents (DMS)' },
    { href: '/dashboard/notifications', icon: Bell, label: 'Notifications' },
    { href: '/dashboard/utilisateurs', icon: Users, label: 'Utilisateurs' },
    { href: '/dashboard/audit', icon: Zap, label: 'Audit Log' },
  ]},
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const { filiale, setFiliale, unreadCount, showNouveauModal, setShowNouveauModal, showProfileMenu, setShowProfileMenu } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showFilialeMenu, setShowFilialeMenu] = useState(false)

  const Sidebar = ({ mobile = false }) => (
    <div className={`flex flex-col h-full transition-all duration-300 ${mobile ? 'w-72' : sidebarOpen ? 'w-60' : 'w-16'}`}
      style={{ background: '#0D3320' }}>

      {/* Logo SVG */}
      <div className="flex items-center gap-2 px-4 border-b flex-shrink-0"
        style={{ borderColor: 'rgba(95,175,114,0.15)', minHeight: 64 }}>
        <div className="flex-1 overflow-hidden">
          {sidebarOpen || mobile
            ? <WeegoLogoWhite height={28} />
            : <WeegoFavicon size={32} />
          }
        </div>
        {!mobile && (
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="ml-auto flex-shrink-0"
            style={{ color: 'rgba(255,255,255,0.3)' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#5FAF72')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}>
            <ChevronRight size={14} style={{ transform: sidebarOpen ? 'none' : 'rotate(180deg)', transition: 'transform 0.2s' }} />
          </button>
        )}
      </div>

      {/* Filiale selector */}
      {(sidebarOpen || mobile) && (
        <div className="px-3 py-2 border-b" style={{ borderColor: 'rgba(95,175,114,0.1)' }}>
          <button onClick={() => setShowFilialeMenu(!showFilialeMenu)}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold"
            style={{ background: 'rgba(58,122,74,0.2)', color: '#5FAF72' }}>
            <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: '#5FAF72' }} />
            <span className="flex-1 text-left">{filiale}</span>
            <ChevronDown size={11} style={{ transform: showFilialeMenu ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </button>
          {showFilialeMenu && (
            <div className="mt-1 rounded-lg overflow-hidden" style={{ background: '#1A4731' }}>
              {['Groupe', 'Sénégal', 'Guinée'].map(f => (
                <button key={f} onClick={() => { setFiliale(f); setShowFilialeMenu(false) }}
                  className="w-full text-left px-3 py-2 text-xs font-medium flex items-center gap-2"
                  style={{ color: f === filiale ? '#5FAF72' : 'rgba(255,255,255,0.55)' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(95,175,114,0.1)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
                  {f === filiale && <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: '#5FAF72' }} />}
                  {f}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navItems.map(section => (
          <div key={section.section} className="mb-4">
            {(sidebarOpen || mobile) && (
              <div className="px-3 mb-1 text-xs font-bold tracking-[0.15em] uppercase"
                style={{ color: 'rgba(255,255,255,0.25)' }}>{section.section}</div>
            )}
            {section.items.map(item => {
              const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href))
              return (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 transition-all"
                  style={{
                    color: active ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                    textDecoration: 'none',
                    background: active ? 'rgba(58,122,74,0.25)' : 'transparent',
                    borderRight: active ? '3px solid #5FAF72' : '3px solid transparent',
                    fontWeight: active ? 600 : 400,
                    fontFamily: 'Montserrat, sans-serif',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(95,175,114,0.1)' }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}>
                  <item.icon size={16} className="flex-shrink-0" />
                  {(sidebarOpen || mobile) && <span className="text-xs">{item.label}</span>}
                </Link>
              )
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t" style={{ borderColor: 'rgba(95,175,114,0.15)' }}>
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer"
          onMouseEnter={e => (e.currentTarget.style.background = 'rgba(95,175,114,0.08)')}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
            style={{ background: '#3A7A4A', color: 'white', fontFamily: 'Montserrat, sans-serif' }}>AW</div>
          {(sidebarOpen || mobile) && (
            <>
              <div className="flex-1 overflow-hidden">
                <div className="text-xs font-semibold truncate" style={{ color: 'white', fontFamily: 'Montserrat, sans-serif' }}>
                  A. Wahab Ben Geloune
                </div>
                <div className="text-xs truncate" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Montserrat, sans-serif' }}>
                  Super Admin · {filiale}
                </div>
              </div>
              <button onClick={() => router.push('/login')} style={{ color: 'rgba(255,255,255,0.3)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#ef4444')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}>
                <LogOut size={14} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}>
      <div className="hidden lg:flex flex-shrink-0" style={{ height: '100vh' }}><Sidebar /></div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10"><Sidebar mobile /></div>
          <button onClick={() => setMobileOpen(false)} className="absolute top-4 right-4 text-white bg-black/30 rounded-full p-1.5 z-20"><X size={18} /></button>
        </div>
      )}

      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <header className="flex-shrink-0 flex items-center gap-3 px-4 lg:px-6 bg-white border-b"
          style={{ height: 64, borderColor: '#C8DDD0', boxShadow: '0 1px 4px rgba(13,51,32,0.06)' }}>
          <button className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu size={20} style={{ color: '#0D3320' }} />
          </button>

          <div className="flex-1 max-w-lg relative hidden sm:block">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }} />
            <input placeholder="Rechercher projets, contacts, documents..."
              className="w-full pl-9 pr-4 py-2 rounded-lg text-xs border outline-none"
              style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif', color: '#0A0A0A' }}
              onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
              onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: '#EAF4ED', color: '#3A7A4A', border: '1px solid #C8DDD0', fontFamily: 'Montserrat, sans-serif' }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#3A7A4A' }} />
              {filiale}
            </div>

            <button onClick={() => setShowNouveauModal(true)}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold"
              style={{ background: '#0D3320', color: 'white', letterSpacing: '0.05em', fontFamily: 'Montserrat, sans-serif' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#3A7A4A')}
              onMouseLeave={e => (e.currentTarget.style.background = '#0D3320')}>
              <Plus size={13} />
              NOUVEAU
            </button>

            <Link href="/dashboard/notifications" className="relative p-2 rounded-lg"
              style={{ textDecoration: 'none' }}
              onMouseEnter={e => (e.currentTarget.style.background = '#EAF4ED')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>
              <Bell size={18} style={{ color: '#0D3320' }} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center font-bold"
                  style={{ background: '#3A7A4A', color: 'white', fontSize: 9 }}>
                  {unreadCount}
                </span>
              )}
            </Link>

            <div className="relative">
              <button onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ background: '#0D3320', color: '#5FAF72', fontFamily: 'Montserrat, sans-serif', outline: showProfileMenu ? '2px solid #3A7A4A' : 'none', outlineOffset: 2 }}>
                AW
              </button>
              {showProfileMenu && <ProfileMenu />}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>

      {showNouveauModal && <NouveauModal />}
    </div>
  )
}
