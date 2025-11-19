'use client'

import { Card } from '@/components/ui/card'
import { CheckCircle2, Circle, AlertCircle, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'

interface Task {
  id: string
  title: string
  description: string
  status: 'todo' | 'in-progress' | 'completed'
  assignee: string
  dueDate: string
  priority: 'low' | 'medium' | 'high'
}

export function TaskList({ tasks }: { tasks: Task[] }) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />
      case 'in-progress':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />
      default:
        return <Circle className="w-5 h-5 text-muted-foreground" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-destructive/10 text-destructive'
      case 'medium':
        return 'bg-yellow-500/10 text-yellow-600'
      default:
        return 'bg-blue-500/10 text-blue-600'
    }
  }

  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <Card
          key={task.id}
          className="bg-card/50 border-border/30 hover:bg-card/70 transition-colors cursor-pointer p-4"
        >
          <div className="flex items-start gap-4">
            <button className="mt-1 flex-shrink-0 hover:scale-110 transition-transform">
              {getStatusIcon(task.status)}
            </button>

            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm line-clamp-1">{task.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {task.description}
              </p>

              <div className="flex items-center gap-2 mt-3 text-xs">
                <span className="text-muted-foreground">{task.assignee}</span>
                {task.dueDate && (
                  <>
                    <span className="text-muted-foreground/50">•</span>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {formatDate(task.dueDate)}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className={`px-2 py-1 rounded text-xs font-medium flex-shrink-0 ${getPriorityColor(task.priority)}`}>
              {task.priority}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
