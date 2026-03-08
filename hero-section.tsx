import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Sparkles, Globe, Hammer, CheckCircle2 } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 md:pt-44 md:pb-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-60 -right-60 h-[700px] w-[700px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute -bottom-60 -left-60 h-[700px] w-[700px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/50 px-4 py-2 text-sm backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-muted-foreground">Powered by Claude AI</span>
            <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">Free to start</span>
          </div>

          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground md:text-6xl lg:text-7xl text-balance">
            Build a Digital Business{' '}
            <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
              from Scratch with AI
            </span>
          </h1>

          <p className="mb-10 max-w-2xl mx-auto text-lg text-muted-foreground md:text-xl text-pretty">
            Go from niche to fully built business in minutes. AI generates your business idea, brand name, product structure, and complete sales page — all in one workflow.
          </p>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
            {['Business idea', 'Brand & domains', 'Product outline', 'Sales page copy'].map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                <span>{item}</span>
                {i < 3 && <ArrowRight className="h-3 w-3 text-border" />}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="min-w-[220px] text-base h-12">
              <Link href="/builder" className="gap-2">
                <Hammer className="h-4 w-4" />
                Start Building Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="min-w-[180px] text-base h-12">
              <Link href="/ideas" className="gap-2">
                <Globe className="h-4 w-4" />
                Idea Gallery
              </Link>
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-6 border-t border-border/50 pt-12 sm:grid-cols-4">
            {[
              { value: '4 Steps', label: 'Idea to launch' },
              { value: '10s', label: 'Per generation' },
              { value: '12+', label: 'Product formats' },
              { value: '100%', label: 'AI-powered' },
            ].map(({ value, label }) => (
              <div key={label} className="flex flex-col items-center">
                <p className="text-2xl font-bold text-foreground">{value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
