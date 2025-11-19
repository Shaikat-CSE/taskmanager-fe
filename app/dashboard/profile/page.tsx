'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Mail, MapPin, Calendar, Award, Users, CheckCircle2 } from 'lucide-react'

export default function ProfilePage() {
  const user = {
    name: 'Rafiq Islam',
    email: 'rafiq@example.com',
    avatar: '👨‍💼',
    role: 'Team Admin',
    joinDate: 'January 2024',
    location: 'San Francisco, CA',
    teams: 3,
    tasksCompleted: 28,
    bio: 'Product manager passionate about building great software and leading teams.'
  }

  const achievements = [
    { icon: '⭐', title: 'Team Leader', desc: 'Created and manage a team' },
    { icon: '✅', title: '10 Tasks Done', desc: 'Completed 10 tasks' },
    { icon: '🔥', title: '7 Day Streak', desc: '7 consecutive days active' }
  ]

  const recentActivity = [
    { action: 'Completed task', task: 'Design dashboard layout', time: '2 hours ago' },
    { action: 'Added to team', team: 'Marketing', time: '1 day ago' },
    { action: 'Created task', task: 'Setup database schema', time: '3 days ago' }
  ]

  return (
    <div className="p-8 space-y-8">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 flex items-center justify-center text-5xl">
            {user.avatar}
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">{user.name}</h1>
            <p className="text-muted-foreground">{user.role}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                {user.email}
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined {user.joinDate}
              </div>
            </div>
          </div>
        </div>
        <Button className="bg-primary hover:bg-primary/90">Edit Profile</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Users, label: 'Teams', value: user.teams },
          { icon: CheckCircle2, label: 'Tasks Completed', value: user.tasksCompleted },
          { icon: Award, label: 'Achievements', value: '3' }
        ].map((stat, i) => (
          <Card key={i} className="bg-card/50 border-border/30">
            <div className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="bg-secondary/30 border border-border/30">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-6">
              <div>
                <h2 className="text-lg font-semibold mb-2">About</h2>
                <p className="text-muted-foreground">{user.bio}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/20">
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="font-medium flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4" />
                    {user.location}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Member Since</p>
                  <p className="font-medium flex items-center gap-2 mt-1">
                    <Calendar className="w-4 h-4" />
                    {user.joinDate}
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((achievement, i) => (
              <Card key={i} className="bg-card/50 border-border/30 hover:bg-card/70 transition-colors">
                <div className="p-6 space-y-2 text-center">
                  <div className="text-4xl">{achievement.icon}</div>
                  <h3 className="font-semibold">{achievement.title}</h3>
                  <p className="text-xs text-muted-foreground">{achievement.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Recent Activity</h2>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3 pb-3 border-b border-border/20 last:border-0">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium">
                        {activity.action} <span className="text-primary">{activity.task || activity.team}</span>
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
