'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MoreVertical, Trash2, Shield } from 'lucide-react'
import { useState } from 'react'

interface Member {
  id: string
  name: string
  email: string
  role: 'admin' | 'member'
  avatar: string
}

export function MemberList({ members }: { members: Member[] }) {
  const [showMenu, setShowMenu] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      {members.map((member) => (
        <Card
          key={member.id}
          className="bg-card/50 border-border/30 hover:bg-card/70 transition-colors p-4 flex items-center justify-between group"
        >
          <div className="flex items-center gap-3 flex-1">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-lg">
              {member.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{member.name}</p>
              <p className="text-xs text-muted-foreground truncate">{member.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {member.role === 'admin' && (
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-primary/10 text-xs font-medium text-primary">
                <Shield className="w-3 h-3" />
                Admin
              </div>
            )}

            <div className="relative">
              <Button
                size="sm"
                variant="ghost"
                className="opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => setShowMenu(showMenu === member.id ? null : member.id)}
              >
                <MoreVertical className="w-4 h-4" />
              </Button>

              {showMenu === member.id && (
                <div className="absolute right-0 mt-2 w-32 bg-card border border-border/50 rounded-lg shadow-lg z-10">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-primary/10 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2">
                    <Trash2 className="w-3 h-3" />
                    Remove
                  </button>
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
