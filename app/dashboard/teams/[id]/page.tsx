'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ArrowLeft, Plus, Search, Users, MoreVertical, Calendar, User, Edit2 } from 'lucide-react'
import Link from 'next/link'
import { TaskDialog } from '@/components/task-dialog'
import { formatDate } from '@/lib/utils'

const mockTeam = {
  id: '1',
  name: 'Product Development',
  description: 'Managing core product features and improvements',
  memberCount: 8,
  taskCount: 24,
  createdAt: '2024-01-15',
  members: [
    { id: '1', name: 'Rafiq Islam', role: 'Lead', avatar: '/abstract-geometric-shapes.png' },
    { id: '2', name: 'Ayesha Siddiqua', role: 'Developer', avatar: '/abstract-geometric-shapes.png' },
    { id: '3', name: 'Arif Chowdhury', role: 'Developer', avatar: '/abstract-geometric-shapes.png' }
  ],
  tasks: [
    { id: '1', title: 'Implement user authentication', status: 'in-progress', priority: 'high', assignee: 'Nusrat Jahan' },
    { id: '2', title: 'Design database schema', status: 'completed', priority: 'high', assignee: 'Rafiq Islam' },
    { id: '3', title: 'Setup CI/CD pipeline', status: 'pending', priority: 'medium', assignee: 'Arif Chowdhury' },
    { id: '4', title: 'Write API documentation', status: 'in-progress', priority: 'low', assignee: 'Ayesha Siddiqua' }
  ]
}

export default function TeamDetailPage({ params }: { params: { id: string } }) {
  const [team] = useState(mockTeam)
  const [searchQuery, setSearchQuery] = useState('')
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false)

  const filteredTasks = team.tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200'
      case 'in-progress':
        return 'bg-blue-50 text-blue-700 border-blue-200'
      case 'pending':
        return 'bg-gray-50 text-gray-700 border-gray-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-50 text-red-700 border-red-200'
      case 'medium':
        return 'bg-yellow-50 text-yellow-700 border-yellow-200'
      case 'low':
        return 'bg-green-50 text-green-700 border-green-200'
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200'
    }
  }

  const handleCreateTask = (taskData: any) => {
    console.log('[v0] New task created in team:', taskData)
    setIsTaskDialogOpen(false)
  }

  return (
    <div className="p-8">
      <Link href="/dashboard/teams">
        <Button variant="ghost" className="gap-2 mb-6 text-muted-foreground hover:text-foreground">
          <ArrowLeft className="w-4 h-4" />
          Back to Teams
        </Button>
      </Link>

      <div className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{team.name}</h1>
            <p className="text-muted-foreground">{team.description}</p>
          </div>
          <Link href={`/dashboard/teams/${params.id}/edit`}>
            <Button variant="outline" size="sm" className="gap-2">
              <Edit2 className="w-4 h-4" />
              Edit Team
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <Card className="bg-card border border-border/50 p-4">
            <div className="text-sm text-muted-foreground mb-1">Members</div>
            <div className="text-2xl font-bold">{team.memberCount}</div>
          </Card>
          <Card className="bg-card border border-border/50 p-4">
            <div className="text-sm text-muted-foreground mb-1">Tasks</div>
            <div className="text-2xl font-bold">{team.taskCount}</div>
          </Card>
          <Card className="bg-card border border-border/50 p-4">
            <div className="text-sm text-muted-foreground mb-1">Created</div>
            <div className="text-lg font-bold">
              {formatDate(team.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </Card>
          <Card className="bg-card border border-border/50 p-4">
            <div className="text-sm text-muted-foreground mb-1">Active Tasks</div>
            <div className="text-2xl font-bold">{team.tasks.filter(t => t.status !== 'completed').length}</div>
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Team Tasks</h2>
              <Button 
                size="sm" 
                className="bg-primary hover:bg-primary/90 gap-2"
                onClick={() => setIsTaskDialogOpen(true)}
              >
                <Plus className="w-4 h-4" />
                New Task
              </Button>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search tasks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input border-border/50"
              />
            </div>

            <div className="space-y-3">
              {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                  <Link key={task.id} href={`/dashboard/tasks/${task.id}`}>
                    <Card className="bg-card border border-border/50 hover:border-primary/50 hover:shadow-md transition-all cursor-pointer">
                      <div className="p-4 flex items-center justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground mb-1">{task.title}</h3>
                          <p className="text-sm text-muted-foreground">Assigned: {task.assignee}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getPriorityColor(task.priority)}>
                            {task.priority}
                          </Badge>
                          <Badge variant="outline" className={getStatusColor(task.status)}>
                            {task.status}
                          </Badge>
                        </div>
                      </div>
                    </Card>
                  </Link>
                ))
              ) : (
                <Card className="bg-card border border-border/50 p-8 text-center">
                  <p className="text-muted-foreground">No tasks found matching your search</p>
                </Card>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Card className="bg-card border border-border/50">
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Team Members
                </h3>
                <Link href={`/dashboard/teams/${params.id}/members`}>
                  <Button size="sm" variant="ghost" className="gap-1">
                    <Plus className="w-3 h-3" />
                    Manage
                  </Button>
                </Link>
              </div>
              <div className="space-y-3">
                {team.members.map(member => (
                  <div key={member.id} className="flex items-center gap-3 pb-3 border-b border-border/50 last:border-0 last:pb-0">
                    <img
                      src={member.avatar || "/placeholder.svg"}
                      alt={member.name}
                      className="w-8 h-8 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-card border border-border/50">
            <div className="p-6 space-y-2">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <Link href={`/dashboard/teams/${params.id}/edit`}>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  Team Settings
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="w-full justify-start">
                View Analytics
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                Export Report
              </Button>
            </div>
          </Card>
        </div>
      </div>

      <TaskDialog
        isOpen={isTaskDialogOpen}
        onClose={() => setIsTaskDialogOpen(false)}
        onSave={handleCreateTask}
        selectedTeamId={team.id}
      />
    </div>
  )
}
