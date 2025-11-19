'use client'

import { Button } from '@/components/ui/button'
import { Filter } from 'lucide-react'

interface TaskFiltersProps {
  filters: { status: string; priority: string }
  onFiltersChange: (filters: any) => void
}

export function TaskFilters({ filters, onFiltersChange }: TaskFiltersProps) {
  const handleStatusChange = (status: string) => {
    onFiltersChange({ ...filters, status })
  }

  const handlePriorityChange = (priority: string) => {
    onFiltersChange({ ...filters, priority })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant={filters.status === 'all' ? 'default' : 'outline'}
          onClick={() => handleStatusChange('all')}
          className="text-xs"
        >
          All
        </Button>
        <Button
          size="sm"
          variant={filters.status === 'todo' ? 'default' : 'outline'}
          onClick={() => handleStatusChange('todo')}
          className="text-xs"
        >
          To Do
        </Button>
        <Button
          size="sm"
          variant={filters.status === 'in-progress' ? 'default' : 'outline'}
          onClick={() => handleStatusChange('in-progress')}
          className="text-xs"
        >
          In Progress
        </Button>
        <Button
          size="sm"
          variant={filters.status === 'completed' ? 'default' : 'outline'}
          onClick={() => handleStatusChange('completed')}
          className="text-xs"
        >
          Completed
        </Button>
      </div>

      <div className="flex gap-2">
        <Button
          size="sm"
          variant={filters.priority === 'all' ? 'default' : 'outline'}
          onClick={() => handlePriorityChange('all')}
          className="text-xs"
        >
          <Filter className="w-3 h-3 mr-1" />
          Priority
        </Button>
        <Button
          size="sm"
          variant={filters.priority === 'high' ? 'default' : 'outline'}
          onClick={() => handlePriorityChange('high')}
          className="text-xs"
        >
          High
        </Button>
        <Button
          size="sm"
          variant={filters.priority === 'medium' ? 'default' : 'outline'}
          onClick={() => handlePriorityChange('medium')}
          className="text-xs"
        >
          Medium
        </Button>
        <Button
          size="sm"
          variant={filters.priority === 'low' ? 'default' : 'outline'}
          onClick={() => handlePriorityChange('low')}
          className="text-xs"
        >
          Low
        </Button>
      </div>
    </div>
  )
}
