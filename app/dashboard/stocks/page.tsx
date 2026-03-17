'use client'
import { stocks } from '@/data/mock'
import { Package } from 'lucide-react'

const stockStatut: Record<string, any> = {
  'RUPTURE': { bg: '#FEF2F2', color: '#DC2626', border: '#FECACA' },
  'SEUIL BAS': { bg: '#FFFBEB', color: '#D97706', border: '#FDE68A' },
  'OK': { bg: '#F0FAF4', color: '#059669', border: '#86EFAC' },
}

export default function StocksPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
          Stocks & Entrepôts
        </h1>
        <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Indoor supply — niveaux en temps réel</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stocks.map(s => {
          const st = stockStatut[s.statut]
          const pct = Math.min(100, Math.round((s.qte / (s.seuil * 3)) * 100))
          return (
            <div key={s.id} className="bg-white rounded-xl border p-5"
              style={{ borderColor: st.border, boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#F2F7F3' }}>
                  <Package size={16} style={{ color: '#1A5C2A' }} />
                </div>
                <span className="text-xs px-2 py-1 rounded-full font-bold border"
                  style={{ background: st.bg, color: st.color, borderColor: st.border }}>
                  {s.statut}
                </span>
              </div>
              <h3 className="font-semibold text-sm mb-0.5" style={{ color: '#0A0A0A' }}>{s.article}</h3>
              <p className="text-xs mb-3" style={{ color: '#94A3B8' }}>{s.categorie} · {s.entrepot}</p>
              <div className="h-2 rounded-full mb-2" style={{ background: '#F1F5F9' }}>
                <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: s.statut === 'OK' ? '#1DB97A' : s.statut === 'SEUIL BAS' ? '#F59E0B' : '#E53935' }} />
              </div>
              <div className="flex justify-between text-xs">
                <span className="font-bold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>{s.qte} {s.unite}</span>
                <span style={{ color: '#94A3B8' }}>Seuil: {s.seuil} {s.unite}</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
