'use client'
import { Plus, Search } from 'lucide-react'
import { utilisateurs } from '@/data/mock'

const roleColors: Record<string, any> = {
  'Super Admin': { bg: '#0A0A0A', color: 'white' },
  'Directeur Commercial': { bg: '#F2F7F3', color: '#1A5C2A' },
  'Chef de Projet': { bg: '#F5F3FF', color: '#7C3AED' },
  'Commercial': { bg: '#F0FAF4', color: '#059669' },
  'Acheteur': { bg: '#FFF7ED', color: '#C2410C' },
  'Lecteur': { bg: '#F8FAFC', color: '#64748B' },
}

export default function UtilisateursPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Utilisateurs & Accès
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>{utilisateurs.length} utilisateurs</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#0A0A0A', color: 'white' }}>
          <Plus size={14} />
          Inviter un utilisateur
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-5">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
        <input placeholder="Rechercher..." className="w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm outline-none"
          style={{ borderColor: '#E2E8F0', background: 'white', color: '#0A0A0A' }}
          onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
          onBlur={e => (e.target.style.borderColor = '#E2E8F0')} />
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E8ECF4' }}>
                {['Utilisateur', 'Rôle', 'Filiale(s)', 'Statut', 'Dernière connexion', ''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748B' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {utilisateurs.map(u => {
                const rc = roleColors[u.role] || roleColors['Lecteur']
                return (
                  <tr key={u.id} className="border-b" style={{ borderColor: '#F1F5F9' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                          style={{ background: '#0A0A0A', color: '#3A7A4A' }}>{u.initiales}</div>
                        <div>
                          <div className="font-medium text-sm" style={{ color: '#0A0A0A' }}>{u.nom}</div>
                          <div className="text-xs" style={{ color: '#94A3B8' }}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: rc.bg, color: rc.color }}>{u.role}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-1 flex-wrap">
                        {u.filialesAcces.map(f => (
                          <span key={f} className="text-xs px-2 py-0.5 rounded-full"
                            style={{ background: '#F2F7F3', color: '#1A5C2A' }}>{f}</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs font-medium"
                        style={{ color: u.statut === 'Actif' ? '#059669' : '#94A3B8' }}>
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: u.statut === 'Actif' ? '#10B981' : '#CBD5E1' }} />
                        {u.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{u.lastLogin}</td>
                    <td className="px-4 py-3.5">
                      <button className="text-xs font-medium hover:underline" style={{ color: '#3A7A4A' }}>
                        Gérer
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
