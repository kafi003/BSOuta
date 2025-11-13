'use client'

import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

type UserRole = 'student' | 'alumni'

export default function Login() {
  const router = useRouter()
  const [activeRole, setActiveRole] = useState<UserRole>('student')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const roleConfig = {
    student: {
      label: '👨‍🎓 Student',
      provider: 'student-login',
      placeholder: 'your-email@uta.edu',
      description: 'Current UTA students',
      bgGradient: 'from-[#006a4e] to-[#00d084]',
    },
    alumni: {
      label: '🎓 Alumni',
      provider: 'alumni-login',
      placeholder: 'alumni-email@example.com',
      description: 'BSO Alumni members',
      bgGradient: 'from-[#ffd400] to-[#ffaa00]',
    },
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await signIn(roleConfig[activeRole].provider, {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setError(result.error)
      } else if (result?.ok) {
        // Route based on role
        const roleRoutes = {
          'student-login': '/dashboard/student',
          'alumni-login': '/dashboard/alumni',
          'admin-login': '/dashboard/admin',
        }
        const redirectUrl = roleRoutes[roleConfig[activeRole].provider as keyof typeof roleRoutes] || '/dashboard'
        router.push(redirectUrl)
      }
    } catch (err) {
      console.error('Login error:', err)
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      {/* Background Decoration */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-96 h-96 bg-[#006a4e]/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[#f42a41]/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bengali font-bold mb-2">বিএসও</h1>
          <p className="text-white/60">Bangladesh Student Organization</p>
        </div>

        {/* Role Tabs */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {(['student', 'alumni'] as UserRole[]).map((role) => (
            <button
              key={role}
              onClick={() => {
                setActiveRole(role)
                setError('')
              }}
              className={`py-4 px-3 rounded-lg font-semibold transition-all duration-300 ${
                activeRole === role
                  ? `bg-gradient-to-br ${roleConfig[role].bgGradient} shadow-lg`
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              <div className="text-lg">{roleConfig[role].label.split(' ')[0]}</div>
              <div className="text-xs text-white/70">{roleConfig[role].label.split(' ').slice(1).join(' ')}</div>
            </button>
          ))}
        </div>

        {/* Form Container */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
          <div className="mb-6">
            <h2 className="text-2xl font-bold mb-2">{roleConfig[activeRole].label}</h2>
            <p className="text-white/60 text-sm">{roleConfig[activeRole].description}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={roleConfig[activeRole].placeholder}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-white/50 transition-colors"
                required
              />
            </div>

            {error && (
              <div className="p-4 rounded-lg bg-red-500/20 border border-red-500/50 text-red-100 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                activeRole === 'student'
                  ? 'bg-gradient-to-r from-[#006a4e] to-[#00d084]'
                  : activeRole === 'alumni'
                  ? 'bg-gradient-to-r from-[#ffd400] to-[#ffaa00]'
                  : 'bg-gradient-to-r from-[#f42a41] to-[#ff6b6b]'
              } hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed`}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-white/10">
            <p className="text-center text-white/60 text-sm">
              Don&apos;t have an account?{' '}
              <Link href="/register" className="text-[#00d084] hover:text-[#00ff99] font-semibold">
                Register here
              </Link>
            </p>
          </div>
        </div>

        {/* Demo Credentials Notice */}
        <div className="mt-8 p-4 rounded-lg bg-white/5 border border-white/10 text-xs text-white/50">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <p>Student: student@uta.edu / password123</p>
          <p>Alumni: alumni@example.com / password123</p>
          <p>Admin: admin@bso.uta.edu / password123</p>
        </div>
      </div>
    </div>
  )
}
