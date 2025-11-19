'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { CheckCircle2, Users, BarChart3, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isLogin, setIsLogin] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8000'

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setError('Email and password are required')
      return
    }

    setError(null)
    setLoading(true)

    try {
      const url = `${apiBaseUrl}${isLogin ? '/api/token/' : '/api/auth/register/'}`
      const payload = isLogin
        ? { email, password }
        : {
            email,
            password,
            name: email.split('@')[0] ?? 'New User'
          }

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data?.detail || data?.message || 'Unable to authenticate')
      }

      const accessToken = data?.access || data?.token || ''
      const refreshToken = data?.refresh || data?.refresh_token || ''

      if (typeof window !== 'undefined') {
        if (accessToken) {
          localStorage.setItem('accessToken', accessToken)
        }
        if (refreshToken) {
          localStorage.setItem('refreshToken', refreshToken)
        }
        if (data?.user) {
          localStorage.setItem('user', JSON.stringify(data.user))
        }
      }

      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex items-center justify-center px-4">
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <div className="hidden lg:block space-y-8">
          <div className="space-y-3">
            <h1 className="text-4xl font-bold text-pretty">
              Manage Teams & Tasks Effortlessly
            </h1>
            <p className="text-lg text-muted-foreground">
              Collaborate with your team, assign tasks, and track progress in real-time.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                icon: Users,
                title: 'Team Collaboration',
                desc: 'Organize members into teams with role-based permissions'
              },
              {
                icon: CheckCircle2,
                title: 'Task Management',
                desc: 'Create, assign, and track tasks with clear status updates'
              },
              {
                icon: BarChart3,
                title: 'Progress Tracking',
                desc: 'Monitor team productivity and task completion rates'
              }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <feature.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Card className="border border-border/50 bg-card/80 backdrop-blur-sm">
            <div className="p-8 space-y-6">
              <div className="space-y-2 text-center">
                <h2 className="text-2xl font-bold">
                  {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isLogin
                    ? 'Sign in to your account'
                    : 'Get started with TaskHub today'}
                </p>
              </div>

              <form onSubmit={handleAuth} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                {error && (
                  <p className="text-sm text-destructive" role="alert">
                    {error}
                  </p>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90"
                >
                  {loading ? 'Please wait...' : isLogin ? 'Sign In' : 'Create Account'}
                  {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </form>

              <div className="pt-4 border-t border-border/30">
                <button
                  onClick={() => {
                    setIsLogin(!isLogin)
                    setEmail('')
                    setPassword('')
                  }}
                  className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {isLogin
                    ? "Don't have an account? Sign up"
                    : 'Already have an account? Sign in'}
                </button>
              </div>

              <div className="text-xs text-center text-muted-foreground">
                By continuing, you agree to our Terms of Service
              </div>
            </div>
          </Card>

          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground mb-3">Demo Credentials</p>
            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Enter Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
