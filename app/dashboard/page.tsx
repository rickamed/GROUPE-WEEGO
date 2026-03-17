'use client'
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Info, ArrowRight, Target, Briefcase, Truck } from 'lucide-react'
import Link from 'next/link'
import { useApp } from '@/context/AppContext'
import { kpiData, budgetSecteur, tachesJour, fournisseursPerf, formatMillions } from '@/data/mock'

const projetsAvancementData: Record<string, any[]> = {
  Groupe: [
    { mois: 'Oct', Sénégal: 62, Guinée: 45 }, { mois: 'Nov', Sénégal: 68, Guinée: 51 },
    { mois: 'Déc', Sénégal: 72, Guinée: 58 }, { mois: 'Jan', Sénégal: 78, Guinée: 63 },
    { mois: 'Fév', Sénégal: 81, Guinée: 70 }, { mois: 'Mar', Sénégal: 85, Guinée: 74 },
  ],
  Sénégal: [
    { mois: 'Oct', Sénégal: 58 }, { mois: 'Nov', Sénégal: 65 },
    { mois: 'Déc', Sénégal: 70 }, { mois: 'Jan', Sénégal: 75 },
    { mois: 'Fév', Sénégal: 80 }, { mois: 'Mar', Sénégal: 85 },
  ],
  Guinée: [
    { mois: 'Oct', Guinée: 42 }, { mois: 'Nov', Guinée: 49 },
    { mois: 'Déc', Guinée: 55 }, { mois: 'Jan', Guinée: 61 },
    { mois: 'Fév', Guinée: 68 }, { mois: 'Mar', Guinée: 74 },
  ],
}

const kpiByFiliale: Record<string, typeof kpiData> = {
  Groupe: kpiData,
  Sénégal: { projetsActifs: 10, projetsVariation: 2, budgetEngage: 1_820_000_000, budgetVariation: 5.1, pipelineValeur: 970_000_000, pipelineCount: 7, vehiculesOk: 18, vehiculesTotal: 20 },
  Guinée:  { projetsActifs: 14, projetsVariation: 1, budgetEngage: 3_000_000_000, budgetVariation: 11.3, pipelineValeur: 1_380_000_000, pipelineCount: 11, vehiculesOk: 29, vehiculesTotal: 32 },
}

const alertesData = [
  { id: 'a1', type: 'danger', module: 'Flotte', message: 'Toyota HJ105 — Vidange dépassée (+2400 km)', time: 'Il y a 1h' },
  { id: 'a2', type: 'warning', module: 'Stock', message: 'Ciment CEM II — Stock sous seuil minimum (12 sacs)', time: 'Il y a 3h' },
  { id: 'a3', type: 'danger', module: 'Projet', message: 'Route Coyah — Délai dépassé de 8 jours', time: 'Hier' },
  { id: 'a4', type: 'warning', module: 'Achat', message: 'BC-2025-089 — Validation direction en attente', time: 'Hier' },
]

const alertTypeStyle: Record<string, any> = {
  danger:  { bg: '#FEF2F2', border: '#FECACA', icon: '#E53935', comp: AlertTriangle },
  warning: { bg: '#FFFBEB', border: '#FDE68A', icon: '#F59E0B', comp: AlertTriangle },
  info:    { bg: '#EAF4ED', border: '#C8DDD0', icon: '#3A7A4A', comp: Info },
  success: { bg: '#E8FDF3', border: '#BBF7D0', icon: '#059669', comp: CheckCircle },
}

const KpiCard = ({ label, value, sub, trend, icon: Icon, color }: any) => (
  <div className="bg-white rounded-xl p-5 border animate-slide-up"
    style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
    <div className="flex items-start justify-between mb-3">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
        <Icon size={20} style={{ color }} />
      </div>
      {trend !== undefined && (
        <span className="flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full"
          style={{ background: trend >= 0 ? '#EAF4ED' : '#FEF2F2', color: trend >= 0 ? '#3A7A4A' : '#E53935' }}>
          {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {Math.abs(trend)}%
        </span>
      )}
    </div>
    <div className="text-2xl font-bold mb-1" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>{value}</div>
    <div className="text-sm font-semibold mb-0.5" style={{ color: '#0A0A0A' }}>{label}</div>
    <div className="text-xs" style={{ color: '#9CB8A5' }}>{sub}</div>
  </div>
)

export default function DashboardPage() {
  const { filiale } = useApp()
  const kpi = kpiByFiliale[filiale] || kpiData
  const chartData = projetsAvancementData[filiale] || projetsAvancementData.Groupe
  const showSenegal = filiale === 'Groupe' || filiale === 'Sénégal'
  const showGuinee  = filiale === 'Groupe' || filiale === 'Guinée'

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>
            Tableau de bord
          </h1>
          <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>
            Vue consolidée — {filiale === 'Groupe' ? 'Groupe WEEGO' : `Filiale ${filiale}`} · Mise à jour en temps réel
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-xs px-3 py-2 rounded-lg"
          style={{ background: '#EAF4ED', color: '#3A7A4A', border: '1px solid #C8DDD0' }}>
          <div className="w-2 h-2 rounded-full" style={{ background: '#3A7A4A', animation: 'pulse-dot 2s ease-in-out infinite' }} />
          Système opérationnel
        </div>
      </div>

      {/* KPIs — reactive to filiale */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard label="Projets actifs" value={kpi.projetsActifs}
          sub={`${filiale === 'Groupe' ? '3' : '1'} nouvelles ce mois`} trend={kpi.projetsVariation}
          icon={Briefcase} color="#0D3320" />
        <KpiCard label="Budget engagé" value={formatMillions(kpi.budgetEngage) + ' GNF'}
          sub="Tous secteurs confondus" trend={kpi.budgetVariation}
          icon={Target} color="#3A7A4A" />
        <KpiCard label="Pipeline commercial" value={formatMillions(kpi.pipelineValeur) + ' GNF'}
          sub={`${kpi.pipelineCount} opportunités actives`}
          icon={TrendingUp} color="#5FAF72" />
        <KpiCard label="Flotte WOMA" value={`${kpi.vehiculesOk} / ${kpi.vehiculesTotal}`}
          sub={`${kpi.vehiculesTotal - kpi.vehiculesOk} en maintenance`}
          icon={Truck} color="#1A4731" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 bg-white rounded-xl p-5 border" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-bold text-sm mb-1" style={{ color: '#0D3320' }}>Avancement projets par filiale</h3>
          <p className="text-xs mb-4" style={{ color: '#9CB8A5' }}>6 derniers mois — % moyen</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gSen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D3320" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#0D3320" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gGui" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3A7A4A" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#3A7A4A" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#9CB8A5' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9CB8A5' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0D3320', border: 'none', borderRadius: 8, color: 'white', fontSize: 12 }}
                formatter={(val: any, name: any) => [`${val}%`, name]} />
              {showSenegal && <Area type="monotone" dataKey="Sénégal" stroke="#0D3320" strokeWidth={2} fill="url(#gSen)" />}
              {showGuinee  && <Area type="monotone" dataKey="Guinée"  stroke="#3A7A4A" strokeWidth={2} fill="url(#gGui)" />}
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex gap-4 mt-1">
            {showSenegal && <div className="flex items-center gap-1.5 text-xs" style={{ color: '#556B60' }}><div className="w-3 h-0.5 rounded" style={{ background: '#0D3320' }} />Sénégal</div>}
            {showGuinee  && <div className="flex items-center gap-1.5 text-xs" style={{ color: '#556B60' }}><div className="w-3 h-0.5 rounded" style={{ background: '#3A7A4A' }} />Guinée</div>}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl p-5 border" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-bold text-sm mb-1" style={{ color: '#0D3320' }}>Répartition budget</h3>
          <p className="text-xs mb-3" style={{ color: '#9CB8A5' }}>Par secteur d'activité</p>
          <div className="flex items-center gap-2">
            <ResponsiveContainer width={120} height={120}>
              <PieChart>
                <Pie data={budgetSecteur} cx="50%" cy="50%" innerRadius={35} outerRadius={55} paddingAngle={3} dataKey="value">
                  {budgetSecteur.map((e, i) => <Cell key={i} fill={e.fill} />)}
                </Pie>
                <Tooltip formatter={(v: any) => [`${v}%`]} contentStyle={{ background: '#0D3320', border: 'none', borderRadius: 8, color: 'white', fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-1.5">
              {budgetSecteur.map(item => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.fill }} />
                  <div className="text-xs flex-1 truncate" style={{ color: '#556B60' }}>{item.name.split(' ')[0]}</div>
                  <div className="text-xs font-bold" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>{item.value}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Tâches */}
        <div className="bg-white rounded-xl p-5 border" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm" style={{ color: '#0D3320' }}>Tâches critiques du jour</h3>
            <span className="text-xs px-2 py-0.5 rounded-full font-bold"
              style={{ background: '#FEF2F2', color: '#E53935' }}>{tachesJour.length}</span>
          </div>
          <div className="space-y-3">
            {tachesJour.map(t => (
              <div key={t.id} className="flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors"
                style={{ background: '#F5F9F6' }}
                onMouseEnter={e => (e.currentTarget.style.background = '#EAF4ED')}
                onMouseLeave={e => (e.currentTarget.style.background = '#F5F9F6')}>
                <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: t.urgence === 'haute' ? '#E53935' : '#F59E0B' }} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold truncate" style={{ color: '#0D3320' }}>{t.titre}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>{t.module} · {t.echeance}</p>
                </div>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                  style={{ background: '#0D3320', color: '#5FAF72', fontSize: 9 }}>{t.assignee}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Fournisseurs */}
        <div className="bg-white rounded-xl p-5 border" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <h3 className="font-bold text-sm mb-4" style={{ color: '#0D3320' }}>Performance fournisseurs</h3>
          <div className="space-y-3">
            {fournisseursPerf.map(f => (
              <div key={f.name}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium" style={{ color: '#0D3320' }}>{f.name}</span>
                  <span className="text-xs font-bold" style={{
                    color: f.performance >= 85 ? '#3A7A4A' : f.performance >= 75 ? '#F59E0B' : '#E53935',
                    fontFamily: 'Montserrat, sans-serif' }}>
                    {f.performance}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full" style={{ background: '#EAF4ED' }}>
                  <div className="h-1.5 rounded-full"
                    style={{ width: `${f.performance}%`, background: f.performance >= 85 ? '#3A7A4A' : f.performance >= 75 ? '#F59E0B' : '#E53935' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alertes */}
        <div className="bg-white rounded-xl p-5 border" style={{ borderColor: '#C8DDD0', boxShadow: '0 2px 8px rgba(13,51,32,0.06)' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-sm" style={{ color: '#0D3320' }}>Alertes actives</h3>
            <Link href="/dashboard/notifications" className="text-xs font-semibold hover:underline flex items-center gap-1"
              style={{ color: '#3A7A4A', textDecoration: 'none' }}>
              Voir tout <ArrowRight size={10} />
            </Link>
          </div>
          <div className="space-y-2">
            {alertesData.map(a => {
              const s = alertTypeStyle[a.type]
              const Icon = s.comp
              return (
                <div key={a.id} className="flex items-start gap-2.5 p-2.5 rounded-lg border"
                  style={{ background: s.bg, borderColor: s.border }}>
                  <Icon size={14} className="flex-shrink-0 mt-0.5" style={{ color: s.icon }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold leading-snug" style={{ color: '#0D3320' }}>{a.message}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#9CB8A5' }}>{a.module} · {a.time}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
