'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card } from '@/components/ui/card'
import { X, Calendar, Users } from 'lucide-react'

interface TaskDialogProps {
  isOpen: boolean
  onClose: () => void
  task?: any
  onSave?: (task: any) => void
  selectedTeamId?: string
}

const mockTeams = [
  { id: '1', name: 'Product Development' },
  { id: '2', name: 'Design Team' },
  { id: '3', name: 'Marketing' }
]

const mockTeamMembers: Record<string, Array<{ id: string; name: string }>> = {
  '1': [
    { id: '1', name: 'Rafiq Islam' },
    { id: '2', name: 'Nusrat Jahan' },
    { id: '3', name: 'Shafayet Karim' }
  ],
  '2': [
    { id: '4', name: 'Tanvir Rahman' },
    { id: '5', name: 'Tania Akter' }
  ],
  '3': [
    { id: '6', name: 'Tania Akter' },
    { id: '7', name: 'Imran Hossain' }
  ]
}

export function TaskDialog({ isOpen, onClose, task, onSave, selectedTeamId }: TaskDialogProps) {
  const [title, setTitle] = useState(task?.title || '')
  const [description, setDescription] = useState(task?.description || '')
  const [teamId, setTeamId] = useState(task?.teamId || selectedTeamId || '')
  const [assignees, setAssignees] = useState<string[]>(task?.assignees || [])
  const [dueDate, setDueDate] = useState(task?.dueDate || '')
  const [priority, setPriority] = useState(task?.priority || 'medium')

  const teamMembers = teamId ? mockTeamMembers[teamId] || [] : []

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave?.({
      title,
      description,
      teamId,
      assignees,
      dueDate,
      priority
    })
    onClose()
  }

  const toggleAssignee = (memberId: string) => {
    setAssignees(prev =>
      prev.includes(memberId)
        ? prev.filter(id => id !== memberId)
        : [...prev, memberId]
    )
  }

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <Card className="bg-card border-border/30">
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">
                {task ? 'Edit Task' : 'Create Task'}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-secondary/20 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Task Title</Label>
                <Input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter task title"
                  className="bg-input border-border/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Task description"
                  className="w-full p-3 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="team">Team</Label>
                <select
                  id="team"
                  value={teamId}
                  onChange={(e) => {
                    setTeamId(e.target.value)
                    setAssignees([])
                  }}
                  className="w-full px-3 py-2 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  required
                >
                  <option value="">Select a team</option>
                  {mockTeams.map(team => (
                    <option key={team.id} value={team.id}>
                      {team.name}
                    </option>
                  ))}
                </select>
              </div>

              {teamId && (
                <div className="space-y-3">
                  <Label className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    Assign Teammates
                  </Label>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {teamMembers.length > 0 ? (
                      teamMembers.map(member => (
                        <div key={member.id} className="flex items-center gap-3 p-2 hover:bg-secondary/10 rounded">
                          <input
                            type="checkbox"
                            id={`member-${member.id}`}
                            checked={assignees.includes(member.id)}
                            onChange={() => toggleAssignee(member.id)}
                            className="w-4 h-4 rounded border-border/50"
                          />
                          <label
                            htmlFor={`member-${member.id}`}
                            className="flex-1 cursor-pointer text-sm font-medium"
                          >
                            {member.name}
                          </label>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No members in this team</p>
                    )}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Due Date</Label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <Input
                      id="dueDate"
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="pl-10 bg-input border-border/50"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="priority">Priority</Label>
                  <select
                    id="priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-input border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t border-border/20">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  {task ? 'Update' : 'Create'} Task
                </Button>
              </div>
            </form>
          </div>
        </Card>
      </div>
    </>
  )
}
