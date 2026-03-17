'use client'
import { useState } from 'react'
import { Plus, Search, TrendingUp, Calendar, X, Phone, Mail, User, ChevronDown, MessageSquare, CheckCircle } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { etapesCRM, formatMillions } from '@/data/mock'

const stageColors: Record<string, any> = {
  'Prospect':      { bg: '#F8FAFC', header: '#64748B', dot: '#94A3B8', border: '#E2E8F0' },
  'Qualification': { bg: '#EFF6FF', header: '#2563EB', dot: '#3B82F6', border: '#BFDBFE' },
  'Proposition':   { bg: '#FFF7ED', header: '#C2410C', dot: '#F97316', border: '#FED7AA' },
  'Négociation':   { bg: '#FFFBEB', header: '#D97706', dot: '#FBBF24', border: '#FDE68A' },
  'Gagné':         { bg: '#EAF4ED', header: '#3A7A4A', dot: '#5FAF72', border: '#C8DDD0' },
  'Perdu':         { bg: '#FEF2F2', header: '#DC2626', dot: '#EF4444', border: '#FECACA' },
}

const serviceColors: Record<string, any> = {
  'Tech':          { bg: '#EAF4ED', color: '#1A4731' },
  'BTP':           { bg: '#FFF7ED', color: '#C2410C' },
  'Mobilité':      { bg: '#EAF4ED', color: '#3A7A4A' },
  'Supply':        { bg: '#F5F3FF', color: '#7C3AED' },
  'Institutionnel':{ bg: '#FFFBEB', color: '#D97706' },
}

export default function CRMPage() {
  const { opportunites, updateOpportuniteEtape, setShowNouveauModal, filiale } = useApp()
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<any>(null)
  const [activityLog, setActivityLog] = useState<Record<string, string[]>>({})
  const [newActivity, setNewActivity] = useState('')
  const [activityType, setActivityType] = useState('Note')
  const [stageChanging, setStageChanging] = useState(false)

  const filtered = opportunites.filter(o => {
    const matchSearch = o.entreprise.toLowerCase().includes(search.toLowerCase()) ||
      o.titre.toLowerCase().includes(search.toLowerCase())
    const matchFiliale = filiale === 'Groupe' || o.filiale === filiale
    return matchSearch && matchFiliale
  })

  const totalPipeline = filtered
    .filter(o => !['Gagné', 'Perdu'].includes(o.etape))
    .reduce((s, o) => s + o.valeur, 0)

  const handleChangeEtape = (id: string, etape: string) => {
    updateOpportuniteEtape(id, etape)
    if (selected?.id === id) setSelected((prev: any) => ({ ...prev, etape }))
    setStageChanging(false)
  }

  const handleAddActivity = () => {
    if (!newActivity.trim() || !selected) return
    const entry = `[${activityType}] ${newActivity}`
    setActivityLog(prev => ({
      ...prev,
      [selected.id]: [entry, ...(prev[selected.id] || [])]
    }))
    setNewActivity('')
  }

  return (
    <div className="h-full flex flex-col" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      {/* Header */}
      <div className="px-4 lg:px-6 pt-6 pb-4 flex-shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h1 className="text-2xl font-bold" style={{ color: '#0D3320' }}>Pipeline Commercial</h1>
            <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>
              Pipeline actif: <span className="font-bold" style={{ color: '#0D3320' }}>{formatMillions(totalPipeline)} GNF</span>
              {' '}· {filtered.filter(o => !['Gagné','Perdu'].includes(o.etape)).length} opportunités
              {filiale !== 'Groupe' && <span className="ml-2 px-2 py-0.5 rounded-full text-xs font-semibold"
                style={{ background: '#EAF4ED', color: '#3A7A4A' }}>Filiale {filiale}</span>}
            </p>
          </div>
          <button onClick={() => setShowNouveauModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold w-fit"
            style={{ background: '#0D3320', color: 'white', letterSpacing: '0.04em' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#3A7A4A')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0D3320')}>
            <Plus size={13} /> NOUVELLE OPPORTUNITÉ
          </button>
        </div>
        <div className="relative max-w-sm">
          <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher..."
            className="w-full pl-9 pr-4 py-2 rounded-lg border text-xs outline-none"
            style={{ borderColor: '#C8DDD0', background: 'white', color: '#0A0A0A' }}
            onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
            onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
        </div>
      </div>

      {/* Kanban */}
      <div className="flex-1 overflow-x-auto px-4 lg:px-6 pb-6 min-h-0">
        <div className="flex gap-4 h-full" style={{ minWidth: 'max-content' }}>
          {etapesCRM.map(etape => {
            const cols = filtered.filter(o => o.etape === etape)
            const stageVal = cols.reduce((s, o) => s + o.valeur, 0)
            const sc = stageColors[etape]
            return (
              <div key={etape} className="flex flex-col rounded-xl overflow-hidden border flex-shrink-0"
                style={{ width: 272, borderColor: sc.border, background: sc.bg }}>
                <div className="px-3 py-3 border-b flex-shrink-0" style={{ borderColor: sc.border }}>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: sc.dot }} />
                    <span className="text-xs font-bold tracking-wide" style={{ color: sc.header }}>{etape.toUpperCase()}</span>
                    <span className="ml-auto text-xs font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: 'white', color: sc.header }}>{cols.length}</span>
                  </div>
                  {stageVal > 0 && (
                    <p className="text-xs font-bold" style={{ color: sc.header }}>{formatMillions(stageVal)} GNF</p>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-2">
                  {cols.map(o => {
                    const svc = serviceColors[o.service] || serviceColors['Tech']
                    return (
                      <div key={o.id} onClick={() => setSelected(o)}
                        className="bg-white rounded-xl p-3 border cursor-pointer transition-all"
                        style={{ borderColor: '#E8ECF4', boxShadow: '0 1px 4px rgba(13,51,32,0.06)' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(13,51,32,0.12)' }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 1px 4px rgba(13,51,32,0.06)' }}>
                        <div className="flex items-start justify-between gap-1 mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
                              style={{ background: '#0D3320', color: '#5FAF72' }}>{o.initiales}</div>
                            <span className="text-xs font-bold leading-tight" style={{ color: '#0D3320' }}>{o.entreprise}</span>
                          </div>
                          <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold flex-shrink-0"
                            style={{ background: svc.bg, color: svc.color }}>{o.service}</span>
                        </div>
                        <p className="text-xs leading-snug mb-2" style={{ color: '#556B60' }}>{o.titre}</p>
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-sm" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>
                            {formatMillions(o.valeur)} GNF
                          </span>
                          <span className="text-xs px-2 py-0.5 rounded-full font-bold"
                            style={{ background: o.probabilite >= 70 ? '#EAF4ED' : o.probabilite >= 40 ? '#FFFBEB' : '#FEF2F2', color: o.probabilite >= 70 ? '#3A7A4A' : o.probabilite >= 40 ? '#D97706' : '#DC2626' }}>
                            {o.probabilite}%
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1">
                            <div className="w-5 h-5 rounded-full flex items-center justify-center font-bold"
                              style={{ background: '#3A7A4A', color: 'white', fontSize: 8 }}>{o.proprietaire}</div>
                            <span className="text-xs" style={{ color: '#9CB8A5' }}>{o.proprietaireNom.split(' ').pop()}</span>
                          </div>
                          <span className="text-xs" style={{ color: o.dernierContact > 7 ? '#E53935' : '#9CB8A5' }}>
                            {o.dernierContact === 0 ? 'Auj.' : `${o.dernierContact}j`}
                          </span>
                        </div>
                        {/* Activity count */}
                        {activityLog[o.id]?.length > 0 && (
                          <div className="mt-2 flex items-center gap-1 text-xs" style={{ color: '#3A7A4A' }}>
                            <MessageSquare size={10} />
                            {activityLog[o.id].length} activité{activityLog[o.id].length > 1 ? 's' : ''}
                          </div>
                        )}
                      </div>
                    )
                  })}
                  {cols.length === 0 && (
                    <div className="text-center py-8 rounded-xl border-2 border-dashed" style={{ borderColor: `${sc.dot}40` }}>
                      <p className="text-xs" style={{ color: sc.dot }}>Aucune opportunité</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(13,51,32,0.5)', backdropFilter: 'blur(4px)' }}
          onClick={e => e.target === e.currentTarget && setSelected(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden animate-slide-up"
            style={{ boxShadow: '0 24px 64px rgba(13,51,32,0.3)', maxHeight: '90vh' }}>
            {/* Modal header */}
            <div className="flex items-start gap-3 p-5 border-b" style={{ borderColor: '#C8DDD0' }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold"
                style={{ background: '#0D3320', color: '#5FAF72' }}>{selected.initiales}</div>
              <div className="flex-1 min-w-0">
                <h2 className="font-bold text-base" style={{ color: '#0D3320' }}>{selected.titre}</h2>
                <p className="text-sm" style={{ color: '#556B60' }}>{selected.entreprise}</p>
              </div>
              <button onClick={() => setSelected(null)} style={{ color: '#9CB8A5' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#0D3320')}
                onMouseLeave={e => (e.currentTarget.style.color = '#9CB8A5')}>
                <X size={18} />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5" style={{ maxHeight: 'calc(90vh - 80px)' }}>
              {/* KPIs */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Valeur', val: formatMillions(selected.valeur) + ' GNF' },
                  { label: 'Probabilité', val: selected.probabilite + '%' },
                  { label: 'Clôture', val: new Date(selected.dateCloture).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) },
                ].map(item => (
                  <div key={item.label} className="text-center p-3 rounded-xl" style={{ background: '#F5F9F6' }}>
                    <p className="text-xs mb-1" style={{ color: '#9CB8A5' }}>{item.label}</p>
                    <p className="font-bold text-sm" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>{item.val}</p>
                  </div>
                ))}
              </div>

              {/* Stage changer */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs font-bold uppercase tracking-wide" style={{ color: '#0D3320' }}>Étape du pipeline</p>
                  <button onClick={() => setStageChanging(!stageChanging)}
                    className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg"
                    style={{ background: '#EAF4ED', color: '#3A7A4A' }}>
                    Changer <ChevronDown size={11} />
                  </button>
                </div>
                <div className="flex gap-1 mb-2">
                  {['Prospect','Qualification','Proposition','Négociation','Gagné'].map((s, i) => {
                    const activeIdx = ['Prospect','Qualification','Proposition','Négociation','Gagné'].indexOf(selected.etape)
                    return <div key={s} className="flex-1 h-2 rounded-full" style={{ background: i <= activeIdx ? '#3A7A4A' : '#E2E8F0' }} />
                  })}
                </div>
                <p className="text-xs font-semibold" style={{ color: stageColors[selected.etape]?.header || '#64748B' }}>
                  {selected.etape}
                </p>
                {stageChanging && (
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {etapesCRM.map(e => (
                      <button key={e} onClick={() => handleChangeEtape(selected.id, e)}
                        className="py-1.5 px-2 rounded-lg text-xs font-semibold border transition-all"
                        style={{
                          background: selected.etape === e ? '#0D3320' : 'white',
                          color: selected.etape === e ? 'white' : '#0D3320',
                          borderColor: selected.etape === e ? '#0D3320' : '#C8DDD0',
                        }}>
                        {e}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              {selected.description && (
                <p className="text-sm leading-relaxed" style={{ color: '#556B60' }}>{selected.description}</p>
              )}

              {/* Contact */}
              {selected.contacts?.length > 0 && (
                <div className="p-4 rounded-xl" style={{ background: '#EAF4ED', border: '1px solid #C8DDD0' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <User size={13} style={{ color: '#3A7A4A' }} />
                    <span className="text-xs font-bold" style={{ color: '#0D3320' }}>Contact principal</span>
                  </div>
                  {selected.contacts.map((c: any) => (
                    <div key={c.nom}>
                      <p className="font-bold text-sm" style={{ color: '#0D3320' }}>{c.nom}</p>
                      <p className="text-xs mb-2" style={{ color: '#556B60' }}>{c.poste}</p>
                      <div className="space-y-1">
                        {c.email && <div className="flex items-center gap-2 text-xs" style={{ color: '#556B60' }}><Mail size={10} />{c.email}</div>}
                        {c.tel   && <div className="flex items-center gap-2 text-xs" style={{ color: '#556B60' }}><Phone size={10} />{c.tel}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Probability bar */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-bold" style={{ color: '#0D3320' }}>Probabilité de closing</span>
                  <span className="text-xs font-bold" style={{ color: '#3A7A4A' }}>{selected.probabilite}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: '#EAF4ED' }}>
                  <div className="h-2 rounded-full" style={{ width: `${selected.probabilite}%`, background: 'linear-gradient(90deg, #0D3320, #3A7A4A)' }} />
                </div>
              </div>

              {/* Activity log */}
              <div>
                <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: '#0D3320' }}>
                  Journal d'activités
                </p>
                {/* Add activity */}
                <div className="flex gap-2 mb-3">
                  <select value={activityType} onChange={e => setActivityType(e.target.value)}
                    className="px-2 py-2 rounded-lg border text-xs outline-none flex-shrink-0"
                    style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>
                    {['Note', 'Appel', 'Email', 'Réunion', 'Tâche'].map(t => <option key={t}>{t}</option>)}
                  </select>
                  <input value={newActivity} onChange={e => setNewActivity(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleAddActivity()}
                    placeholder="Ajouter une activité... (Entrée)"
                    className="flex-1 px-3 py-2 rounded-lg border text-xs outline-none"
                    style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                    onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
                    onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
                  <button onClick={handleAddActivity}
                    className="px-3 py-2 rounded-lg text-xs font-bold"
                    style={{ background: '#0D3320', color: 'white' }}
                    onMouseEnter={e => (e.currentTarget.style.background = '#3A7A4A')}
                    onMouseLeave={e => (e.currentTarget.style.background = '#0D3320')}>
                    +
                  </button>
                </div>
                {/* Activity list */}
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {(activityLog[selected.id] || []).map((entry, i) => (
                    <div key={i} className="flex items-start gap-2 p-2 rounded-lg"
                      style={{ background: '#F5F9F6', border: '1px solid #EAF4ED' }}>
                      <CheckCircle size={12} className="flex-shrink-0 mt-0.5" style={{ color: '#3A7A4A' }} />
                      <p className="text-xs" style={{ color: '#0D3320' }}>{entry}</p>
                    </div>
                  ))}
                  {!activityLog[selected.id]?.length && (
                    <p className="text-xs text-center py-2" style={{ color: '#9CB8A5' }}>Aucune activité enregistrée</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
