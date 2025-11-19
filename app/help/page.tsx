'use client'

import { Sidebar } from '@/components/sidebar'
import { Header } from '@/components/header'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, MessageSquare, BookOpen, AlertCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function HelpPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
            <div className="max-w-4xl mx-auto px-8 py-12">
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold mb-4">Help & Support</h1>
                <p className="text-lg text-muted-foreground">
                  Find answers to your questions about TaskHub
                </p>
              </div>

              <div className="mb-12">
                <div className="relative">
                  <Search className="absolute left-4 top-3 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for help..."
                    className="pl-12 bg-card border-border h-12 text-base"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                {[
                  {
                    icon: BookOpen,
                    title: 'Documentation',
                    description: 'Read our comprehensive guides',
                    link: '#'
                  },
                  {
                    icon: MessageSquare,
                    title: 'Contact Support',
                    description: 'Get help from our team',
                    link: '#'
                  },
                  {
                    icon: AlertCircle,
                    title: 'Status Page',
                    description: 'Check system status',
                    link: '#'
                  }
                ].map((item, i) => (
                  <Card key={i} className="bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <Link href={item.link}>
                      <div className="p-6">
                        <item.icon className="w-8 h-8 text-primary mb-3" />
                        <h3 className="font-semibold mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          Learn more
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </div>
                      </div>
                    </Link>
                  </Card>
                ))}
              </div>

              <div className="space-y-4 mb-12">
                <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>

                {[
                  {
                    q: 'How do I create a new team?',
                    a: 'Click the "New Team" button on your dashboard and fill in the team details. You can then invite members via email.'
                  },
                  {
                    q: 'Can I change my team role?',
                    a: 'Team admins can modify member roles from the team settings. Contact your team admin if you need a role change.'
                  },
                  {
                    q: 'How do I delete a task?',
                    a: 'Navigate to the task, click the three-dot menu, and select "Delete". Deleted tasks cannot be recovered.'
                  },
                  {
                    q: 'Is there a mobile app?',
                    a: 'TaskHub is fully responsive and works great on mobile devices. A native app is coming soon!'
                  }
                ].map((faq, i) => (
                  <Card key={i} className="bg-card border border-border">
                    <div className="p-6">
                      <h3 className="font-semibold mb-2">{faq.q}</h3>
                      <p className="text-muted-foreground">{faq.a}</p>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-8 text-center mb-8">
                <h3 className="text-xl font-bold mb-2">Still need help?</h3>
                <p className="text-muted-foreground mb-4">
                  Our support team is ready to assist you
                </p>
                <Button className="bg-primary hover:bg-primary/90 gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
