'use client'

import { useState } from 'react'
import { BusinessIdea, ProductStructure } from '@/lib/types'
import { Sparkles, Loader2, RefreshCw, ArrowLeft, ArrowRight, Copy, Check, Package, Gift, Target, ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function CopyBtn({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="flex items-center gap-1 rounded-md border border-border/50 bg-secondary/50 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors shrink-0"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

function ChapterCard({ chapter, index }: { chapter: ProductStructure['chapters'][0]; index: number }) {
  const [open, setOpen] = useState(index === 0)

  return (
    <div className="rounded-xl border border-border/60 bg-card/80 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-secondary/20 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
            {chapter.number}
          </div>
          <span className="font-semibold text-foreground text-sm truncate">{chapter.title}</span>
        </div>
        {open ? <ChevronUp className="h-4 w-4 shrink-0 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />}
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3 border-t border-border/40">
          <p className="text-sm text-muted-foreground leading-relaxed pt-3">{chapter.description}</p>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Key Points</p>
            <ul className="space-y-1">
              {chapter.keyPoints.map((point, i) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          {chapter.exercise && (
            <div className="rounded-lg bg-accent/10 border border-accent/20 p-3">
              <p className="text-xs font-semibold text-accent mb-1">Exercise</p>
              <p className="text-xs text-muted-foreground">{chapter.exercise}</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

interface Props {
  idea: BusinessIdea
  brandName: string
  onProductReady: (product: ProductStructure) => void
  onBack: () => void
}

export default function Step3Product({ idea, brandName, onProductReady, onBack }: Props) {
  const [product, setProduct] = useState<ProductStructure | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generate = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, brandName }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setProduct(data.productStructure)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to generate product'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const exportProduct = () => {
    if (!product) return
    const text = `${product.title}
${product.subtitle}

TRANSFORMATION PROMISE
${product.transformationPromise}

FORMAT: ${product.format}
LENGTH: ${product.totalLength}

CHAPTERS
${product.chapters.map(c => `${c.number}. ${c.title}\n   ${c.description}\n   Key points: ${c.keyPoints.join(', ')}`).join('\n\n')}

BONUSES
${product.bonuses.map(b => `- ${b.title} (${b.value}): ${b.description}`).join('\n')}

TARGET OUTCOME
${product.targetOutcome}`
    navigator.clipboard.writeText(text)
  }

  return (
    <div className="space-y-6">
      {/* Context */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-5 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">Creating product for</p>
              <p className="font-semibold text-foreground">{brandName || idea.name}</p>
              <p className="text-sm text-muted-foreground">{idea.productFormat} · {idea.priceRange}</p>
            </div>
            <Badge variant="outline" className="self-start sm:self-auto border-primary/30 text-primary">
              {idea.productFormat}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Generate prompt */}
      {!product && !loading && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/20 py-16 text-center space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Package className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Generate your product structure</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI will create a full {idea.productFormat.toLowerCase()} outline with chapters, modules, bonuses, and your transformation promise.
            </p>
          </div>
          <Button onClick={generate} size="lg">
            <Sparkles className="h-4 w-4" />
            Build Product Structure
          </Button>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
          <div className="relative flex h-14 w-14 items-center justify-center">
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
            <Loader2 className="h-7 w-7 animate-spin text-primary" />
          </div>
          <div className="text-center">
            <p className="font-medium text-foreground">Building your product structure...</p>
            <p className="text-sm text-muted-foreground mt-1">Creating chapters, lessons & bonuses</p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Product Results */}
      {product && !loading && (
        <div className="space-y-6">
          {/* Header */}
          <Card className="border-border/60 bg-gradient-to-br from-card to-card/50">
            <CardContent className="pt-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <h2 className="text-xl font-bold text-foreground leading-snug">{product.title}</h2>
                  <p className="mt-1 text-muted-foreground">{product.subtitle}</p>
                </div>
                <CopyBtn text={`${product.title}\n${product.subtitle}`} />
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <Badge variant="secondary">{product.format}</Badge>
                <Badge variant="secondary">{product.totalLength}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Transformation Promise */}
          <div className="rounded-xl border border-accent/30 bg-accent/5 p-4">
            <div className="flex items-start gap-3">
              <Target className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">Transformation Promise</p>
                  <CopyBtn text={product.transformationPromise} />
                </div>
                <p className="text-sm text-foreground leading-relaxed">{product.transformationPromise}</p>
              </div>
            </div>
          </div>

          {/* Chapters */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                {product.chapters.length} Chapters / Modules
              </h3>
            </div>
            <div className="space-y-2">
              {product.chapters.map((chapter, i) => (
                <ChapterCard key={chapter.number} chapter={chapter} index={i} />
              ))}
            </div>
          </div>

          {/* Bonuses */}
          {product.bonuses.length > 0 && (
            <div>
              <h3 className="mb-3 font-semibold text-foreground flex items-center gap-2">
                <Gift className="h-4 w-4 text-amber-400" />
                Bonuses ({product.bonuses.length})
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {product.bonuses.map((bonus, i) => (
                  <div key={i} className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-foreground text-sm">{bonus.title}</p>
                      <span className="shrink-0 text-xs font-bold text-amber-400">{bonus.value}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{bonus.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Target Outcome */}
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">Target Outcome (30-90 days)</p>
            <p className="text-sm text-foreground leading-relaxed">{product.targetOutcome}</p>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-border/50">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <div className="flex gap-3">
          {product && (
            <>
              <Button variant="outline" onClick={exportProduct} className="gap-2">
                <Copy className="h-4 w-4" /> Copy All
              </Button>
              <Button variant="outline" onClick={generate} className="gap-2">
                <RefreshCw className="h-4 w-4" /> Regenerate
              </Button>
            </>
          )}
          <Button
            onClick={() => product && onProductReady(product)}
            disabled={!product}
            className="gap-2"
          >
            Write Sales Page
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
