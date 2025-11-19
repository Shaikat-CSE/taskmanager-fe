'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Bell, Trash2 } from 'lucide-react'

const mockNotifications = [
  {
    id: '1',
    title: 'Task assigned to you',
    description: 'Nusrat assigned "Implement API endpoints" to you',
    timestamp: '2 hours ago',
    read: false,
    type: 'assignment'
  },
  {
    id: '2',
    title: 'Team member joined',
    description: 'Karim Uddin joined the Product Development team',
    timestamp: '4 hours ago',
    read: false,
    type: 'member'
  },
  {
    id: '3',
    title: 'Task completed',
    description: 'Arif completed "Design system refactor"',
    timestamp: '1 day ago',
    read: true,
    type: 'completion'
  },
  {
    id: '4',
    title: 'Comment on your task',
    description: 'Nusrat commented: "Great progress on this!"',
    timestamp: '2 days ago',
    read: true,
    type: 'comment'
  },
  {
    id: '5',
    title: 'Task due soon',
    description: 'Database optimization is due tomorrow',
    timestamp: '2 days ago',
    read: true,
    type: 'reminder'
  }
]

export default function NotificationsPage() {
  const unreadCount = mockNotifications.filter(n => !n.read).length

  return (
    <div className="p-8">
      <div className="max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground mt-2">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" className="gap-2">
              Mark all as read
            </Button>
          )}
        </div>

        <div className="space-y-3">
          {mockNotifications.map(notification => (
            <Card
              key={notification.id}
              className={`border cursor-pointer transition-colors ${
                notification.read
                  ? 'bg-card border-border hover:bg-muted/30'
                  : 'bg-primary/5 border-primary/20 hover:bg-primary/10'
              }`}
            >
              <div className="p-4 flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold">{notification.title}</h3>
                    {!notification.read && (
                      <div className="w-2 h-2 rounded-full bg-primary"></div>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    {notification.description}
                  </p>
                  <p className="text-xs text-muted-foreground">{notification.timestamp}</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
