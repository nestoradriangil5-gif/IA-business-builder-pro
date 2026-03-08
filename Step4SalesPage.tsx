'use client'

import { useState } from 'react'
import { BusinessIdea, ProductStructure, SalesPage } from '@/lib/types'
import { Sparkles, Loader2, RefreshCw, ArrowLeft, Copy, Check, FileText, Download, Star, Shield, HelpCircle, Layers } from 'lucide-react'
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
      className="flex items-center gap-1.5 rounded-md border border-border/50 bg-secondary/50 px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
      {copied ? 'Copied!' : label}
    </button>
  )
}

function SectionBlock({ title, children, icon: Icon }: { title: string; children: React.ReactNode; icon: React.ElementType }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/80 overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border/40 bg-secondary/20 px-4 py-3">
        <Icon className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

interface Props {
  idea: BusinessIdea
  brandName: string
  product: ProductStructure
  onSalesPageReady: (page: SalesPage) => void
  onBack: () => void
}

export default function Step4SalesPage({ idea, brandName, product, onSalesPageReady, onBack }: Props) {
  const [salesPage, setSalesPage] = useState<SalesPage | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generate = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/salespage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, brandName, product }),
      })
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setSalesPage(data.salesPage)
      onSalesPageReady(data.salesPage)
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to generate sales page'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const exportAll = () => {
    if (!salesPage) return
    const text = `SALES PAGE COPY — ${brandName}
${'='.repeat(50)}

HEADLINE
${salesPage.headline}

SUBHEADLINE
${salesPage.subheadline}

HERO DESCRIPTION
${salesPage.heroDescription}

THE PROBLEM
${salesPage.problemStatement}

THE SOLUTION
${salesPage.solutionIntro}

BENEFITS
${salesPage.benefits.map((b, i) => `${i + 1}. ${b.icon} ${b.title}\n   ${b.description}`).join('\n\n')}

SOCIAL PROOF
${salesPage.socialProof.map(s => `"${s.quote}"\n— ${s.author} | Result: ${s.result}`).join('\n\n')}

OFFER STACK
${salesPage.offerStack.map(o => `✓ ${o.item} — ${o.value}`).join('\n')}

PRICE: ${salesPage.price}
${salesPage.priceJustification}

GUARANTEE
${salesPage.guarantee}

FAQ
${salesPage.faq.map(f => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}

CALL TO ACTION
${salesPage.callToAction}

URGENCY
${salesPage.urgencyText}`

    navigator.clipboard.writeText(text)
  }

  const downloadHTML = () => {
    if (!salesPage) return
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${brandName} — ${salesPage.headline}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #0a0a0f; color: #f5f5f7; line-height: 1.6; }
    .container { max-width: 800px; margin: 0 auto; padding: 0 24px; }
    .hero { padding: 80px 0; text-align: center; background: linear-gradient(180deg, #1a0a2e 0%, #0a0a0f 100%); }
    h1 { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; line-height: 1.15; margin-bottom: 20px; color: #c084fc; }
    h2 { font-size: 1.75rem; font-weight: 700; margin-bottom: 16px; }
    .subhead { font-size: 1.25rem; color: #a1a1aa; margin-bottom: 40px; }
    .price-tag { font-size: 3rem; font-weight: 800; color: #4ade80; }
    .cta-btn { display: inline-block; padding: 18px 48px; background: #7c3aed; color: white; border-radius: 12px; font-size: 1.1rem; font-weight: 700; text-decoration: none; margin: 24px 0; }
    .section { padding: 60px 0; border-top: 1px solid #27272a; }
    .benefit { display: flex; gap: 16px; margin-bottom: 24px; }
    .benefit-icon { font-size: 2rem; }
    .testimonial { background: #18181b; border-radius: 12px; padding: 24px; margin-bottom: 16px; border-left: 4px solid #7c3aed; }
    .offer-item { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #27272a; }
    .guarantee { background: #052e16; border: 1px solid #16a34a; border-radius: 12px; padding: 32px; text-align: center; }
    .faq-item { margin-bottom: 24px; }
    .faq-q { font-weight: 700; margin-bottom: 8px; color: #c084fc; }
    footer { text-align: center; padding: 40px; color: #71717a; }
  </style>
</head>
<body>
  <div class="hero">
    <div class="container">
      <h1>${salesPage.headline}</h1>
      <p class="subhead">${salesPage.subheadline}</p>
      <p style="max-width:600px;margin:0 auto 40px;color:#a1a1aa;">${salesPage.heroDescription}</p>
      <a href="#order" class="cta-btn">${salesPage.callToAction}</a>
    </div>
  </div>

  <div class="container">
    <div class="section">
      <h2>Here's the problem...</h2>
      <p>${salesPage.problemStatement}</p>
    </div>

    <div class="section">
      <h2>Introducing ${brandName}</h2>
      <p>${salesPage.solutionIntro}</p>
    </div>

    <div class="section">
      <h2>What you'll get</h2>
      ${salesPage.benefits.map(b => `<div class="benefit"><div class="benefit-icon">${b.icon}</div><div><strong>${b.title}</strong><br>${b.description}</div></div>`).join('')}
    </div>

    <div class="section">
      <h2>Real results</h2>
      ${salesPage.socialProof.map(s => `<div class="testimonial"><p>"${s.quote}"</p><p style="margin-top:12px;color:#a1a1aa;">— ${s.author}</p><p style="color:#4ade80;font-weight:700;">${s.result}</p></div>`).join('')}
    </div>

    <div class="section" id="order">
      <h2>Everything you get</h2>
      ${salesPage.offerStack.map(o => `<div class="offer-item"><span>✓ ${o.item}</span><span style="color:#4ade80;font-weight:700;">${o.value}</span></div>`).join('')}
      <div style="text-align:center;margin-top:40px;">
        <div class="price-tag">${salesPage.price}</div>
        <p style="color:#a1a1aa;margin:12px 0;">${salesPage.priceJustification}</p>
        <a href="#" class="cta-btn">${salesPage.callToAction}</a>
        <p style="color:#fbbf24;margin-top:12px;">${salesPage.urgencyText}</p>
      </div>
    </div>

    <div class="section">
      <div class="guarantee">
        <h2>🛡️ Guarantee</h2>
        <p>${salesPage.guarantee}</p>
      </div>
    </div>

    <div class="section">
      <h2>Frequently asked questions</h2>
      ${salesPage.faq.map(f => `<div class="faq-item"><div class="faq-q">Q: ${f.question}</div><p>${f.answer}</p></div>`).join('')}
    </div>
  </div>

  <footer><p>© ${new Date().getFullYear()} ${brandName}. All rights reserved.</p></footer>
</body>
</html>`

    const blob = new Blob([html], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${brandName.toLowerCase().replace(/\s+/g, '-')}-sales-page.html`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Context */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="pt-5 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">Writing sales copy for</p>
              <p className="font-semibold text-foreground">{brandName}</p>
              <p className="text-sm text-muted-foreground">{product.title} · {idea.priceRange}</p>
            </div>
            <Badge variant="outline" className="self-start sm:self-auto border-primary/30 text-primary">
              {idea.productFormat}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Generate prompt */}
      {!salesPage && !loading && (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/60 bg-card/20 py-16 text-center space-y-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <FileText className="h-7 w-7 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Generate your sales page copy</h3>
            <p className="text-sm text-muted-foreground max-w-xs">
              AI will write a complete, conversion-optimized sales page with headline, benefits, testimonials, FAQ, and CTAs.
            </p>
          </div>
          <Button onClick={generate} size="lg">
            <Sparkles className="h-4 w-4" />
            Write Sales Page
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
            <p className="font-medium text-foreground">Writing your sales copy...</p>
            <p className="text-sm text-muted-foreground mt-1">Crafting headlines, benefits, and CTAs</p>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Sales Page Results */}
      {salesPage && !loading && (
        <div className="space-y-4">
          {/* Export row */}
          <div className="flex items-center justify-between rounded-xl border border-border/50 bg-secondary/20 px-4 py-3">
            <div className="flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Sales Page Complete!</span>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={exportAll} className="gap-1.5">
                <Copy className="h-3.5 w-3.5" /> Copy All
              </Button>
              <Button size="sm" onClick={downloadHTML} className="gap-1.5">
                <Download className="h-3.5 w-3.5" /> Download HTML
              </Button>
            </div>
          </div>

          {/* Hero Section */}
          <SectionBlock title="Hero — Headline & Subheadline" icon={Star}>
            <div className="space-y-4">
              <div>
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Headline</p>
                  <CopyBtn text={salesPage.headline} />
                </div>
                <p className="text-xl font-bold text-foreground leading-snug">{salesPage.headline}</p>
              </div>
              <div>
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Subheadline</p>
                  <CopyBtn text={salesPage.subheadline} />
                </div>
                <p className="text-base text-muted-foreground">{salesPage.subheadline}</p>
              </div>
              <div>
                <div className="flex items-start justify-between gap-3 mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Hero Description</p>
                  <CopyBtn text={salesPage.heroDescription} />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{salesPage.heroDescription}</p>
              </div>
            </div>
          </SectionBlock>

          {/* Problem + Solution */}
          <div className="grid gap-4 sm:grid-cols-2">
            <SectionBlock title="The Problem" icon={HelpCircle}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span />
                <CopyBtn text={salesPage.problemStatement} />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{salesPage.problemStatement}</p>
            </SectionBlock>
            <SectionBlock title="The Solution" icon={Sparkles}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <span />
                <CopyBtn text={salesPage.solutionIntro} />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{salesPage.solutionIntro}</p>
            </SectionBlock>
          </div>

          {/* Benefits */}
          <SectionBlock title="Benefits (6)" icon={Star}>
            <div className="grid gap-3 sm:grid-cols-2">
              {salesPage.benefits.map((b, i) => (
                <div key={i} className="rounded-lg border border-border/50 bg-secondary/20 p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">{b.icon}</span>
                    <span className="text-sm font-semibold text-foreground">{b.title}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{b.description}</p>
                </div>
              ))}
            </div>
          </SectionBlock>

          {/* Social Proof */}
          <SectionBlock title="Social Proof / Testimonials" icon={Star}>
            <div className="space-y-3">
              {salesPage.socialProof.map((s, i) => (
                <div key={i} className="rounded-lg border border-border/50 bg-secondary/20 p-4">
                  <p className="text-sm text-foreground italic mb-2">&ldquo;{s.quote}&rdquo;</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground">— {s.author}</p>
                    <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 text-[10px]">{s.result}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </SectionBlock>

          {/* Offer Stack */}
          <SectionBlock title="Offer Stack" icon={Layers}>
            <div className="space-y-2">
              {salesPage.offerStack.map((o, i) => (
                <div key={i} className="flex items-center justify-between rounded-lg border border-border/50 bg-secondary/20 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                    <span className="text-sm text-foreground">{o.item}</span>
                  </div>
                  <span className="text-sm font-bold text-accent">{o.value}</span>
                </div>
              ))}
              <div className="mt-4 rounded-xl bg-primary/10 border border-primary/20 p-4 text-center">
                <p className="text-sm text-muted-foreground">Your price today</p>
                <p className="text-3xl font-extrabold text-foreground mt-1">{salesPage.price}</p>
                <p className="text-xs text-muted-foreground mt-2">{salesPage.priceJustification}</p>
              </div>
            </div>
          </SectionBlock>

          {/* Guarantee + CTA */}
          <div className="grid gap-4 sm:grid-cols-2">
            <SectionBlock title="Guarantee" icon={Shield}>
              <p className="text-sm text-muted-foreground leading-relaxed">{salesPage.guarantee}</p>
            </SectionBlock>
            <SectionBlock title="CTA & Urgency" icon={Star}>
              <div className="space-y-3">
                <div className="rounded-lg bg-primary/10 border border-primary/20 px-4 py-3 text-center">
                  <p className="font-bold text-foreground">{salesPage.callToAction}</p>
                </div>
                <p className="text-xs text-amber-400 text-center">{salesPage.urgencyText}</p>
              </div>
            </SectionBlock>
          </div>

          {/* FAQ */}
          <SectionBlock title="FAQ" icon={HelpCircle}>
            <div className="space-y-4">
              {salesPage.faq.map((f, i) => (
                <div key={i}>
                  <p className="text-sm font-semibold text-foreground mb-1">Q: {f.question}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
          </SectionBlock>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between pt-4 border-t border-border/50">
        <Button variant="outline" onClick={onBack} className="gap-2">
          <ArrowLeft className="h-4 w-4" /> Back
        </Button>
        <div className="flex gap-3">
          {salesPage && (
            <>
              <Button variant="outline" onClick={generate} className="gap-2">
                <RefreshCw className="h-4 w-4" /> Regenerate
              </Button>
              <Button onClick={downloadHTML} className="gap-2">
                <Download className="h-4 w-4" /> Download HTML
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
