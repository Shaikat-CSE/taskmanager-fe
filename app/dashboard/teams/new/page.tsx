'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function NewTeamPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    console.log('[v0] Creating team:', formData)
    setTimeout(() => {
      setIsLoading(false)
      router.push('/dashboard/teams')
    }, 1000)
  }

  return (
    <div className="p-8">
      <Link href="/dashboard/teams">
        <Button variant="ghost" className="gap-2 mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to Teams
        </Button>
      </Link>

      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Team</h1>
          <p className="text-muted-foreground">Set up a new team for collaboration and task management</p>
        </div>

        <Card className="bg-card border border-border/50">
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Team Name</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g., Product Development"
                className="bg-input border-border/50"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Team Description</Label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the team's purpose and goals"
                className="w-full p-3 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                rows={4}
              />
            </div>

            <div className="flex gap-3 pt-4 border-t border-border/20">
              <Link href="/dashboard/teams" className="flex-1">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                >
                  Cancel
                </Button>
              </Link>
              <Button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-primary hover:bg-primary/90"
              >
                {isLoading ? 'Creating...' : 'Create Team'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
