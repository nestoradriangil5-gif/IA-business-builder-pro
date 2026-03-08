'use client'

import { Button } from '@/components/ui/button'
import { Bell, Sparkles } from 'lucide-react'
import Link from 'next/link'

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border/50 bg-background/80 px-6 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <p className="text-sm text-muted-foreground hidden sm:block">Ready to build your next business?</p>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline" size="icon" className="relative">
          <Bell className="h-4 w-4" />
        </Button>
        <Button asChild>
          <Link href="/builder">
            <Sparkles className="h-4 w-4" />
            <span className="hidden sm:inline">Build a Business</span>
          </Link>
        </Button>
      </div>
    </header>
  )
}
