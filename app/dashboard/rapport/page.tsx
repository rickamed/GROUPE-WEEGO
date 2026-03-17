'use client'
import { useState, useRef } from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Download, Calendar, User, Filter, TrendingUp, FileText, MessageSquare, CheckCircle, Phone, Mail } from 'lucide-react'
import { utilisateurs, auditLog } from '@/data/mock'
import { useApp } from '@/context/AppContext'

const font = { fontFamily: 'Montserrat, sans-serif' }

// Mock monthly activity data per user
const generateUserActivity = (userId: string, mois: string) => {
  const seed = userId.charCodeAt(userId.length - 1) + mois.charCodeAt(0)
  const rand = (base: number) => Math.floor(base + (seed % base))
  return {
    opportunitesCreees:  rand(8),
    opportunitesMaj:     rand(15),
    notesAjoutees:       rand(20),
    appels:              rand(12),
    emails:              rand(18),
    reunions:            rand(6),
    projetsMAJ:          rand(10),
    documentsUpload:     rand(7),
    commandesCreees:     rand(5),
    connexions:          rand(22),
  }
}

const moisOptions = [
  'Janvier 2025','Février 2025','Mars 2025','Avril 2025',
  'Mai 2025','Juin 2025','Juillet 2025','Août 2025',
  'Septembre 2025','Octobre 2025','Novembre 2025','Décembre 2025',
  'Janvier 2026','Février 2026','Mars 2026',
]

const activityTypes = [
  { key: 'opportunitesCreees', label: 'Opportunités créées', icon: TrendingUp,    color: '#3A7A4A' },
  { key: 'opportunitesMaj',    label: 'Opport. mises à jour',icon: TrendingUp,    color: '#5FAF72' },
  { key: 'notesAjoutees',      label: 'Notes / Commentaires', icon: MessageSquare, color: '#0D3320' },
  { key: 'appels',             label: 'Appels enregistrés',   icon: Phone,         color: '#2563EB' },
  { key: 'emails',             label: 'Emails tracés',        icon: Mail,          color: '#7C3AED' },
  { key: 'reunions',           label: 'Réunions',             icon: Calendar,      color: '#D97706' },
  { key: 'projetsMAJ',         label: 'Projets mis à jour',   icon: FileText,      color: '#1A4731' },
  { key: 'documentsUpload',    label: 'Documents uploadés',   icon: FileText,      color: '#C2410C' },
  { key: 'commandesCreees',    label: 'Commandes créées',     icon: CheckCircle,   color: '#059669' },
  { key: 'connexions',         label: 'Connexions plateforme',icon: User,          color: '#94A3B8' },
]

export default function RapportPage() {
  const { filiale } = useApp()
  const [selectedMois, setSelectedMois]     = useState('Mars 2026')
  const [selectedUser, setSelectedUser]     = useState('all')
  const [compareMode, setCompareMode]       = useState(false)
  const [compareMois, setCompareMois]       = useState('Février 2026')
  const reportRef = useRef<HTMLDivElement>(null)

  const filteredUsers = utilisateurs.filter(u =>
    filiale === 'Groupe' || u.filialesAcces.includes(filiale)
  )

  const usersToShow = selectedUser === 'all'
    ? filteredUsers
    : filteredUsers.filter(u => u.id === selectedUser)

  // Build per-user data
  const userData = usersToShow.map(u => {
    const activity = generateUserActivity(u.id, selectedMois)
    const compareActivity = compareMode ? generateUserActivity(u.id, compareMois) : null
    const total = Object.values(activity).reduce((a, b) => a + b, 0)
    return { ...u, activity, compareActivity, total }
  }).sort((a, b) => b.total - a.total)

  // Aggregate for global chart
  const globalBar = activityTypes.map(t => ({
    name: t.label.split(' ')[0],
    fullName: t.label,
    valeur: userData.reduce((s, u) => s + (u.activity as any)[t.key], 0),
    color: t.color,
  }))

  // Trend data (last 6 months)
  const trendMois = ['Oct','Nov','Déc','Jan','Fév','Mar']
  const trendData = trendMois.map((m, i) => ({
    mois: m,
    total: userData.reduce((s, u) => {
      const act = generateUserActivity(u.id, m + ' 2025')
      return s + Object.values(act).reduce((a, b) => a + b, 0)
    }, 0),
  }))

  const handleExport = () => {
    const content = generateReportText(userData, selectedMois, filiale)
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rapport-activites-${selectedMois.replace(' ', '-').toLowerCase()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-4 lg:p-6 space-y-6" style={font}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0D3320' }}>Rapport d'Activités</h1>
          <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>
            Suivi mensuel par utilisateur · {filiale}
          </p>
        </div>
        <button onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold w-fit"
          style={{ background: '#0D3320', color: 'white', letterSpacing: '0.05em' }}
          onMouseEnter={e => (e.currentTarget.style.background = '#3A7A4A')}
          onMouseLeave={e => (e.currentTarget.style.background = '#0D3320')}>
          <Download size={14} />
          EXPORTER RAPPORT
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border p-4 flex flex-wrap gap-4 items-end"
        style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div>
          <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: '#0D3320' }}>Mois</label>
          <select value={selectedMois} onChange={e => setSelectedMois(e.target.value)}
            className="px-3 py-2 rounded-lg border text-sm outline-none"
            style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0A0A0A', minWidth: 160 }}
            onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
            onBlur={e => (e.target.style.borderColor = '#C8DDD0')}>
            {moisOptions.map(m => <option key={m}>{m}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: '#0D3320' }}>Utilisateur</label>
          <select value={selectedUser} onChange={e => setSelectedUser(e.target.value)}
            className="px-3 py-2 rounded-lg border text-sm outline-none"
            style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0A0A0A', minWidth: 220 }}
            onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
            onBlur={e => (e.target.style.borderColor = '#C8DDD0')}>
            <option value="all">Tous les utilisateurs</option>
            {filteredUsers.map(u => <option key={u.id} value={u.id}>{u.nom}</option>)}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold" style={{ color: '#0D3320' }}>
            <input type="checkbox" checked={compareMode} onChange={e => setCompareMode(e.target.checked)}
              style={{ accentColor: '#3A7A4A', width: 14, height: 14 }} />
            Comparer avec
          </label>
          {compareMode && (
            <select value={compareMois} onChange={e => setCompareMois(e.target.value)}
              className="px-3 py-2 rounded-lg border text-sm outline-none"
              style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0A0A0A', minWidth: 160 }}
              onFocus={e => (e.target.style.borderColor = '#3A7A4A')}
              onBlur={e => (e.target.style.borderColor = '#C8DDD0')}>
              {moisOptions.map(m => <option key={m}>{m}</option>)}
            </select>
          )}
        </div>
      </div>

      {/* Global KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Actions totales',      val: userData.reduce((s, u) => s + u.total, 0),                                       color: '#0D3320', bg: '#EAF4ED' },
          { label: 'Opportunités créées',  val: userData.reduce((s, u) => s + u.activity.opportunitesCreees, 0),                  color: '#3A7A4A', bg: '#EAF4ED' },
          { label: 'Activités CRM',        val: userData.reduce((s, u) => s + u.activity.appels + u.activity.reunions + u.activity.emails, 0), color: '#2563EB', bg: '#EFF6FF' },
          { label: 'Utilisateurs actifs',  val: userData.filter(u => u.total > 5).length + '/' + userData.length,                color: '#D97706', bg: '#FFFBEB' },
        ].map(item => (
          <div key={item.label} className="bg-white rounded-xl border p-5"
            style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
            <div className="text-2xl font-bold mb-1" style={{ color: item.color }}>{item.val}</div>
            <div className="text-xs font-semibold" style={{ color: '#556B60' }}>{item.label}</div>
            <div className="text-xs mt-1" style={{ color: '#9CB8A5' }}>{selectedMois}</div>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bar chart — activités par type */}
        <div className="bg-white rounded-xl border p-5"
          style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: '#0D3320' }}>Activités par type</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={globalBar} margin={{ top: 0, right: 0, left: -20, bottom: 40 }}>
              <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#9CB8A5' }} axisLine={false} tickLine={false}
                angle={-35} textAnchor="end" interval={0} />
              <YAxis tick={{ fontSize: 10, fill: '#9CB8A5' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#0D3320', border: 'none', borderRadius: 8, color: 'white', fontSize: 11, fontFamily: 'Montserrat, sans-serif' }}
                formatter={(val: any, _: any, props: any) => [val, props.payload.fullName]} />
              <Bar dataKey="valeur" radius={[4, 4, 0, 0]}>
                {globalBar.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Trend line */}
        <div className="bg-white rounded-xl border p-5"
          style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: '#0D3320' }}>Tendance — 6 derniers mois</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={trendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#9CB8A5' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CB8A5' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0D3320', border: 'none', borderRadius: 8, color: 'white', fontSize: 11, fontFamily: 'Montserrat, sans-serif' }} />
              <Line type="monotone" dataKey="total" stroke="#3A7A4A" strokeWidth={2.5} dot={{ fill: '#3A7A4A', r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Per-user detail table */}
      <div ref={reportRef} className="bg-white rounded-xl border overflow-hidden"
        style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
        <div className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: '#EAF4ED', background: '#F5F9F6' }}>
          <h3 className="font-bold text-sm" style={{ color: '#0D3320' }}>
            Détail par utilisateur — {selectedMois}
            {compareMode && <span style={{ color: '#9CB8A5' }}> vs {compareMois}</span>}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '1px solid #EAF4ED', background: '#FAFCFB' }}>
                <th className="text-left px-5 py-3 text-xs font-bold uppercase tracking-wide sticky left-0 bg-white" style={{ color: '#556B60', minWidth: 200 }}>
                  Utilisateur
                </th>
                {activityTypes.map(t => (
                  <th key={t.key} className="text-center px-3 py-3 text-xs font-bold uppercase tracking-wide whitespace-nowrap"
                    style={{ color: '#556B60', minWidth: 90 }}>
                    <div className="flex flex-col items-center gap-1">
                      <t.icon size={12} style={{ color: t.color }} />
                      <span style={{ fontSize: 9 }}>{t.label.split(' ').slice(0, 2).join(' ')}</span>
                    </div>
                  </th>
                ))}
                <th className="text-center px-4 py-3 text-xs font-bold uppercase tracking-wide" style={{ color: '#0D3320', minWidth: 80 }}>
                  TOTAL
                </th>
              </tr>
            </thead>
            <tbody>
              {userData.map((u, idx) => (
                <tr key={u.id} className="border-b" style={{ borderColor: '#F0FAF4' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#F5F9F6')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'white')}>
                  <td className="px-5 py-4 sticky left-0 bg-white">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: idx === 0 ? '#0D3320' : '#EAF4ED', color: idx === 0 ? '#5FAF72' : '#3A7A4A' }}>
                        {u.initiales}
                      </div>
                      <div>
                        <p className="text-sm font-semibold" style={{ color: '#0D3320' }}>{u.nom}</p>
                        <p className="text-xs" style={{ color: '#9CB8A5' }}>{u.role}</p>
                      </div>
                    </div>
                  </td>
                  {activityTypes.map(t => {
                    const val = (u.activity as any)[t.key]
                    const compareVal = u.compareActivity ? (u.compareActivity as any)[t.key] : null
                    const diff = compareVal !== null ? val - compareVal : null
                    return (
                      <td key={t.key} className="px-3 py-4 text-center">
                        <div className="font-bold text-sm" style={{ color: val > 0 ? '#0D3320' : '#CBD5E1' }}>
                          {val}
                        </div>
                        {diff !== null && (
                          <div className="text-xs font-semibold" style={{ color: diff > 0 ? '#3A7A4A' : diff < 0 ? '#E53935' : '#9CB8A5' }}>
                            {diff > 0 ? `+${diff}` : diff < 0 ? `${diff}` : '='}
                          </div>
                        )}
                      </td>
                    )
                  })}
                  <td className="px-4 py-4 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-base font-bold" style={{ color: '#0D3320' }}>{u.total}</span>
                      {/* Mini progress bar */}
                      <div className="w-12 h-1 rounded-full mt-1" style={{ background: '#EAF4ED' }}>
                        <div className="h-1 rounded-full" style={{
                          width: `${Math.min(100, (u.total / (userData[0]?.total || 1)) * 100)}%`,
                          background: '#3A7A4A'
                        }} />
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
            {/* Totals row */}
            <tfoot>
              <tr style={{ background: '#EAF4ED', borderTop: '2px solid #C8DDD0' }}>
                <td className="px-5 py-3">
                  <span className="text-xs font-bold uppercase tracking-wide" style={{ color: '#0D3320' }}>TOTAL ÉQUIPE</span>
                </td>
                {activityTypes.map(t => (
                  <td key={t.key} className="px-3 py-3 text-center">
                    <span className="text-sm font-bold" style={{ color: '#0D3320' }}>
                      {userData.reduce((s, u) => s + (u.activity as any)[t.key], 0)}
                    </span>
                  </td>
                ))}
                <td className="px-4 py-3 text-center">
                  <span className="text-base font-bold" style={{ color: '#0D3320' }}>
                    {userData.reduce((s, u) => s + u.total, 0)}
                  </span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      {/* User spotlight cards */}
      {selectedUser !== 'all' && userData.length === 1 && (
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          {activityTypes.map(t => {
            const val = (userData[0].activity as any)[t.key]
            return (
              <div key={t.key} className="bg-white rounded-xl border p-4"
                style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 6px rgba(13,51,32,0.05)' }}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-2" style={{ background: `${t.color}15` }}>
                  <t.icon size={15} style={{ color: t.color }} />
                </div>
                <div className="text-xl font-bold" style={{ color: t.color }}>{val}</div>
                <div className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>{t.label}</div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

function generateReportText(users: any[], mois: string, filiale: string): string {
  const lines: string[] = [
    `RAPPORT D'ACTIVITÉS MENSUEL — WEEGO W-OPS`,
    `Période : ${mois}`,
    `Filiale : ${filiale}`,
    `Généré le : ${new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}`,
    ``,
    `${'='.repeat(60)}`,
    `RÉSUMÉ GLOBAL`,
    `${'='.repeat(60)}`,
    `Nombre d'utilisateurs : ${users.length}`,
    `Total actions : ${users.reduce((s, u) => s + u.total, 0)}`,
    ``,
    `${'='.repeat(60)}`,
    `DÉTAIL PAR UTILISATEUR`,
    `${'='.repeat(60)}`,
  ]

  users.forEach((u, i) => {
    lines.push(``)
    lines.push(`${i + 1}. ${u.nom} — ${u.role}`)
    lines.push(`   Email : ${u.email}`)
    lines.push(`   Filiale(s) : ${u.filialesAcces.join(', ')}`)
    lines.push(`   Score total : ${u.total} actions`)
    lines.push(`   Détail :`)
    activityTypes.forEach(t => {
      const val = (u.activity as any)[t.key]
      if (val > 0) lines.push(`     - ${t.label} : ${val}`)
    })
  })

  lines.push(``)
  lines.push(`${'='.repeat(60)}`)
  lines.push(`CLASSEMENT MENSUEL`)
  lines.push(`${'='.repeat(60)}`)
  const sorted = [...users].sort((a, b) => b.total - a.total)
  sorted.forEach((u, i) => {
    lines.push(`  ${i + 1}. ${u.nom} — ${u.total} actions`)
  })
  lines.push(``)
  lines.push(`--- Fin du rapport ---`)

  return lines.join('\n')
}

const activityTypes = [
  { key: 'opportunitesCreees', label: 'Opportunités créées', icon: TrendingUp,    color: '#3A7A4A' },
  { key: 'opportunitesMaj',    label: 'Opport. mises à jour',icon: TrendingUp,    color: '#5FAF72' },
  { key: 'notesAjoutees',      label: 'Notes / Commentaires', icon: MessageSquare, color: '#0D3320' },
  { key: 'appels',             label: 'Appels enregistrés',   icon: Phone,         color: '#2563EB' },
  { key: 'emails',             label: 'Emails tracés',        icon: Mail,          color: '#7C3AED' },
  { key: 'reunions',           label: 'Réunions',             icon: Calendar,      color: '#D97706' },
  { key: 'projetsMAJ',         label: 'Projets mis à jour',   icon: FileText,      color: '#1A4731' },
  { key: 'documentsUpload',    label: 'Documents uploadés',   icon: FileText,      color: '#C2410C' },
  { key: 'commandesCreees',    label: 'Commandes créées',     icon: CheckCircle,   color: '#059669' },
  { key: 'connexions',         label: 'Connexions plateforme',icon: User,          color: '#94A3B8' },
]
