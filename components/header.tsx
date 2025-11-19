'use client'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Bell, Search, User } from 'lucide-react'
import Link from 'next/link'

export function Header() {
  return (
    <header className="h-16 border-b border-border/30 bg-card flex items-center justify-between px-8">
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks, teams..."
            className="pl-10 bg-input border-border/30 placeholder:text-muted-foreground/60"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link href="/dashboard/notifications">
          <Button size="icon" variant="ghost" className="relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
          </Button>
        </Link>

        <Link href="/dashboard/profile">
          <Button
            size="icon"
            variant="ghost"
            className="rounded-full w-10 h-10 bg-primary/20 hover:bg-primary/30"
          >
            <User className="w-5 h-5 text-primary" />
          </Button>
        </Link>
      </div>
    </header>
  )
}
