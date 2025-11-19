'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, ArrowRight, CheckCircle2 } from 'lucide-react'

interface Team {
  id: string
  name: string
  description: string
  members: number
  role: 'admin' | 'member'
  taskCount: number
  color: string
}

export function TeamGrid({ teams }: { teams: Team[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {teams.map((team) => (
        <Card
          key={team.id}
          className="bg-card/50 border-border/30 hover:border-primary/50 hover:shadow-lg transition-all cursor-pointer overflow-hidden group"
        >
          <div className={`h-20 bg-gradient-to-br ${team.color}`} />

          <div className="p-6 space-y-4">
            <div>
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {team.name}
              </h3>
              <p className="text-sm text-muted-foreground">{team.description}</p>
            </div>

            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {team.members} members
              </div>
              <div className="flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" />
                {team.taskCount} tasks
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-border/20">
              <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                {team.role}
              </span>
              <Link href={`/dashboard/teams/${team.id}`}>
                <Button
                  size="sm"
                  variant="ghost"
                  className="gap-1 group-hover:translate-x-1 transition-transform"
                >
                  View
                  <ArrowRight className="w-3 h-3" />
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
