'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Search, Users, MoreVertical } from 'lucide-react'
import Link from 'next/link'

const mockTeams = [
  {
    id: '1',
    name: 'Product Development',
    description: 'Managing core product features and improvements',
    memberCount: 8,
    taskCount: 24,
    members: ['Rafiq Islam', 'Ayesha Siddiqua', 'Arif Chowdhury']
  },
  {
    id: '2',
    name: 'Design Team',
    description: 'UI/UX design and brand guidelines',
    memberCount: 5,
    taskCount: 12,
    members: ['Nusrat Jahan', 'Tanvir Rahman']
  },
  {
    id: '3',
    name: 'Marketing',
    description: 'Marketing campaigns and content strategy',
    memberCount: 6,
    taskCount: 18,
    members: ['Tania Akter', 'Imran Hossain']
  },
  {
    id: '4',
    name: 'Quality Assurance',
    description: 'Testing and bug tracking',
    memberCount: 4,
    taskCount: 15,
    members: ['Fatima Begum']
  }
]

export default function TeamsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  const filteredTeams = mockTeams.filter(team =>
    team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    team.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Teams</h1>
          <p className="text-muted-foreground mt-1">Manage and browse all teams</p>
        </div>
        <Link href="/dashboard/teams/new">
          <Button
            className="bg-primary hover:bg-primary/90 gap-2"
          >
            <Plus className="w-4 h-4" />
            New Team
          </Button>
        </Link>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search teams..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-input border-border/50"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTeams.length > 0 ? (
          filteredTeams.map(team => (
            <Card
              key={team.id}
              className="bg-card border border-border/50 hover:border-primary/50 hover:shadow-md transition-all p-6 space-y-4 group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">{team.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{team.description}</p>
                </div>
                <Link href={`/dashboard/teams/${team.id}/edit`}>
                  <button className="p-1 hover:bg-accent/50 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                  </button>
                </Link>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-accent/30 rounded-lg p-3">
                  <div className="text-2xl font-bold text-foreground">{team.memberCount}</div>
                  <div className="text-xs text-muted-foreground mt-1">Members</div>
                </div>
                <div className="bg-accent/30 rounded-lg p-3">
                  <div className="text-2xl font-bold text-foreground">{team.taskCount}</div>
                  <div className="text-xs text-muted-foreground mt-1">Tasks</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-muted-foreground">Recent Members</div>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {team.members.slice(0, 3).map((member, idx) => (
                      <div
                        key={idx}
                        className="w-7 h-7 rounded-full bg-gradient-to-br from-primary/60 to-primary/40 border border-background flex items-center justify-center text-xs font-semibold text-white"
                        title={member}
                      >
                        {member.split(' ').map(n => n[0]).join('')}
                      </div>
                    ))}
                  </div>
                  {team.memberCount > 3 && (
                    <span className="text-xs text-muted-foreground">
                      +{team.memberCount - 3} more
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Link href={`/dashboard/teams/${team.id}`} className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    View Details
                  </Button>
                </Link>
                <Button
                  size="sm"
                  className="flex-1 bg-primary hover:bg-primary/90"
                >
                  Open Tasks
                </Button>
              </div>
            </Card>
          ))
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center py-12">
            <Users className="w-12 h-12 text-muted-foreground/30 mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No teams found</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Try adjusting your search or create a new team
            </p>
            <Link href="/dashboard/teams/new">
              <Button
                className="bg-primary hover:bg-primary/90 gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Team
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
