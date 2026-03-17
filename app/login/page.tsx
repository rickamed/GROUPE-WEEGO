'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, Lock, Mail, ArrowRight } from 'lucide-react'
import { WeegoLogoWhite, WeegoLogoDark } from '@/components/WeegoLogo'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('abdouwahab@groupeweego.com')
  const [password, setPassword] = useState('WopsDemo2025')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    await new Promise(r => setTimeout(r, 700))
    if (email === 'abdouwahab@groupeweego.com' && password === 'WopsDemo2025') {
      router.push('/dashboard')
    } else {
      setError('Email ou mot de passe incorrect.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex" style={{ fontFamily: 'Montserrat, sans-serif' }}>
      {/* LEFT — Deep green */}
      <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden flex-col justify-between p-12"
        style={{ background: '#0D3320' }}>
        {/* Pattern diagonaux brand */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute" style={{ top: '-10%', right: '-5%', width: '60%', height: '55%', background: 'rgba(58,122,74,0.15)', transform: 'rotate(-15deg)', borderRadius: 4 }} />
          <div className="absolute" style={{ bottom: '-8%', left: '-4%', width: '55%', height: '50%', background: 'rgba(26,71,49,0.4)', transform: 'rotate(-15deg)', borderRadius: 4 }} />
          <div className="absolute" style={{ top: '20%', left: '5%', width: '45%', height: '60%', border: '1px solid rgba(95,175,114,0.12)', transform: 'rotate(-15deg)', borderRadius: 4 }} />
          <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: '#3A7A4A' }} />
        </div>

        {/* Logo SVG blanc */}
        <div className="relative z-10">
          <WeegoLogoWhite height={36} />
          <div className="mt-2 text-xs font-bold tracking-[0.2em] uppercase" style={{ color: '#5FAF72', fontFamily: 'Montserrat, sans-serif' }}>
            W-OPS PLATFORM
          </div>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-bold leading-tight mb-5 text-white" style={{ fontFamily: 'Montserrat, sans-serif' }}>
            Piloter.<br />
            <span style={{ color: '#5FAF72' }}>Décider.</span><br />
            Avancer.
          </h1>
          <p className="text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Montserrat, sans-serif' }}>
            Plateforme centralisée de gestion des opérations, projets, supply chain et développement commercial du Groupe WEEGO.
          </p>
          <div className="flex gap-8 mt-8 pt-8" style={{ borderTop: '1px solid rgba(95,175,114,0.2)' }}>
            {[['24', 'Projets actifs'], ['5', 'Filiales'], ['52', 'Véhicules']].map(([val, label]) => (
              <div key={label}>
                <div className="text-3xl font-bold" style={{ color: '#5FAF72', fontFamily: 'Montserrat, sans-serif' }}>{val}</div>
                <div className="text-xs mt-0.5 font-medium" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-xs" style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Montserrat, sans-serif' }}>
          © 2025 WEEGO Group · Conakry · Dakar · www.groupeweego.sn
        </div>
      </div>

      {/* RIGHT — White */}
      <div className="flex-1 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md animate-fade-in">
          {/* Mobile logo */}
          <div className="lg:hidden mb-8">
            <WeegoLogoDark height={32} />
          </div>

          <h2 className="text-2xl font-bold mb-1" style={{ color: '#0A0A0A', fontFamily: 'Montserrat, sans-serif' }}>Connexion</h2>
          <p className="text-sm mb-8" style={{ color: '#556B60', fontFamily: 'Montserrat, sans-serif' }}>Accédez à votre espace de pilotage</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>Adresse email</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }} />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-lg text-sm outline-none border"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0A0A0A', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 3px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5 uppercase tracking-wide" style={{ color: '#0D3320', fontFamily: 'Montserrat, sans-serif' }}>Mot de passe</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }} />
                <input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                  className="w-full pl-10 pr-12 py-3 rounded-lg text-sm outline-none border"
                  style={{ borderColor: '#C8DDD0', background: '#F5F9F6', color: '#0A0A0A', fontFamily: 'Montserrat, sans-serif' }}
                  onFocus={e => { e.target.style.borderColor = '#3A7A4A'; e.target.style.boxShadow = '0 0 0 3px rgba(58,122,74,0.1)' }}
                  onBlur={e => { e.target.style.borderColor = '#C8DDD0'; e.target.style.boxShadow = 'none' }} />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#9CB8A5' }}>
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer text-xs" style={{ color: '#556B60', fontFamily: 'Montserrat, sans-serif' }}>
                <input type="checkbox" defaultChecked style={{ accentColor: '#3A7A4A' }} />
                Se souvenir de moi
              </label>
              <button type="button" className="text-xs font-bold hover:underline" style={{ color: '#3A7A4A', fontFamily: 'Montserrat, sans-serif' }}>
                Mot de passe oublié ?
              </button>
            </div>
            {error && (
              <div className="text-xs px-4 py-3 rounded-lg" style={{ background: '#FEF2F2', color: '#DC2626', border: '1px solid #FECACA', fontFamily: 'Montserrat, sans-serif' }}>
                {error}
              </div>
            )}
            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-lg text-sm font-bold flex items-center justify-center gap-2 mt-2"
              style={{ background: loading ? '#9CB8A5' : '#0D3320', color: 'white', letterSpacing: '0.05em', fontFamily: 'Montserrat, sans-serif' }}
              onMouseEnter={e => { if (!loading) (e.currentTarget.style.background = '#3A7A4A') }}
              onMouseLeave={e => { if (!loading) (e.currentTarget.style.background = '#0D3320') }}>
              {loading
                ? <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                : <><span>SE CONNECTER</span><ArrowRight size={15} /></>}
            </button>
          </form>

          <div className="mt-6 p-4 rounded-xl text-xs" style={{ background: '#EAF4ED', border: '1px solid #C8DDD0', fontFamily: 'Montserrat, sans-serif' }}>
            <p className="font-bold mb-1" style={{ color: '#0D3320' }}>Accès démo :</p>
            <p style={{ color: '#3A7A4A' }}>abdouwahab@groupeweego.com</p>
            <p style={{ color: '#556B60' }}>WopsDemo2025</p>
          </div>
        </div>
      </div>
    </div>
  )
}
