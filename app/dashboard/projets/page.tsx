'use client'
import { useState } from 'react'
import Link from 'next/link'
import { LayoutList, LayoutGrid, Plus, Search, Filter, ChevronRight, AlertCircle } from 'lucide-react'
import { projets, formatMillions } from '@/data/mock'

const statutStyle: Record<string, any> = {
  'En cours': { bg: '#EFF6FF', color: '#2563EB', dot: '#2563EB' },
  'En attente': { bg: '#FFFBEB', color: '#D97706', dot: '#F59E0B' },
  'Terminé': { bg: '#F0FAF4', color: '#059669', dot: '#1DB97A' },
  'Suspendu': { bg: '#FEF2F2', color: '#DC2626', dot: '#E53935' },
}

const risqueStyle: Record<string, any> = {
  'Faible': { color: '#059669', bg: '#F0FAF4' },
  'Moyen': { color: '#D97706', bg: '#FFFBEB' },
  'Élevé': { color: '#DC2626', bg: '#FEF2F2' },
}

const kanbanCols = ['En attente', 'En cours', 'Terminé', 'Suspendu']

export default function ProjetsPage() {
  const [view, setView] = useState<'table' | 'kanban'>('table')
  const [search, setSearch] = useState('')
  const [filtreStatut, setFiltreStatut] = useState('Tous')

  const filtered = projets.filter(p =>
    (filtreStatut === 'Tous' || p.statut === filtreStatut) &&
    (p.nom.toLowerCase().includes(search.toLowerCase()) ||
     p.ref.toLowerCase().includes(search.toLowerCase()) ||
     p.client.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="p-4 lg:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Projets & BTP
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>{projets.length} projets au total</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex rounded-lg border p-0.5" style={{ borderColor: '#E2E8F0', background: 'white' }}>
            {(['table', 'kanban'] as const).map(v => (
              <button key={v} onClick={() => setView(v)}
                className="px-3 py-1.5 rounded text-xs font-medium transition-all flex items-center gap-1.5"
                style={{ background: view === v ? '#0A0A0A' : 'transparent', color: view === v ? 'white' : '#64748B' }}>
                {v === 'table' ? <LayoutList size={13} /> : <LayoutGrid size={13} />}
                {v === 'table' ? 'Tableau' : 'Kanban'}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
            style={{ background: '#0A0A0A', color: 'white' }}>
            <Plus size={14} />
            Nouveau projet
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#94A3B8' }} />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher un projet, référence, client..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border text-sm outline-none"
            style={{ borderColor: '#E2E8F0', background: 'white', color: '#0A0A0A' }}
            onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
            onBlur={e => (e.target.style.borderColor = '#E2E8F0')} />
        </div>
        <div className="flex gap-2">
          {['Tous', 'En cours', 'En attente', 'Terminé'].map(s => (
            <button key={s} onClick={() => setFiltreStatut(s)}
              className="px-3 py-2.5 rounded-lg text-xs font-medium border transition-all"
              style={{
                background: filtreStatut === s ? '#0A0A0A' : 'white',
                color: filtreStatut === s ? 'white' : '#64748B',
                borderColor: filtreStatut === s ? '#0A0A0A' : '#E2E8F0',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* TABLE VIEW */}
      {view === 'table' && (
        <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: '1px solid #E8ECF4', background: '#F8FAFC' }}>
                  {['Référence', 'Projet', 'Filiale', 'Chef de projet', 'Statut', 'Avancement', 'Budget', 'Échéance', ''].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold tracking-wide"
                      style={{ color: '#64748B' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p, i) => {
                  const s = statutStyle[p.statut]
                  const pct = Math.round((p.depense / p.budget) * 100) || 0
                  return (
                    <tr key={p.id} className="border-b transition-colors"
                      style={{ borderColor: '#F1F5F9' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                      <td className="px-4 py-3.5">
                        <span className="text-xs font-mono font-medium" style={{ color: '#64748B' }}>{p.ref}</span>
                      </td>
                      <td className="px-4 py-3.5 max-w-xs">
                        <div className="font-medium text-sm truncate" style={{ color: '#0A0A0A' }}>{p.nom}</div>
                        <div className="text-xs truncate mt-0.5" style={{ color: '#94A3B8' }}>{p.client}</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{ background: p.filiale === 'Guinée' ? '#F2F7F3' : '#F5F3FF', color: p.filiale === 'Guinée' ? '#1A5C2A' : '#7C3AED' }}>
                          {p.filiale}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{ background: '#0A0A0A', color: '#3A7A4A', fontSize: 9 }}>
                            {p.chefInitials}
                          </div>
                          <span className="text-xs" style={{ color: '#64748B' }}>{p.chef.split(' ')[0]}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium w-fit"
                          style={{ background: s.bg, color: s.color }}>
                          <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                          {p.statut}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="w-24">
                          <div className="flex justify-between text-xs mb-1">
                            <span style={{ color: '#94A3B8' }}>Avancement</span>
                            <span className="font-semibold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>{p.avancement}%</span>
                          </div>
                          <div className="h-1.5 rounded-full w-full" style={{ background: '#F1F5F9' }}>
                            <div className="h-1.5 rounded-full" style={{ width: `${p.avancement}%`, background: p.avancement > 80 ? '#1DB97A' : p.avancement > 40 ? '#3A7A4A' : '#2D6A3F' }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="text-xs" style={{ color: '#0A0A0A' }}>
                          <span className="font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{formatMillions(p.depense)}</span>
                          <span style={{ color: '#94A3B8' }}> / {formatMillions(p.budget)}</span>
                        </div>
                        <div className="text-xs mt-0.5" style={{ color: pct > 90 ? '#E53935' : '#94A3B8' }}>{pct}% consommé</div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs" style={{ color: '#64748B' }}>
                          {new Date(p.dateFin).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <Link href={`/dashboard/projets/${p.id}`}
                          className="flex items-center gap-1 text-xs font-medium hover:underline"
                          style={{ color: '#3A7A4A', textDecoration: 'none' }}>
                          Voir <ChevronRight size={12} />
                        </Link>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <AlertCircle size={32} style={{ color: '#E2E8F0', margin: '0 auto 12px' }} />
              <p className="text-sm" style={{ color: '#94A3B8' }}>Aucun projet trouvé</p>
            </div>
          )}
        </div>
      )}

      {/* KANBAN VIEW */}
      {view === 'kanban' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {kanbanCols.map(col => {
            const colProjects = filtered.filter(p => p.statut === col)
            const s = statutStyle[col]
            return (
              <div key={col}>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: s.dot }} />
                  <span className="text-xs font-semibold" style={{ color: '#0A0A0A' }}>{col}</span>
                  <span className="ml-auto text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: s.bg, color: s.color }}>{colProjects.length}</span>
                </div>
                <div className="space-y-3">
                  {colProjects.map(p => (
                    <Link key={p.id} href={`/dashboard/projets/${p.id}`} style={{ textDecoration: 'none' }}>
                      <div className="kanban-card bg-white rounded-xl p-4 border cursor-pointer"
                        style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 6px rgba(13,51,32,0.06)' }}>
                        <div className="flex items-start justify-between mb-2">
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                            style={{ background: p.filiale === 'Guinée' ? '#F2F7F3' : '#F5F3FF', color: p.filiale === 'Guinée' ? '#1A5C2A' : '#7C3AED' }}>
                            {p.filiale}
                          </span>
                          <span className="text-xs px-1.5 py-0.5 rounded font-medium"
                            style={{ background: risqueStyle[p.risque].bg, color: risqueStyle[p.risque].color }}>
                            {p.risque}
                          </span>
                        </div>
                        <h4 className="font-semibold text-sm leading-snug mb-1" style={{ color: '#0A0A0A' }}>{p.nom}</h4>
                        <p className="text-xs mb-3" style={{ color: '#94A3B8' }}>{p.client}</p>
                        <div className="h-1.5 rounded-full w-full mb-1" style={{ background: '#F1F5F9' }}>
                          <div className="h-1.5 rounded-full" style={{ width: `${p.avancement}%`, background: '#3A7A4A' }} />
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs font-bold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>{p.avancement}%</span>
                          <div className="flex items-center gap-1.5">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                              style={{ background: '#0A0A0A', color: '#3A7A4A', fontSize: 8 }}>
                              {p.chefInitials}
                            </div>
                            <span className="text-xs" style={{ color: '#94A3B8' }}>{p.chef.split(' ')[0]}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                  {colProjects.length === 0 && (
                    <div className="text-center py-8 rounded-xl border-2 border-dashed" style={{ borderColor: '#E8ECF4' }}>
                      <p className="text-xs" style={{ color: '#CBD5E1' }}>Aucun projet</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
