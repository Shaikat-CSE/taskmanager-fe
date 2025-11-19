'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const mockTeam = {
  id: '1',
  name: 'Product Development',
  description: 'Managing core product features and improvements',
}

export default function EditTeamPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: mockTeam.name,
    description: mockTeam.description,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    console.log('[v0] Updating team:', params.id, formData)
    setTimeout(() => {
      setIsLoading(false)
      router.push(`/dashboard/teams/${params.id}`)
    }, 1000)
  }

  const handleDelete = async () => {
    setIsLoading(true)
    
    console.log('[v0] Deleting team:', params.id)
    setTimeout(() => {
      setIsLoading(false)
      router.push('/dashboard/teams')
    }, 1000)
  }

  return (
    <div className="p-8">
      <Link href={`/dashboard/teams/${params.id}`}>
        <Button variant="ghost" className="gap-2 mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to Team
        </Button>
      </Link>

      <div className="max-w-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Edit Team</h1>
          <p className="text-muted-foreground">Update team information and settings</p>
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
                placeholder="Team name"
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
                placeholder="Team description"
                className="w-full p-3 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                rows={4}
              />
            </div>

            <div className="flex gap-3 pt-4 border-t border-border/20">
              <Link href={`/dashboard/teams/${params.id}`} className="flex-1">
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
                {isLoading ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          </form>
        </Card>

        <Card className="bg-card border border-red-200/50 mt-6">
          <div className="p-8 space-y-4">
            <div>
              <h3 className="font-semibold text-red-700 mb-1">Danger Zone</h3>
              <p className="text-sm text-muted-foreground">Permanently delete this team and all associated data</p>
            </div>
            
            {!showDeleteConfirm ? (
              <Button
                type="button"
                variant="outline"
                className="border-red-200 text-red-700 hover:bg-red-50"
                onClick={() => setShowDeleteConfirm(true)}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Team
              </Button>
            ) : (
              <div className="space-y-3 p-4 bg-red-50/50 rounded-lg border border-red-200">
                <p className="text-sm font-medium text-red-700">Are you sure? This cannot be undone.</p>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="button"
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    disabled={isLoading}
                    onClick={handleDelete}
                  >
                    {isLoading ? 'Deleting...' : 'Delete Permanently'}
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
