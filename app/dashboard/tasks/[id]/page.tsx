'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Calendar, User, Flag, MessageSquare, Clock } from 'lucide-react'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'

const mockTask = {
  id: '1',
  title: 'Implement user authentication',
  description: 'Add OAuth2 authentication with Google and GitHub providers. This needs to be integrated with our backend API.',
  status: 'in-progress',
  priority: 'high',
  assignee: {
    name: 'Nusrat Jahan',
    avatar: '/user-avatar.jpg'
  },
  dueDate: '2024-12-20',
  createdAt: '2024-11-15',
  comments: 5,
  subtasks: [
    { id: '1', title: 'Setup OAuth providers', completed: true },
    { id: '2', title: 'Create authentication flow', completed: true },
    { id: '3', title: 'Add token refresh logic', completed: false },
    { id: '4', title: 'Write unit tests', completed: false }
  ],
  team: 'Product Development'
}

export default function TaskDetailPage() {
  const [task, setTask] = useState(mockTask)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-green-100 text-green-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'in-progress':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="p-8">
      <Link href="/dashboard">
        <Button variant="ghost" className="gap-2 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl font-bold">{task.title}</h1>
              <Badge className={`${getStatusColor(task.status)} capitalize`}>
                {task.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">{task.description}</p>
          </div>

          <Card className="bg-card border border-border">
            <div className="p-6">
              <h2 className="font-bold mb-4">Subtasks</h2>
              <div className="space-y-3">
                {task.subtasks.map(subtask => (
                  <div key={subtask.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                    <input
                      type="checkbox"
                      checked={subtask.completed}
                      readOnly
                      className="w-4 h-4 rounded cursor-pointer"
                    />
                    <span className={subtask.completed ? 'line-through text-muted-foreground' : ''}>
                      {subtask.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="bg-card border border-border">
            <div className="p-6">
              <h2 className="font-bold mb-4 flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Comments ({task.comments})
              </h2>
              <p className="text-muted-foreground">Comments section</p>
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="bg-card border border-border">
            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Assigned to</p>
                <div className="flex items-center gap-3">
                  <img
                    src={task.assignee.avatar || "/placeholder.svg"}
                    alt={task.assignee.name}
                    className="w-8 h-8 rounded-full"
                  />
                  <span className="font-medium">{task.assignee.name}</span>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Priority</p>
                <Badge className={`${getPriorityColor(task.priority)} capitalize`}>
                  {task.priority}
                </Badge>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Due Date
                </p>
                <p className="font-medium">
                  {formatDate(task.dueDate, { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Created
                </p>
                <p className="font-medium text-sm">
                  {formatDate(task.createdAt, { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Team</p>
                <p className="font-medium">{task.team}</p>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90">
                Edit Task
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
