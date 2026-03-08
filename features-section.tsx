import { Sparkles, Tag, Package, FileText, Globe, RefreshCw, Download, Zap } from 'lucide-react'

const features = [
  { icon: Sparkles, title: 'AI Business Ideas', desc: 'Generate 4 tailored business ideas per niche. Each includes target audience, monetization model, USP, and suggested price.' },
  { icon: Tag, title: 'Brand & Domain Generator', desc: 'Get brand names, taglines, domain suggestions, brand voice, and a color palette — instantly.' },
  { icon: Package, title: 'Product Structure Builder', desc: 'AI creates a complete product outline: chapters, modules, key points, exercises, bonuses, and transformation promise.' },
  { icon: FileText, title: 'Sales Page Copywriter', desc: 'Full conversion-optimized sales copy: headline, problem, benefits, social proof, offer stack, FAQ, and CTAs.' },
  { icon: Globe, title: 'Public Idea Gallery', desc: 'Publish ideas to a community gallery. Others can vote and remix ideas with AI — creating a viral discovery loop.' },
  { icon: RefreshCw, title: 'AI Remix Engine', desc: 'Any gallery idea can be remixed by AI to generate a new variation — different audience, format, or business model.' },
  { icon: Download, title: 'Export Everything', desc: 'Copy any section to clipboard or download your full sales page as a ready-to-publish HTML file.' },
  { icon: Zap, title: 'Seconds, Not Hours', desc: 'Each AI generation takes under 15 seconds. Go from zero to complete business concept in under 10 minutes.' },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Everything to{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              launch a digital business
            </span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Not just ideas — a complete AI system that builds the entire business for you.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group rounded-2xl border border-border/50 bg-card/50 p-6 transition-all hover:border-primary/30 hover:bg-card/80">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
