'use client'

import { useState } from 'react'
import { BusinessIdea, BrandKit } from '@/lib/types'
import { Sparkles, Loader2, RefreshCw, ArrowLeft, ArrowRight, Copy, Check, Globe, Palette, Mic } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

function CopyBtn({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
      }}
      className="flex items-center gap-1 rounded-md border border-border/50 bg-secondary/50 px-2 py-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied!' : label}
    </button>
  )
}

interface Props {
  idea: BusinessIdea
  onBrandReady: (kit: BrandKit, brandName: string) => void
  onBack: () => void
}

export default function Step2Brand({ idea, onBrandReady, onBack }: Props) {
  const [brandKit, setBrandKit] = useState<BrandKit | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedName, setSelectedName] = useState('')

  const generate = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setBrandKit(data.brandKit)
      setSelectedName(data.brandKit.brandNames[0]?.name || '')
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to generate brand kit'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleContinue = () => {
    if (brandKit && selectedName) {
      onBrandReady(brandKit, selectedName)
    }
  }

  return (
    <div className="space-y-6">
      {/* Context card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-5 pb-5">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/20">
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">Building on</p>
              <p className="font-semibold text-foreground">{idea.name}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{idea.productFormat} · {idea.priceRange}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Generate button */}
      {!brandKit && !loading && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/20 py-16 text-center space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Palette className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Generate your brand identity</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI will create brand names, taglines, domain suggestions, and your brand voice.
            </p>
          </div>
          <Button onClick={generate} size="lg">
            <Sparkles className="h-4 w-4" />
            Generate Brand Kit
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
            <p className="font-medium text-foreground">Crafting your brand identity...</p>
            <p className="text-sm text-muted-foreground mt-1">Generating names, taglines & domains</p>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Brand Kit Results */}
      {brandKit && !loading && (
        <div className="space-y-6">
          {/* Brand Names */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <Palette className="h-4 w-4 text-primary" />
                Brand Names
              </h3>
              <p className="text-xs text-muted-foreground">Click to select</p>
            </div>
            <div className="space-y-2">
              {brandKit.brandNames.map((brand) => (
                <button
                  key={brand.name}
                  onClick={() => setSelectedName(brand.name)}
                  className={`w-full rounded-xl border p-4 text-left transition-all ${
                    selectedName === brand.name
                      ? 'border-primary bg-primary/10 shadow-sm'
                      : 'border-border/60 bg-card/80 hover:border-primary/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-bold text-foreground">{brand.name}</span>
                        {selectedName === brand.name && (
                          <Badge className="text-[10px]">Selected</Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-0.5">{brand.rationale}</p>
                    </div>
                    <CopyBtn text={brand.name} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Taglines */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" />
              Taglines
            </h3>
            <div className="grid gap-2 sm:grid-cols-2">
              {brandKit.taglines.map((tagline, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 bg-card/60 px-4 py-3">
                  <p className="text-sm text-foreground italic flex-1 mr-2">&ldquo;{tagline}&rdquo;</p>
                  <CopyBtn text={tagline} />
                </div>
              ))}
            </div>
          </div>

          {/* Domains */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary" />
              Suggested Domains
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {brandKit.domains.map((d, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 bg-card/60 px-3 py-2.5">
                  <span className="text-sm font-mono text-foreground">{d.domain}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium text-emerald-400">Check →</span>
                    <CopyBtn text={d.domain} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              💡 Check availability at Namecheap, GoDaddy, or Cloudflare Registrar
            </p>
          </div>

          {/* Brand Voice */}
          <div className="rounded-xl border border-border/50 bg-card/60 p-4">
            <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
              <Mic className="h-4 w-4 text-accent" />
              Brand Voice
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{brandKit.brandVoice}</p>
          </div>

          {/* Color Palette */}
          <div>
            <h3 className="mb-3 font-semibold text-foreground flex items-center gap-2">
              <Palette className="h-4 w-4 text-primary" />
              Color Palette
            </h3>
            <div className="flex gap-3">
              {brandKit.colorPalette.map((color, i) => (
                <div key={i} className="flex flex-col items-center gap-1.5">
                  <div
                    className="h-12 w-12 rounded-xl border border-border/50 shadow-sm"
                    style={{ backgroundColor: color }}
                  />
                  <span className="font-mono text-[10px] text-muted-foreground">{color}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-border/50">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <div className="flex gap-3">
          {brandKit && (
            <Button variant="outline" onClick={generate} className="gap-2">
              <RefreshCw className="h-4 w-4" /> Regenerate
            </Button>
          )}
          <Button
            onClick={handleContinue}
            disabled={!brandKit || !selectedName}
            className="gap-2"
          >
            Continue to Product
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
