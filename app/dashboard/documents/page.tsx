'use client'
import { FileText, Upload, Plus } from 'lucide-react'

const docs = [
  { name: 'Contrat Royal Ark v2.pdf', type: 'PDF', module: 'CRM', size: '2.4 Mo', date: '14 Mar 2025', uploader: 'MA' },
  { name: 'Budget Kaloum Q1-2025.xlsx', type: 'XLSX', module: 'Projet', size: '890 Ko', date: '12 Mar 2025', uploader: 'IS' },
  { name: 'Plan Réhabilitation Route.pdf', type: 'PDF', module: 'Projet', size: '14.2 Mo', date: '10 Mar 2025', uploader: 'MB' },
  { name: 'BC-2025-089 Badara.pdf', type: 'PDF', module: 'Achat', size: '340 Ko', date: '10 Mar 2025', uploader: 'FB' },
  { name: 'Devis CFAO Groupe Élec.pdf', type: 'PDF', module: 'Achat', size: '1.1 Mo', date: '08 Mar 2025', uploader: 'FB' },
  { name: 'Rapport Avancement Feb 2025.docx', type: 'DOCX', module: 'Projet', size: '5.6 Mo', date: '05 Mar 2025', uploader: 'AW' },
]

const typeColors: Record<string, any> = {
  PDF: { bg: '#FEF2F2', color: '#DC2626' },
  XLSX: { bg: '#F0FAF4', color: '#059669' },
  DOCX: { bg: '#EFF6FF', color: '#2563EB' },
}

const moduleColors: Record<string, any> = {
  CRM: { bg: '#F0FAF4', color: '#059669' },
  Projet: { bg: '#F5F3FF', color: '#7C3AED' },
  Achat: { bg: '#FFF7ED', color: '#C2410C' },
}

export default function DocumentsPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Documents
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Gestion documentaire centralisée (DMS)</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#0A0A0A', color: 'white' }}>
          <Upload size={14} />
          Importer
        </button>
      </div>

      {/* Upload zone */}
      <div className="border-2 border-dashed rounded-xl p-8 text-center mb-6 transition-colors"
        style={{ borderColor: '#C6DFC9', background: '#F8FAFC' }}>
        <Upload size={24} style={{ color: '#94A3B8', margin: '0 auto 8px' }} />
        <p className="text-sm font-medium mb-1" style={{ color: '#0A0A0A' }}>Glisser-déposer des fichiers ici</p>
        <p className="text-xs" style={{ color: '#94A3B8' }}>PDF, Word, Excel, images — max 50 Mo par fichier</p>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: '#F8FAFC', borderBottom: '1px solid #E8ECF4' }}>
              {['Document', 'Type', 'Module', 'Taille', 'Date', 'Par', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold" style={{ color: '#64748B' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {docs.map((d, i) => {
              const tc = typeColors[d.type] || { bg: '#F8FAFC', color: '#64748B' }
              const mc = moduleColors[d.module] || { bg: '#F8FAFC', color: '#64748B' }
              return (
                <tr key={i} className="border-b" style={{ borderColor: '#F1F5F9' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F5FBF7')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      <FileText size={14} style={{ color: '#94A3B8' }} />
                      <span className="text-sm font-medium" style={{ color: '#0A0A0A' }}>{d.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs px-2 py-0.5 rounded font-bold" style={{ background: tc.bg, color: tc.color }}>{d.type}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: mc.bg, color: mc.color }}>{d.module}</span>
                  </td>
                  <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{d.size}</td>
                  <td className="px-4 py-3.5 text-xs" style={{ color: '#64748B' }}>{d.date}</td>
                  <td className="px-4 py-3.5">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{ background: '#0A0A0A', color: '#3A7A4A', fontSize: 9 }}>{d.uploader}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex gap-2">
                      <button className="text-xs font-medium hover:underline" style={{ color: '#3A7A4A' }}>Télécharger</button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
