'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Plus, Trash2, Edit2, Mail } from 'lucide-react'
import Link from 'next/link'

const mockTeam = {
  id: '1',
  name: 'Product Development',
}

const mockMembers = [
  { id: '1', name: 'Rafiq Islam', email: 'rafiq@example.com', role: 'Lead' },
  { id: '2', name: 'Ayesha Siddiqua', email: 'ayesha@example.com', role: 'Developer' },
  { id: '3', name: 'Arif Chowdhury', email: 'arif@example.com', role: 'Developer' }
]

export default function TeamMembersPage({ params }: { params: { id: string } }) {
  const [members, setMembers] = useState(mockMembers)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [newMemberEmail, setNewMemberEmail] = useState('')
  const [newMemberRole, setNewMemberRole] = useState('Developer')

  const handleAddMember = () => {
    if (newMemberEmail) {
      const newMember = {
        id: String(members.length + 1),
        name: newMemberEmail.split('@')[0],
        email: newMemberEmail,
        role: newMemberRole,
      }
      
      console.log('[v0] Adding member:', newMember)
      setMembers([...members, newMember])
      setNewMemberEmail('')
      setNewMemberRole('Developer')
      setIsAddDialogOpen(false)
    }
  }

  const handleRemoveMember = (memberId: string) => {
    console.log('[v0] Removing member:', memberId)
    setMembers(members.filter(m => m.id !== memberId))
  }

  const handleEditRole = (memberId: string, newRole: string) => {
    console.log('[v0] Updating member role:', memberId, newRole)
    setMembers(members.map(m => 
      m.id === memberId ? { ...m, role: newRole } : m
    ))
    setEditingId(null)
  }

  return (
    <div className="p-8">
      <Link href={`/dashboard/teams/${params.id}`}>
        <Button variant="ghost" className="gap-2 mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to Team
        </Button>
      </Link>

      <div className="max-w-3xl">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Team Members</h1>
            <p className="text-muted-foreground">{mockTeam.name} • {members.length} members</p>
          </div>
          <Button 
            onClick={() => setIsAddDialogOpen(true)}
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Member
          </Button>
        </div>

        {isAddDialogOpen && (
          <>
            <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setIsAddDialogOpen(false)} />
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md">
              <Card className="bg-card border-border/30">
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold">Add Team Member</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      placeholder="member@example.com"
                      className="bg-input border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role">Role</Label>
                    <select
                      id="role"
                      value={newMemberRole}
                      onChange={(e) => setNewMemberRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Developer">Developer</option>
                      <option value="Designer">Designer</option>
                      <option value="Manager">Manager</option>
                      <option value="Lead">Lead</option>
                    </select>
                  </div>

                  <div className="flex gap-2 pt-4 border-t border-border/20">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setIsAddDialogOpen(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      onClick={handleAddMember}
                      className="flex-1 bg-primary hover:bg-primary/90"
                    >
                      Add Member
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </>
        )}

        <div className="space-y-3">
          {members.map(member => (
            <Card key={member.id} className="bg-card border border-border/50 hover:border-primary/50 transition-colors">
              <div className="p-4 flex items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground">{member.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <Mail className="w-3 h-3" />
                    {member.email}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {editingId === member.id ? (
                    <select
                      value={member.role}
                      onChange={(e) => handleEditRole(member.id, e.target.value)}
                      className="px-3 py-1 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="Developer">Developer</option>
                      <option value="Designer">Designer</option>
                      <option value="Manager">Manager</option>
                      <option value="Lead">Lead</option>
                    </select>
                  ) : (
                    <Badge variant="outline">{member.role}</Badge>
                  )}
                  
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => setEditingId(editingId === member.id ? null : member.id)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleRemoveMember(member.id)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
