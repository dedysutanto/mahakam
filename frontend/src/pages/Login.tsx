import { useState, useMemo } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { useAuth } from '../lib/AuthContext'
import { APP_VERSION, GITHUB_URL } from '../config'

const backgrounds = [
  '/login-bg/1005.jpg',
  '/login-bg/1067.jpg',
  '/login-bg/1080.jpg',
  '/login-bg/119.jpg',
  '/login-bg/164.jpg',
  '/login-bg/342.jpg',
]

export default function Login() {
  const { login, isLoading, error } = useAuth()
  const [formData, setFormData] = useState({
    email: localStorage.getItem('rememberedEmail') || '',
    password: '',
  })
  const [remember, setRemember] = useState(() => !!localStorage.getItem('rememberedEmail'))
  const [showPassword, setShowPassword] = useState(false)

  const bg = useMemo(() => backgrounds[Math.floor(Math.random() * backgrounds.length)], [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await login(formData.email, formData.password, remember)
    } catch {
      // error is handled by context
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <img src="/favicon.svg" alt="Mahakam" className="w-16 h-16 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-white">Mahakam</h1>
          <p className="text-white/70 mt-1">Sistem Keuangan</p>
        </div>

        {/* Card */}
        <div className="card rounded-2xl shadow-xl p-8">
          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Email</label>
              <input
                type="email"
                required
                className="input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="email@perusahaan.co.id"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="input pr-10"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  placeholder="Minimal 6 karakter"
                  minLength={6}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
              />
              <label htmlFor="remember" className="text-sm text-muted-foreground cursor-pointer">
                Ingat saya
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary w-full py-2.5"
            >
              {isLoading ? 'Memproses...' : 'Masuk'}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-white/50 mt-6">
          v{APP_VERSION} ·{' '}
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-white/80">
            GitHub
          </a>
        </p>
      </div>
    </div>
  )
}
