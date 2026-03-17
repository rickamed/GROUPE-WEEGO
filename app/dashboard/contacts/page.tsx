'use client'
import { Building2, Plus } from 'lucide-react'

export default function ContactsPage() {
  return (
    <div className="p-4 lg:p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
            Contacts & Entreprises
          </h1>
          <p className="text-sm mt-0.5" style={{ color: '#94A3B8' }}>Partenaires, clients, institutions</p>
        </div>
        <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium"
          style={{ background: '#0A0A0A', color: 'white' }}>
          <Plus size={14} />
          Nouveau contact
        </button>
      </div>
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
          style={{ background: '#F2F7F3' }}>
          <Building2 size={28} style={{ color: '#1A5C2A' }} />
        </div>
        <h3 className="font-bold text-lg mb-2" style={{ color: '#0A0A0A' }}>Module en construction</h3>
        <p className="text-sm max-w-xs" style={{ color: '#94A3B8' }}>
          La liste complète des contacts et entreprises sera disponible ici. Les données CRM sont accessibles via le Pipeline.
        </p>
      </div>
    </div>
  )
}
