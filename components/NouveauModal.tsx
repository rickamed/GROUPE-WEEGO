'use client'
import { useState } from 'react'
import { X, FolderKanban, TrendingUp, ShoppingCart, Truck, ChevronRight } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { useRouter } from 'next/navigation'

const serviceOptions = ['Tech', 'BTP', 'Mobilité', 'Supply', 'Institutionnel']
const etapeOptions = ['Prospect', 'Qualification', 'Proposition', 'Négociation']
const filialeOptions = ['Groupe', 'Sénégal', 'Guinée']

export default function NouveauModal() {
  const { setShowNouveauModal, addOpportunite, addNotif } = useApp()
  const router = useRouter()
  const [step, setStep] = useState<'menu' | 'opportunite' | 'success'>('menu')
  const [form, setForm] = useState({
    titre: '', entreprise: '', initiales: '',
    valeur: '', probabilite: '50', etape: 'Prospect',
    service: 'Tech', filiale: 'Groupe', description: '',
    contactNom: '', contactPoste: '', contactEmail: '', contactTel: '',
    dateCloture: '',
  })

  const menuItems = [
    { icon: TrendingUp, label: 'Nouvelle opportunité CRM', color: '#3A7A4A', action: () => setStep('opportunite') },
    { icon: FolderKanban, label: 'Nouveau projet', color: '#2563EB', action: () => { setShowNouveauModal(false); router.push('/dashboard/projets') }},
    { icon: ShoppingCart, label: 'Nouvelle demande d\'achat', color: '#C2410C', action: () => { setShowNouveauModal(false); router.push('/dashboard/supply') }},
    { icon: Truck, label: 'Ajouter un véhicule', color: '#7C3AED', action: () => { setShowNouveauModal(false); router.push('/dashboard/flotte') }},
  ]

  const handleSubmitOpp = () => {
    if (!form.titre || !form.entreprise) return
    addOpportunite({
      titre: form.titre,
      entreprise: form.entreprise,
      initiales: form.initiales || form.entreprise.slice(0, 2).toUpperCase(),
      valeur: parseFloat(form.valeur) * 1_000_000 || 0,
      probabilite: parseInt(form.probabilite),
      etape: form.etape,
      proprietaire: 'AW',
      proprietaireNom: 'Abdou Wahab Ben Geloune',
      dateCloture: form.dateCloture || '2025-06-30',
      dernierContact: 0,
      service: form.service,
      filiale: form.filiale,
      description: form.description,
      contacts: form.contactNom ? [{
        nom: form.contactNom, poste: form.contactPoste,
        email: form.contactEmail, tel: form.contactTel,
      }] : [],
    })
    setStep('success')
    setTimeout(() => { setShowNouveauModal(false); router.push('/dashboard/crm') }, 1500)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(13,51,32,0.5)', backdropFilter: 'blur(4px)' }}
      onClick={e => e.target === e.currentTarget && setShowNouveauModal(false)}>
      <div className="bg-white rounded-2xl w-full overflow-hidden animate-slide-up"
        style={{ maxWidth: step === 'menu' ? 420 : 560, boxShadow: '0 24px 64px rgba(13,51,32,0.25)', maxHeight: '90vh' }}>

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: '#C8DDD0' }}>
          <h2 className="font-bold text-base" style={{ color: '#0D3320' }}>
            {step === 'menu' ? 'Que souhaitez-vous créer ?' :
             step === 'opportunite' ? 'Nouvelle opportunité' : ''}
          </h2>
          <button onClick={() => setShowNouveauModal(false)}
            style={{ color: '#9CB8A5' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#0D3320')}
            onMouseLeave={e => (e.currentTarget.style.color = '#9CB8A5')}>
            <X size={18} />
          </button>
        </div>

        {/* MENU */}
        {step === 'menu' && (
          <div className="p-4 space-y-2">
            {menuItems.map(item => (
              <button key={item.label} onClick={item.action}
                className="w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all group"
                style={{ borderColor: '#EAF4ED', background: '#FAFAFA' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#3A7A4A'; e.currentTarget.style.background = '#F0FAF4' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#EAF4ED'; e.currentTarget.style.background = '#FAFAFA' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${item.color}15` }}>
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <span className="flex-1 text-sm font-semibold" style={{ color: '#0D3320' }}>{item.label}</span>
                <ChevronRight size={15} style={{ color: '#9CB8A5' }} />
              </button>
            ))}
          </div>
        )}

        {/* FORM OPPORTUNITE */}
        {step === 'opportunite' && (
          <div className="overflow-y-auto p-6 space-y-4" style={{ maxHeight: 'calc(90vh - 130px)' }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>
                  Titre de l'opportunité *
                </label>
                <input value={form.titre} onChange={e => setForm({ ...form, titre: e.target.value })}
                  placeholder="ex: Plateforme de gestion RH"
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Entreprise *</label>
                <input value={form.entreprise} onChange={e => setForm({ ...form, entreprise: e.target.value })}
                  placeholder="Nom du client"
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Valeur (millions GNF)</label>
                <input value={form.valeur} onChange={e => setForm({ ...form, valeur: e.target.value })}
                  placeholder="ex: 450" type="number" min="0"
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Étape</label>
                <select value={form.etape} onChange={e => setForm({ ...form, etape: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif', color: '#0A0A0A' }}>
                  {etapeOptions.map(e => <option key={e}>{e}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Probabilité</label>
                <div className="flex items-center gap-3">
                  <input type="range" min="0" max="100" value={form.probabilite}
                    onChange={e => setForm({ ...form, probabilite: e.target.value })}
                    className="flex-1" style={{ accentColor: '#3A7A4A' }} />
                  <span className="text-sm font-bold w-10" style={{ color: '#3A7A4A' }}>{form.probabilite}%</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Service</label>
                <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif', color: '#0A0A0A' }}>
                  {serviceOptions.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Filiale</label>
                <select value={form.filiale} onChange={e => setForm({ ...form, filiale: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif', color: '#0A0A0A' }}>
                  {filialeOptions.map(f => <option key={f}>{f}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Date de clôture</label>
                <input type="date" value={form.dateCloture} onChange={e => setForm({ ...form, dateCloture: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif', color: '#0A0A0A' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0' }} />
              </div>

              <div className="col-span-2">
                <label className="block text-xs font-bold mb-1 uppercase tracking-wide" style={{ color: '#0D3320' }}>Description</label>
                <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
                  rows={2} placeholder="Décrivez brièvement l'opportunité..."
                  className="w-full px-3 py-2.5 rounded-lg border text-sm outline-none resize-none"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 2px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
              </div>

              {/* Contact */}
              <div className="col-span-2 pt-2 border-t" style={{ borderColor: '#EAF4ED' }}>
                <p className="text-xs font-bold uppercase tracking-wide mb-3" style={{ color: '#0D3320' }}>Contact principal (optionnel)</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'contactNom', label: 'Nom', placeholder: 'Prénom Nom' },
                    { key: 'contactPoste', label: 'Poste', placeholder: 'Directeur Général' },
                    { key: 'contactEmail', label: 'Email', placeholder: 'email@entreprise.com' },
                    { key: 'contactTel', label: 'Téléphone', placeholder: '+224 6xx xx xx xx' },
                  ].map(field => (
                    <div key={field.key}>
                      <label className="block text-xs font-medium mb-1" style={{ color: '#556B60' }}>{field.label}</label>
                      <input value={(form as any)[field.key]}
                        onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        className="w-full px-3 py-2 rounded-lg border text-xs outline-none"
                        style={{ borderColor: '#C8DDD0', background: '#F5F9F6', fontFamily: 'Montserrat, sans-serif' }}
                        onFocus={e => { e.target.style.borderColor = '#3A7A4A' }}
                        onBlur={e => { e.target.style.borderColor = '#C8DDD0' }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <button onClick={() => setStep('menu')}
                className="flex-1 py-2.5 rounded-lg text-sm font-semibold border"
                style={{ background: 'white', color: '#0D3320', borderColor: '#C8DDD0' }}>
                Retour
              </button>
              <button onClick={handleSubmitOpp}
                disabled={!form.titre || !form.entreprise}
                className="flex-1 py-2.5 rounded-lg text-sm font-bold transition-colors"
                style={{
                  background: !form.titre || !form.entreprise ? '#9CB8A5' : '#0D3320',
                  color: 'white',
                }}
                onMouseEnter={e => { if (form.titre && form.entreprise) e.currentTarget.style.background = '#3A7A4A' }}
                onMouseLeave={e => { if (form.titre && form.entreprise) e.currentTarget.style.background = '#0D3320' }}>
                Créer l'opportunité
              </button>
            </div>
          </div>
        )}

        {/* SUCCESS */}
        {step === 'success' && (
          <div className="p-10 text-center">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: '#EAF4ED' }}>
              <TrendingUp size={28} style={{ color: '#3A7A4A' }} />
            </div>
            <h3 className="font-bold text-lg mb-1" style={{ color: '#0D3320' }}>Opportunité créée</h3>
            <p className="text-sm" style={{ color: '#556B60' }}>Redirection vers le Pipeline CRM...</p>
          </div>
        )}
      </div>
    </div>
  )
}
