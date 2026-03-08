import { Sparkles, Tag, Package, FileText } from 'lucide-react'

const steps = [
  { icon: Sparkles, num: '01', title: 'Generate Business Ideas', desc: 'Enter any niche or topic. AI instantly generates 4 profitable digital business ideas with full breakdowns — target audience, monetization, USP, and price range.' },
  { icon: Tag, num: '02', title: 'Build Your Brand', desc: 'Pick an idea and generate a complete brand kit: 5 name options with rationale, 5 taglines, domain suggestions, color palette, and brand voice guidelines.' },
  { icon: Package, num: '03', title: 'Create Your Product', desc: 'AI builds a complete digital product structure — chapters, modules, key points, exercises, bonuses, and your transformation promise. Works for SaaS, ebooks, courses, and more.' },
  { icon: FileText, num: '04', title: 'Generate Your Sales Page', desc: 'Get a conversion-optimized sales page with headline, problem/solution, 6 benefits, testimonials, offer stack, FAQ, and CTAs — plus a downloadable HTML file.' },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Zero to business in{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">4 steps</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">A complete workflow from niche to launch-ready business.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, num, title, desc }) => (
            <div key={num} className="relative rounded-2xl border border-border/50 bg-card/50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <span className="text-3xl font-black text-border">{num}</span>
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
