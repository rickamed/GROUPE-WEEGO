'use client'
import { useState } from 'react'
import { ShoppingCart, Package, Plus, Search, ChevronRight, AlertTriangle } from 'lucide-react'
import { commandesAchat, stocks, formatMillions } from '@/data/mock'

const statutsWorkflow = ['Demande', 'Validation N+1', 'Validation Direction', 'Commande', 'Livraison', 'Comptabilité', 'Terminé']

const statutColors: Record<string, any> = {
  'Validation Direction': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
  'Livraison': { bg: '#EFF6FF', color: '#2563EB', border: '#BFDBFE' },
  'Comptabilité': { bg: '#F5F3FF', color: '#7C3AED', border: '#DDD6FE' },
  'Commande': { bg: '#FFF7ED', color: '#C2410C', border: '#FED7AA' },
  'Terminé': { bg: '#F0FAF4', color: '#059669', border: '#86EFAC' },
}

const stockStatut: Record<string, any> = {
  'RUPTURE': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
  'SEUIL BAS': { bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
  'OK': { bg: '#F0FAF4', color: '#059669', border: '#86EFAC' },
}

export default function SupplyPage() {
  const [tab, setTab] = useState<'commandes' | 'stocks'>('commandes')

  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Achats & Supply Chain
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Workflow complet demande → comptabilité</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#0A0A0A', color: 'white' }}>
          <Plus size={14} />
          Nouvelle demande
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl mb-6 w-fit" style={{ background: '#F1F5F9' }}>
        {[['commandes', 'Bons de commande', ShoppingCart], ['stocks', 'Stocks', Package]].map(([val, label, Icon]: any) => (
          <button key={val} onClick={() => setTab(val)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{ background: tab === val ? 'white' : 'transparent', color: tab === val ? '#0A0A0A' : '#64748B', boxShadow: tab === val ? '0 1px 4px rgba(13,51,32,0.1)' : 'none' }}>
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {/* COMMANDES */}
      {tab === 'commandes' && (
        <div className="space-y-4">
          {commandesAchat.map(bc => {
            const statutIdx = statutsWorkflow.indexOf(bc.statut)
            const s = statutColors[bc.statut] || { bg: '#F8FAFC', color: '#64748B', border: '#E2E8F0' }
            return (
              <div key={bc.id} className="bg-white rounded-xl border p-5"
                style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm font-bold" style={{ color: '#0A0A0A' }}>{bc.ref}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full border font-medium"
                        style={{ background: s.bg, color: s.color, borderColor: s.border }}>
                        {bc.statut}
                      </span>
                      {bc.urgence === 'Haute' && (
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1"
                          style={{ background: '#FEF2F2', color: '#DC2626' }}>
                          <AlertTriangle size={10} />
                          Urgent
                        </span>
                      )}
                    </div>
                    <p className="font-semibold text-sm" style={{ color: '#0A0A0A' }}>{bc.fournisseur}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{bc.articles}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="font-bold text-lg" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>
                      {formatMillions(bc.montant)} GNF
                    </div>
                    <div className="text-xs" style={{ color: '#94A3B8' }}>{new Date(bc.dateCreation).toLocaleDateString('fr-FR')}</div>
                  </div>
                </div>

                {/* Workflow stepper */}
                <div className="flex items-center gap-0">
                  {statutsWorkflow.map((s, i) => {
                    const done = i < statutIdx
                    const current = i === statutIdx
                    const last = i === statutsWorkflow.length - 1
                    return (
                      <div key={s} className="flex items-center flex-1 min-w-0">
                        <div className="flex flex-col items-center">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{
                              background: done ? '#1DB97A' : current ? '#3A7A4A' : '#E2E8F0',
                              color: done || current ? 'white' : '#94A3B8',
                              fontSize: 9,
                              boxShadow: current ? '0 0 0 3px rgba(58,122,74,0.25)' : 'none'
                            }}>
                            {done ? '✓' : i + 1}
                          </div>
                          <span className="text-xs mt-1 text-center hidden lg:block" style={{ color: current ? '#3A7A4A' : done ? '#1DB97A' : '#94A3B8', fontSize: 9, maxWidth: 60 }}>
                            {s}
                          </span>
                        </div>
                        {!last && <div className="flex-1 h-0.5 mx-1" style={{ background: done ? '#1DB97A' : '#E2E8F0' }} />}
                      </div>
                    )
                  })}
                </div>

                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs" style={{ color: '#94A3B8' }}>Projet: {bc.projet}</span>
                  {bc.statut === 'Validation Direction' && (
                    <div className="flex gap-2">
                      <button className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{ background: '#F0FAF4', color: '#059669' }}>
                        ✓ Valider
                      </button>
                      <button className="px-3 py-1 rounded-lg text-xs font-medium"
                        style={{ background: '#FEF2F2', color: '#DC2626' }}>
                        ✗ Rejeter
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* STOCKS */}
      {tab === 'stocks' && (
        <div>
          {/* Alert summary */}
          <div className="grid grid-cols-3 gap-3 mb-5">
            {[
              { label: 'En rupture', count: stocks.filter(s => s.statut === 'RUPTURE').length, color: '#DC2626', bg: '#FEF2F2' },
              { label: 'Seuil bas', count: stocks.filter(s => s.statut === 'SEUIL BAS').length, color: '#D97706', bg: '#FFFBEB' },
              { label: 'OK', count: stocks.filter(s => s.statut === 'OK').length, color: '#059669', bg: '#F0FAF4' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-3 p-3 rounded-xl border"
                style={{ background: item.bg, borderColor: item.bg }}>
                <div className="text-2xl font-bold" style={{ color: item.color, fontFamily: 'Space Grotesk, sans-serif' }}>{item.count}</div>
                <div className="text-xs font-medium" style={{ color: item.color }}>{item.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4' }}>
            <table className="w-full">
              <thead>
                <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E8ECF4' }}>
                  {['Article', 'Catégorie', 'Quantité', 'Seuil min.', 'Entrepôt', 'Statut'].map(h => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748B' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {stocks.map(s => {
                  const st = stockStatut[s.statut]
                  return (
                    <tr key={s.id} className="border-b" style={{ borderColor: '#F1F5F9' }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                      <td className="px-4 py-3.5 font-medium text-sm" style={{ color: '#0A0A0A' }}>{s.article}</td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{s.categorie}</td>
                      <td className="px-4 py-3.5 font-bold text-sm" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>
                        {s.qte} <span className="font-normal text-xs" style={{ color: '#94A3B8' }}>{s.unite}</span>
                      </td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: '#94A3B8' }}>{s.seuil} {s.unite}</td>
                      <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{s.entrepot}</td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs px-2 py-1 rounded-full font-semibold border"
                          style={{ background: st.bg, color: st.color, borderColor: st.border }}>
                          {s.statut}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
