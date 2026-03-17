'use client'
import { Shield, Download } from 'lucide-react'
import { auditLog } from '@/data/mock'

const actionColors: Record<string, any> = {
  'Connexion': { bg: '#F0FAF4', color: '#059669' },
  'Création': { bg: '#EFF6FF', color: '#2563EB' },
  'Mise à jour': { bg: '#FFF7ED', color: '#C2410C' },
  'Suppression': { bg: '#FEF2F2', color: '#DC2626' },
}

export default function AuditPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Journal d'Audit
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Traçabilité complète de toutes les actions</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium border"
          style={{ background: 'white', color: '#0A0A0A', borderColor: '#E2E8F0' }}>
          <Download size={14} />
          Exporter CSV
        </button>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E8ECF4' }}>
                {['Horodatage', 'Utilisateur', 'IP', 'Module', 'Action', 'Objet', 'Détail', 'Filiale'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748B' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {auditLog.map(log => {
                const ac = actionColors[log.action] || { bg: '#F8FAFC', color: '#64748B' }
                return (
                  <tr key={log.id} className="border-b" style={{ borderColor: '#F1F5F9' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                    <td className="px-4 py-3.5 text-xs font-mono" style={{ color: '#64748B', whiteSpace: 'nowrap' }}>{log.ts}</td>
                    <td className="px-4 py-3.5 text-sm font-medium" style={{ color: '#0A0A0A' }}>{log.user}</td>
                    <td className="px-4 py-3.5 text-xs font-mono" style={{ color: '#94A3B8' }}>{log.ip}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: '#F2F7F3', color: '#1A5C2A' }}>{log.module}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ background: ac.bg, color: ac.color }}>{log.action}</span>
                    </td>
                    <td className="px-4 py-3.5 text-xs font-medium" style={{ color: '#0A0A0A' }}>{log.objet}</td>
                    <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{log.detail}</td>
                    <td className="px-4 py-3.5">
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: log.filiale === 'Guinée' ? '#F2F7F3' : log.filiale === 'Sénégal' ? '#F5F3FF' : '#FFFBEB', color: '#0A0A0A' }}>
                        {log.filiale}
                      </span>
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
