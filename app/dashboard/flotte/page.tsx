'use client'
import { useState } from 'react'
import { Truck, AlertTriangle, Plus, Search } from 'lucide-react'
import { vehicules } from '@/data/mock'

const statutStyle: Record<string, any> = {
  'Opérationnel': { bg: '#EAF4ED', color: '#3A7A4A', dot: '#5FAF72' },
  'Maintenance':  { bg: '#FFFBEB', color: '#D97706', dot: '#FBBF24' },
  'Immobilisé':   { bg: '#FEF2F2', color: '#DC2626', dot: '#EF4444' },
  'Disponible':   { bg: '#EFF6FF', color: '#2563EB', dot: '#3B82F6' },
}

const font = { fontFamily: 'Montserrat, sans-serif' }

export default function FlottePage() {
  const [search, setSearch] = useState('')
  const filtered = vehicules.filter(v =>
    v.immatriculation.toLowerCase().includes(search.toLowerCase()) ||
    v.marque.toLowerCase().includes(search.toLowerCase()) ||
    v.modele.toLowerCase().includes(search.toLowerCase())
  )
  const stats = {
    total: vehicules.length,
    ops:   vehicules.filter(v => v.statut === 'Opérationnel').length,
    maint: vehicules.filter(v => v.statut === 'Maintenance').length,
    immo:  vehicules.filter(v => v.statut === 'Immobilisé').length,
  }

  return (
    <div className="p-4 lg:p-6" style={font}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0D3320', ...font }}>Flotte WOMA</h1>
          <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>Gestion parc véhicules & maintenance</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold"
          style={{ background: '#0D3320', color: 'white', letterSpacing: '0.05em', ...font }}
          onMouseEnter={e => (e.currentTarget.style.background = '#3A7A4A')}
          onMouseLeave={e => (e.currentTarget.style.background = '#0D3320')}>
          <Plus size={13} />AJOUTER VÉHICULE
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total parc',     val: stats.total, color: '#0D3320', bg: '#EAF4ED' },
          { label: 'Opérationnels',  val: stats.ops,   color: '#3A7A4A', bg: '#EAF4ED' },
          { label: 'En maintenance', val: stats.maint,  color: '#D97706', bg: '#FFFBEB' },
          { label: 'Immobilisés',    val: stats.immo,   color: '#DC2626', bg: '#FEF2F2' },
        ].map(item => (
          <div key={item.label} className="rounded-xl p-4 border"
            style={{ background: item.bg, borderColor: item.bg, boxShadow: '0 1px 4px rgba(13,51,32,0.06)' }}>
            <div className="text-3xl font-bold mb-1" style={{ color: item.color, ...font }}>{item.val}</div>
            <div className="text-xs font-semibold" style={{ color: item.color, ...font }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-sm mb-5">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }} />
        <input value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Rechercher un véhicule..."
          className="w-full pl-9 pr-4 py-2.5 rounded-lg border text-xs outline-none"
          style={{ borderColor: '#C8DDD0', background: 'white', color: '#0A0A0A', ...font }}
          onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
          onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full" style={font}>
            <thead>
              <tr style={{ background: '#F5F9F6', borderBottom: '1px solid #C8DDD0' }}>
                {['Immatriculation','Véhicule','Filiale','Type','Statut','Kilométrage','Prochain entretien','Responsable',''].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: '#556B60' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => {
                const s = statutStyle[v.statut] || statutStyle['Disponible']
                const dateEntretien = new Date(v.prochainEntretien)
                const daysLeft = Math.ceil((dateEntretien.getTime() - Date.now()) / (1000 * 3600 * 24))
                const urgent = daysLeft < 0 || v.statut === 'Maintenance'
                return (
                  <tr key={v.id} className="border-b" style={{ borderColor: '#EAF4ED' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#F5F9F6')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                    <td className="px-4 py-3.5">
                      <span className="text-sm font-bold" style={{ color: '#0D3320', ...font }}>{v.immatriculation}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-sm" style={{ color: '#0D3320', ...font }}>{v.marque} {v.modele}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full font-semibold"
                        style={{ background: v.filiale === 'Guinée' ? '#EAF4ED' : '#F5F3FF', color: v.filiale === 'Guinée' ? '#1A4731' : '#7C3AED', ...font }}>
                        {v.filiale}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium" style={{ color: '#556B60', ...font }}>{v.type}</td>
                    <td className="px-4 py-3.5">
                      <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-semibold w-fit"
                        style={{ background: s.bg, color: s.color, ...font }}>
                        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: s.dot }} />
                        {v.statut}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-bold text-sm" style={{ color: '#0D3320', ...font }}>
                      {v.km.toLocaleString('fr-FR')} km
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-1.5">
                        {urgent && <AlertTriangle size={12} style={{ color: '#E53935' }} />}
                        <span className="text-xs font-medium" style={{ color: urgent ? '#E53935' : '#556B60', ...font }}>
                          {daysLeft < 0 ? `Retard ${Math.abs(daysLeft)}j` : daysLeft === 0 ? "Aujourd'hui" : `Dans ${daysLeft}j`}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium" style={{ color: '#556B60', ...font }}>{v.responsable}</td>
                    <td className="px-4 py-3.5">
                      <button className="text-xs font-bold hover:underline" style={{ color: '#3A7A4A', ...font }}>Détail</button>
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
