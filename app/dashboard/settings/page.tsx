'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Bell, Lock, User, Palette, LogOut } from 'lucide-react'
import { useState } from 'react'

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    name: 'Rafiq Islam',
    email: 'rafiq@example.com',
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const [notifications, setNotifications] = useState({
    taskAssigned: true,
    taskCompleted: true,
    teamInvite: true,
    weeklyDigest: false
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNotificationChange = (key: string) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="bg-secondary/30 border border-border/30">
          <TabsTrigger value="profile" className="gap-2">
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="security" className="gap-2">
            <Lock className="w-4 h-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="notifications" className="gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-2">
            <Palette className="w-4 h-4" />
            Appearance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold">Profile Information</h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button className="bg-primary hover:bg-primary/90">
                    Save Changes
                  </Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-semibold">Profile Picture</h2>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-3xl">
                  👨‍💼
                </div>
                <Button variant="outline">Change Avatar</Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold">Change Password</h2>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input
                    id="currentPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.currentPassword}
                    onChange={(e) => handleInputChange('currentPassword', e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input
                    id="newPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.newPassword}
                    onChange={(e) => handleInputChange('newPassword', e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="bg-input border-border/50"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button className="bg-primary hover:bg-primary/90">
                    Update Password
                  </Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="bg-card/50 border-border/30 border-destructive/30">
            <div className="p-6 space-y-4">
              <h2 className="text-lg font-semibold text-destructive">Danger Zone</h2>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account and all associated data
              </p>
              <Button variant="destructive">Delete Account</Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold">Notification Preferences</h2>

              <div className="space-y-4">
                {[
                  { key: 'taskAssigned', label: 'Task Assigned', desc: 'When a task is assigned to you' },
                  { key: 'taskCompleted', label: 'Task Completed', desc: 'When an assigned task is completed' },
                  { key: 'teamInvite', label: 'Team Invites', desc: 'When you receive a team invitation' },
                  { key: 'weeklyDigest', label: 'Weekly Digest', desc: 'Summary of your weekly activity' }
                ].map((notif) => (
                  <div key={notif.key} className="flex items-center justify-between p-3 rounded-lg bg-secondary/10 border border-border/20">
                    <div>
                      <p className="font-medium text-sm">{notif.label}</p>
                      <p className="text-xs text-muted-foreground">{notif.desc}</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications[notif.key as keyof typeof notifications]}
                      onChange={() => handleNotificationChange(notif.key)}
                      className="w-5 h-5 rounded border-border/50 cursor-pointer"
                    />
                  </div>
                ))}
              </div>

              <Button className="bg-primary hover:bg-primary/90 w-full">
                Save Preferences
              </Button>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-6">
          <Card className="bg-card/50 border-border/30">
            <div className="p-6 space-y-6">
              <h2 className="text-lg font-semibold">Theme</h2>
              <div className="space-y-3">
                {['Light', 'Dark', 'System'].map((theme) => (
                  <label key={theme} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/10 border border-border/20 cursor-pointer hover:bg-secondary/20 transition-colors">
                    <input
                      type="radio"
                      name="theme"
                      value={theme}
                      defaultChecked={theme === 'Dark'}
                      className="w-4 h-4 cursor-pointer"
                    />
                    <span className="font-medium text-sm">{theme}</span>
                  </label>
                ))}
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="bg-card/50 border-border/30">
        <div className="p-6 flex items-center justify-between">
          <div>
            <h2 className="font-semibold">Sign Out</h2>
            <p className="text-sm text-muted-foreground">You will be logged out of all devices</p>
          </div>
          <Button variant="destructive" className="gap-2">
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </Card>
    </div>
  )
}
