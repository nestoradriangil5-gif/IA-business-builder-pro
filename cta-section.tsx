import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Globe } from 'lucide-react'

export function CTASection() {
  return (
    <section className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-card to-card p-12 text-center">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-primary/15 blur-[80px]" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-accent/10 blur-[80px]" />
          </div>
          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
              <Sparkles className="h-4 w-4" /> Your digital business starts here
            </div>
            <h2 className="mb-4 text-3xl font-extrabold text-foreground md:text-4xl">
              Build your digital business today
            </h2>
            <p className="mb-8 max-w-xl mx-auto text-muted-foreground text-lg">
              From idea to complete business in minutes. No experience needed. Just a niche and the click of a button.
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" asChild className="min-w-[220px] text-base h-12">
                <Link href="/builder" className="gap-2">
                  <Sparkles className="h-4 w-4" /> Start Building Free
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="min-w-[180px] text-base h-12">
                <Link href="/ideas" className="gap-2">
                  <Globe className="h-4 w-4" /> Browse Idea Gallery
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
