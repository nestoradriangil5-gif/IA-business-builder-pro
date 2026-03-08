'use client'

import { useState } from 'react'
import { BusinessIdea } from '@/lib/types'
import {
  Sparkles, Loader2, RefreshCw, ArrowRight, Copy, Check,
  Users, DollarSign, Tag, Zap, TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const EXAMPLE_NICHES = [
  'fitness for busy moms', 'AI productivity tools', 'sustainable living',
  'freelance copywriting', 'dog training', 'personal finance for Gen Z',
  'remote work setup', 'mindfulness & meditation'
]

const FORMAT_COLORS: Record<string, string> = {
  'SaaS': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  'Online Course': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Ebook': 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'Membership Site': 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Newsletter': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  'Template Pack': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'Coaching Program': 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  'Mobile App': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
}

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async (e) => {
        e.stopPropagation()
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="flex items-center gap-1 rounded-md border border-border/50 bg-secondary/50 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function IdeaCard({ idea, onSelect }: { idea: BusinessIdea; onSelect: (idea: BusinessIdea) => void }) {
  const formatColor = FORMAT_COLORS[idea.productFormat] || 'bg-primary/10 text-primary border-primary/20'

  return (
    <Card className="group cursor-pointer border-border/60 bg-card/80 transition-all duration-200 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${formatColor}`}>
                {idea.productFormat}
              </span>
            </div>
            <CardTitle className="text-base leading-snug text-foreground">{idea.name}</CardTitle>
          </div>
          <CopyBtn text={`${idea.name}\n\n${idea.description}\n\nTarget: ${idea.targetAudience}\nModel: ${idea.monetizationModel}\nUSP: ${idea.uniqueSellingProposition}\nPrice: ${idea.priceRange}`} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">{idea.description}</p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-2 rounded-lg bg-secondary/30 p-2.5">
            <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Target Audience</p>
              <p className="text-xs text-foreground leading-snug mt-0.5">{idea.targetAudience}</p>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-secondary/30 p-2.5">
            <DollarSign className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Monetization</p>
              <p className="text-xs text-foreground leading-snug mt-0.5">{idea.monetizationModel}</p>
            </div>
          </div>
          <div className="flex items-start gap-2 rounded-lg bg-primary/5 border border-primary/10 p-2.5 sm:col-span-2">
            <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Unique Selling Proposition</p>
              <p className="text-xs text-foreground leading-snug mt-0.5">{idea.uniqueSellingProposition}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
            <Tag className="h-3.5 w-3.5 text-accent" />
            <span className="text-sm font-semibold text-accent">{idea.priceRange}</span>
          </div>
          <Button size="sm" onClick={() => onSelect(idea)} className="gap-1.5">
            Build This
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function SkeletonCard() {
  return (
    <Card className="border-border/60 bg-card/80">
      <CardContent className="pt-6 space-y-4">
        <div className="space-y-2">
          <div className="h-4 w-20 animate-pulse rounded-full bg-secondary" />
          <div className="h-5 w-3/4 animate-pulse rounded bg-secondary" />
        </div>
        <div className="space-y-2">
          <div className="h-3 w-full animate-pulse rounded bg-secondary/60" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-secondary/60" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="h-16 animate-pulse rounded-lg bg-secondary/40" />
          <div className="h-16 animate-pulse rounded-lg bg-secondary/40" />
          <div className="h-14 animate-pulse rounded-lg bg-secondary/40 sm:col-span-2" />
        </div>
        <div className="flex justify-between pt-1">
          <div className="h-5 w-20 animate-pulse rounded bg-secondary/40" />
          <div className="h-8 w-24 animate-pulse rounded-md bg-secondary/40" />
        </div>
      </CardContent>
    </Card>
  )
}

interface Props {
  onIdeaSelected: (idea: BusinessIdea) => void
}

export default function Step1Ideas({ onIdeaSelected }: Props) {
  const [niche, setNiche] = useState('')
  const [ideas, setIdeas] = useState<BusinessIdea[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [lastNiche, setLastNiche] = useState('')

  const generate = async (targetNiche?: string) => {
    const q = targetNiche ?? niche
    if (!q.trim()) return
    setLoading(true)
    setError('')
    setIdeas([])

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ niche: q.trim() }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setIdeas(data.ideas)
      setLastNiche(q.trim())
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to generate ideas'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Input */}
      <Card className="border-border/60 bg-card/80">
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm font-semibold text-foreground">
              What niche or topic do you want to build a business in?
            </label>
            <Textarea
              placeholder="e.g., fitness for busy moms, AI tools for accountants, sustainable pet products..."
              value={niche}
              onChange={(e) => setNiche(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) generate() }}
              className="min-h-[80px] resize-none text-base"
            />
          </div>

          <div>
            <p className="mb-2 text-xs text-muted-foreground font-medium">Quick examples:</p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_NICHES.map(n => (
                <button
                  key={n}
                  onClick={() => { setNiche(n); generate(n) }}
                  className="rounded-full border border-border/50 bg-secondary/30 px-3 py-1 text-xs text-muted-foreground transition-all hover:border-primary/40 hover:bg-primary/10 hover:text-primary"
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => generate()}
              disabled={loading || !niche.trim()}
              size="lg"
              className="gap-2"
            >
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Generating ideas...</>
              ) : (
                <><Sparkles className="h-4 w-4" /> Generate 4 Ideas</>
              )}
            </Button>
            {ideas.length > 0 && !loading && (
              <Button variant="outline" size="lg" onClick={() => generate()} className="gap-2">
                <RefreshCw className="h-4 w-4" /> Regenerate
              </Button>
            )}
            <p className="text-xs text-muted-foreground hidden sm:block">⌘+Enter to generate</p>
          </div>
        </CardContent>
      </Card>

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Results header */}
      {(loading || ideas.length > 0) && (
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold text-foreground">
            {loading ? 'Analyzing market opportunities...' : `4 ideas for "${lastNiche}"`}
          </h2>
        </div>
      )}

      {/* Skeleton */}
      {loading && (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map(i => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* Ideas grid */}
      {!loading && ideas.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {ideas.map(idea => (
            <IdeaCard key={idea.id} idea={idea} onSelect={onIdeaSelected} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!loading && ideas.length === 0 && !error && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/20 py-20 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-7 w-7 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-1">Start with a niche</h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            Enter any topic above and get 4 AI-generated business ideas with full details.
          </p>
        </div>
      )}
    </div>
  )
}
