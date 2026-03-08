'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sparkles, Globe, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <p className="text-sm font-bold text-foreground leading-none">AI Business</p>
            <p className="text-xs text-muted-foreground">Builder</p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="#features" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Features</Link>
          <Link href="#how-it-works" className="text-sm text-muted-foreground transition-colors hover:text-foreground">How It Works</Link>
          <Link href="#pricing" className="text-sm text-muted-foreground transition-colors hover:text-foreground">Pricing</Link>
          <Link href="/ideas" className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <Globe className="h-4 w-4" /> Idea Gallery
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild><Link href="/dashboard">Dashboard</Link></Button>
          <Button asChild>
            <Link href="/builder" className="gap-1.5">
              <Sparkles className="h-4 w-4" /> Start Building
            </Link>
          </Button>
        </div>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border/50 bg-background/95 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3 px-6 py-4">
            <Link href="#features" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Features</Link>
            <Link href="#how-it-works" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>How It Works</Link>
            <Link href="/ideas" className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Idea Gallery</Link>
            <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
              <Button asChild><Link href="/builder">Start Building Free</Link></Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
