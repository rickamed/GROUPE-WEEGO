'use client'
import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { ArrowLeft, AlertTriangle, Users, FileText, Activity } from 'lucide-react'
import { projets, ganttPhases, formatMillions, formatXOF } from '@/data/mock'

const statutStyle: Record<string, any> = {
  'En cours': { bg: '#EFF6FF', color: '#2563EB', dot: '#3B82F6' },
  'En attente': { bg: '#FFFBEB', color: '#D97706', dot: '#FBBF24' },
  'Terminé': { bg: '#F0FAF4', color: '#059669', dot: '#10B981' },
  'Suspendu': { bg: '#FEF2F2', color: '#DC2626', dot: '#EF4444' },
}

const risqueStyle: Record<string, any> = {
  'Faible': { color: '#059669', bg: '#F0FAF4' },
  'Moyen': { color: '#D97706', bg: '#FFFBEB' },
  'Élevé': { color: '#DC2626', bg: '#FEF2F2' },
}

const tabs = ['Vue générale', 'Gantt', 'Équipe', 'Journal']

export default function ProjetDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState('Vue générale')

  const projet = projets.find(p => p.id === params.id)
  if (!projet) return (
    <div className="p-6 text-center">
      <p style={{ color: '#94A3B8' }}>Projet introuvable.</p>
      <button onClick={() => router.back()} className="mt-4 text-sm" style={{ color: '#3A7A4A' }}>← Retour</button>
    </div>
  )

  const s = statutStyle[projet.statut]
  const r = risqueStyle[projet.risque]
  const pctBudget = Math.round((projet.depense / projet.budget) * 100)

  return (
    <div className="p-4 lg:p-6">
      {/* Back + header */}
      <button onClick={() => router.back()}
        className="flex items-center gap-2 text-sm mb-5 hover:opacity-70 transition-opacity"
        style={{ color: '#64748B' }}>
        <ArrowLeft size={15} />
        Retour aux projets
      </button>

      {/* Hero */}
      <div className="bg-white rounded-xl border p-5 mb-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-mono font-bold px-2 py-1 rounded" style={{ background: '#F2F7F3', color: '#1A5C2A' }}>{projet.ref}</span>
              <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: s.bg, color: s.color }}>
                <div className="w-1.5 h-1.5 rounded-full" style={{ background: s.dot }} />
                {projet.statut}
              </span>
              <span className="text-xs px-2 py-1 rounded-full font-medium" style={{ background: r.bg, color: r.color }}>
                Risque {projet.risque}
              </span>
            </div>
            <h1 className="text-xl font-bold mb-1" style={{ color: '#0A0A0A', fontFamily: 'Playfair Display, serif' }}>
              {projet.nom}
            </h1>
            <p className="text-sm" style={{ color: '#64748B' }}>{projet.client} · {projet.localisation}</p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg text-sm font-medium border"
              style={{ background: 'white', color: '#0A0A0A', borderColor: '#E2E8F0' }}>
              Modifier
            </button>
            <button className="px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: '#0A0A0A', color: 'white' }}>
              Rapport
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl mb-5 w-fit" style={{ background: '#F1F5F9' }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
            style={{ background: activeTab === tab ? 'white' : 'transparent', color: activeTab === tab ? '#0A0A0A' : '#64748B', boxShadow: activeTab === tab ? '0 1px 4px rgba(13,51,32,0.1)' : 'none' }}>
            {tab}
          </button>
        ))}
      </div>

      {/* VUE GÉNÉRALE */}
      {activeTab === 'Vue générale' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left col */}
          <div className="lg:col-span-2 space-y-5">
            {/* Info grid */}
            <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#0A0A0A' }}>Informations générales</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ['Client', projet.client],
                  ['Localisation', projet.localisation],
                  ['Chef de projet', projet.chef],
                  ['Filiale', projet.filiale],
                  ['Date début', new Date(projet.dateDebut).toLocaleDateString('fr-FR')],
                  ['Date fin prévue', new Date(projet.dateFin).toLocaleDateString('fr-FR')],
                ].map(([label, val]) => (
                  <div key={label}>
                    <p className="text-xs mb-0.5" style={{ color: '#94A3B8' }}>{label}</p>
                    <p className="text-sm font-medium" style={{ color: '#0A0A0A' }}>{val}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <h3 className="font-semibold text-sm mb-3" style={{ color: '#0A0A0A' }}>Description</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{projet.description}</p>
            </div>

            {/* Avancement phases */}
            <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#0A0A0A' }}>Avancement global</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative w-20 h-20 flex-shrink-0">
                  <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#F1F5F9" strokeWidth="3" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#3A7A4A" strokeWidth="3"
                      strokeDasharray={`${projet.avancement} ${100 - projet.avancement}`} strokeLinecap="round" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>{projet.avancement}%</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1" style={{ color: '#0A0A0A' }}>Projet en cours</p>
                  <p className="text-xs" style={{ color: '#94A3B8' }}>
                    {projet.avancement < 30 ? 'Phase initiale — fondations en cours' :
                      projet.avancement < 60 ? 'Phase intermédiaire — gros œuvre' :
                        projet.avancement < 90 ? 'Phase avancée — second œuvre' :
                          'Phase finale — réception imminente'}
                  </p>
                </div>
              </div>
              <div className="w-full h-2 rounded-full" style={{ background: '#F1F5F9' }}>
                <div className="h-2 rounded-full" style={{ width: `${projet.avancement}%`, background: 'linear-gradient(90deg, #3A7A4A, #4CAF6E)' }} />
              </div>
            </div>
          </div>

          {/* Right col */}
          <div className="space-y-5">
            {/* Budget */}
            <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#0A0A0A' }}>Budget</h3>
              <div className="space-y-3">
                {[
                  { label: 'Budget total', val: formatMillions(projet.budget) + ' GNF', color: '#0A0A0A' },
                  { label: 'Dépensé', val: formatMillions(projet.depense) + ' GNF', color: '#3A7A4A' },
                  { label: 'Disponible', val: formatMillions(projet.budget - projet.depense) + ' GNF', color: '#1DB97A' },
                ].map(item => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-xs" style={{ color: '#94A3B8' }}>{item.label}</span>
                    <span className="text-xs font-bold" style={{ color: item.color, fontFamily: 'Space Grotesk, sans-serif' }}>{item.val}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3">
                <div className="w-full h-2 rounded-full" style={{ background: '#F1F5F9' }}>
                  <div className="h-2 rounded-full" style={{ width: `${pctBudget}%`, background: pctBudget > 85 ? '#E53935' : '#3A7A4A' }} />
                </div>
                <p className="text-xs mt-1 text-right" style={{ color: pctBudget > 85 ? '#E53935' : '#94A3B8' }}>{pctBudget}% consommé</p>
              </div>
            </div>

            {/* Quick stats */}
            <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: '#0A0A0A' }}>Récapitulatif</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Users, label: 'Équipe', val: projet.equipe.length + ' pers.', color: '#1A5C2A' },
                  { icon: FileText, label: 'Documents', val: '6', color: '#7C3AED' },
                  { icon: Activity, label: 'Tâches', val: '12 actives', color: '#3A7A4A' },
                  { icon: AlertTriangle, label: 'Risque', val: projet.risque, color: r.color },
                ].map(item => (
                  <div key={item.label} className="p-3 rounded-xl" style={{ background: '#F8FAFC' }}>
                    <item.icon size={14} style={{ color: item.color, marginBottom: 6 }} />
                    <div className="text-xs font-bold" style={{ color: '#0A0A0A', fontFamily: 'Space Grotesk, sans-serif' }}>{item.val}</div>
                    <div className="text-xs" style={{ color: '#94A3B8' }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GANTT */}
      {activeTab === 'Gantt' && (
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-semibold text-sm mb-5" style={{ color: '#0A0A0A' }}>Planning Gantt — {projet.nom}</h3>
          <div className="space-y-3">
            {/* Header weeks */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-36 flex-shrink-0" />
              <div className="flex-1 flex">
                {Array.from({ length: 13 }, (_, i) => (
                  <div key={i} className="flex-1 text-center text-xs" style={{ color: '#94A3B8' }}>S{i * 4 + 1}</div>
                ))}
              </div>
            </div>
            {ganttPhases.map(phase => {
              const startPct = (phase.debut / 52) * 100
              const widthPct = (phase.duree / 52) * 100
              return (
                <div key={phase.id} className="flex items-center gap-2">
                  <div className="w-36 flex-shrink-0">
                    <p className="text-xs font-medium truncate" style={{ color: '#0A0A0A' }}>{phase.phase}</p>
                    <p className="text-xs" style={{ color: '#94A3B8' }}>{phase.duree} semaines</p>
                  </div>
                  <div className="flex-1 relative h-8 rounded-lg" style={{ background: '#F8FAFC' }}>
                    {/* Today marker */}
                    <div className="absolute top-0 bottom-0 w-0.5 z-10"
                      style={{ left: `${(projet.avancement / 100) * 100}%`, background: '#E53935', opacity: 0.5 }} />
                    <div className="absolute top-1 bottom-1 rounded"
                      style={{ left: `${startPct}%`, width: `${widthPct}%`, background: phase.color, opacity: phase.statut === 'À venir' ? 0.35 : 0.9 }}>
                      <div className="h-full flex items-center justify-center px-2">
                        <span className="text-xs font-medium text-white truncate"
                          style={{ fontSize: 10, display: widthPct > 10 ? 'block' : 'none' }}>
                          {phase.statut}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="w-20 flex-shrink-0">
                    <span className="text-xs px-2 py-0.5 rounded-full"
                      style={{ background: phase.statut === 'Terminé' ? '#F0FAF4' : phase.statut === 'En cours' ? '#FFFBEB' : '#F8FAFC', color: phase.statut === 'Terminé' ? '#059669' : phase.statut === 'En cours' ? '#D97706' : '#94A3B8' }}>
                      {phase.statut}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
          <div className="flex gap-4 mt-5 pt-4 border-t" style={{ borderColor: '#F1F5F9' }}>
            {[['#1DB97A', 'Terminé'], ['#3A7A4A', 'En cours'], ['#94A3B8', 'À venir'], ['#2D6A3F', 'Jalon']].map(([color, label]) => (
              <div key={label} className="flex items-center gap-1.5 text-xs" style={{ color: '#64748B' }}>
                <div className="w-3 h-3 rounded" style={{ background: color }} />
                {label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ÉQUIPE */}
      {activeTab === 'Équipe' && (
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-semibold text-sm mb-5" style={{ color: '#0A0A0A' }}>Membres de l'équipe</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {projet.equipe.map((membre, i) => {
              const initiales = membre.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
              return (
                <div key={membre} className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: '#F8FAFC', border: '1px solid #F1F5F9' }}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: i === 0 ? '#0A0A0A' : '#3A7A4A', color: i === 0 ? '#3A7A4A' : '#0A0A0A' }}>
                    {initiales}
                  </div>
                  <div>
                    <p className="text-sm font-medium" style={{ color: '#0A0A0A' }}>{membre}</p>
                    <p className="text-xs" style={{ color: '#94A3B8' }}>{i === 0 ? 'Chef de projet' : 'Membre'}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* JOURNAL */}
      {activeTab === 'Journal' && (
        <div className="bg-white rounded-xl border p-5" style={{ borderColor: '#E8ECF4', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-semibold text-sm mb-5" style={{ color: '#0A0A0A' }}>Journal d'activités</h3>
          <div className="space-y-4">
            {[
              { type: 'avancement', msg: `Avancement mis à jour: ${projet.avancement - 2}% → ${projet.avancement}%`, who: projet.chefInitials, nom: projet.chef, time: 'Il y a 2h', color: '#3A7A4A' },
              { type: 'document', msg: 'Rapport mensuel Février 2025 ajouté au DMS', who: projet.chefInitials, nom: projet.chef, time: 'Il y a 1j', color: '#7C3AED' },
              { type: 'commentaire', msg: 'Réunion de chantier validée — prochaine visite terrain le 20 mars', who: 'AW', nom: 'Abdou Wahab Ben Geloune', time: 'Il y a 2j', color: '#1A5C2A' },
              { type: 'budget', msg: 'Bon de commande BC-2025-089 rattaché au projet', who: 'FB', nom: 'Fatoumata Bah', time: 'Il y a 3j', color: '#C2410C' },
              { type: 'risque', msg: 'Risque délai identifié — phase terrassement en retard de 8j', who: projet.chefInitials, nom: projet.chef, time: 'Il y a 5j', color: '#E53935' },
            ].map((entry, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: entry.color + '20', color: entry.color }}>
                    {entry.who}
                  </div>
                  {i < 4 && <div className="w-0.5 flex-1 mt-2" style={{ background: '#F1F5F9', minHeight: 16 }} />}
                </div>
                <div className="flex-1 pb-2">
                  <p className="text-sm" style={{ color: '#0A0A0A' }}>{entry.msg}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{entry.nom} · {entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
