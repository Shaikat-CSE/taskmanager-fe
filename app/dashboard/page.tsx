'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TeamGrid } from '@/components/team-grid'
import { Plus, Users, Zap } from 'lucide-react'

const mockTeams = [
  {
    id: '1',
    name: 'Product Development',
    description: 'Building core product features',
    members: 5,
    role: 'admin',
    taskCount: 12,
    color: 'from-primary/20 to-primary/5'
  },
  {
    id: '2',
    name: 'Design Team',
    description: 'UI/UX and brand design',
    members: 3,
    role: 'member',
    taskCount: 8,
    color: 'from-accent/20 to-accent/5'
  },
  {
    id: '3',
    name: 'Marketing',
    description: 'Growth and campaign strategies',
    members: 4,
    role: 'member',
    taskCount: 15,
    color: 'from-secondary/20 to-secondary/5'
  }
]

export default function DashboardPage() {
  return (
    <div className="p-8 space-y-8">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Manage your teams and track progress
            </p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 gap-2">
            <Plus className="w-4 h-4" />
            New Team
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Users, label: 'Total Teams', value: '3', color: 'text-primary' },
          { icon: Zap, label: 'Active Tasks', value: '35', color: 'text-accent' },
          { icon: Users, label: 'Team Members', value: '12', color: 'text-secondary' }
        ].map((stat, i) => (
          <Card key={i} className="bg-card/50 border-border/30">
            <div className="p-6 flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-primary/10`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-bold">Your Teams</h2>
          <p className="text-sm text-muted-foreground">Teams you belong to</p>
        </div>
        <TeamGrid teams={mockTeams} />
      </div>
    </div>
  )
}
