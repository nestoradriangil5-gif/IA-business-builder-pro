import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">AI Business Builder</span>
          </Link>
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
            <Link href="/ideas" className="text-sm text-muted-foreground hover:text-foreground">Idea Gallery</Link>
            <Link href="/builder" className="text-sm text-muted-foreground hover:text-foreground">Builder</Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground">Pricing</Link>
          </nav>
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} AI Business Builder</p>
        </div>
      </div>
    </footer>
  )
}
