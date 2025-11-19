'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Search, Filter, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { TaskDialog } from '@/components/task-dialog'
import { formatDate } from '@/lib/utils'

const mockTasks = [
  {
    id: '1',
    title: 'Implement user authentication',
    description: 'Add OAuth2 authentication with Google and GitHub providers',
    status: 'in-progress',
    priority: 'high',
    team: 'Product Development',
    assignee: 'Nusrat Jahan',
    dueDate: '2024-12-20',
    subtasksCompleted: 2,
    subtasksTotal: 4
  },
  {
    id: '2',
    title: 'Design landing page',
    description: 'Create modern and responsive landing page design',
    status: 'pending',
    priority: 'medium',
    team: 'Design Team',
    assignee: 'Tanvir Rahman',
    dueDate: '2024-12-15',
    subtasksCompleted: 0,
    subtasksTotal: 3
  },
  {
    id: '3',
    title: 'Write API documentation',
    description: 'Document all REST API endpoints',
    status: 'completed',
    priority: 'medium',
    team: 'Product Development',
    assignee: 'Shafayet Karim',
    dueDate: '2024-12-10',
    subtasksCompleted: 3,
    subtasksTotal: 3
  },
  {
    id: '4',
    title: 'Marketing campaign strategy',
    description: 'Plan Q1 2025 marketing campaigns',
    status: 'in-progress',
    priority: 'high',
    team: 'Marketing',
    assignee: 'Tania Akter',
    dueDate: '2024-12-25',
    subtasksCompleted: 1,
    subtasksTotal: 5
  },
  {
    id: '5',
    title: 'Fix responsive layout bugs',
    description: 'Resolve CSS issues on mobile devices',
    status: 'pending',
    priority: 'low',
    team: 'Product Development',
    assignee: 'Rafiq Islam',
    dueDate: '2024-12-18',
    subtasksCompleted: 0,
    subtasksTotal: 2
  }
]

export default function TasksPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [isTaskDialogOpen, setIsTaskDialogOpen] = useState(false)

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

  const filteredTasks = mockTasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.team.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || task.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleCreateTask = (taskData: any) => {
    console.log('New task created:', taskData)
    setIsTaskDialogOpen(false)
  }

  return (
    <div className="p-8 space-y-8">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Tasks</h1>
            <p className="text-muted-foreground mt-1">
              All tasks across your teams
            </p>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 gap-2"
            onClick={() => setIsTaskDialogOpen(true)}
          >
            <Plus className="w-4 h-4" />
            New Task
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search tasks by title or team..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="space-y-3">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <Link key={task.id} href={`/dashboard/tasks/${task.id}`}>
              <Card className="bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all cursor-pointer group">
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                          {task.title}
                        </h3>
                        <Badge className={`${getStatusColor(task.status)} capitalize text-xs`}>
                          {task.status}
                        </Badge>
                        <Badge className={`${getPriorityColor(task.priority)} capitalize text-xs`}>
                          {task.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{task.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm mt-4 pt-4 border-t border-border/30">
                    <div>
                      <p className="text-muted-foreground text-xs">Team</p>
                      <p className="font-medium">{task.team}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Assignee</p>
                      <p className="font-medium">{task.assignee}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Due Date</p>
                      <p className="font-medium">
                        {formatDate(task.dueDate, { month: 'short', day: 'numeric', year: 'numeric' })}
                      </p>
                    </div>
                    <div>
                      <p className="text-muted-foreground text-xs">Progress</p>
                      <p className="font-medium">{task.subtasksCompleted}/{task.subtasksTotal} subtasks</p>
                    </div>
                  </div>
                </div>
              </Card>
            </Link>
          ))
        ) : (
          <Card className="bg-card border border-border">
            <div className="p-12 text-center">
              <p className="text-muted-foreground">No tasks found matching your search.</p>
            </div>
          </Card>
        )}
      </div>

      <TaskDialog
        isOpen={isTaskDialogOpen}
        onClose={() => setIsTaskDialogOpen(false)}
        onSave={handleCreateTask}
      />
    </div>
  )
}
