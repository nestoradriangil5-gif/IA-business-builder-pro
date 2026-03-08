import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Check, Sparkles } from 'lucide-react'

const plans = [
  {
    name: 'Starter', price: '$0', period: '', desc: 'Try the full workflow',
    features: ['3 business idea generations', '1 brand kit', '1 product structure', '1 sales page', 'Gallery access & voting', 'HTML export'],
    cta: 'Start for Free', href: '/builder', highlight: false,
  },
  {
    name: 'Builder', price: '$29', period: '/month', desc: 'For serious entrepreneurs',
    features: ['Unlimited generations', 'Unlimited brand kits', 'Unlimited product structures', 'Unlimited sales pages', 'Publish to gallery', 'AI remix engine', 'Priority AI speed', 'Email support'],
    cta: 'Start Building', href: '/builder', highlight: true,
  },
  {
    name: 'Agency', price: '$99', period: '/month', desc: 'For teams & freelancers',
    features: ['Everything in Builder', '5 team seats', 'Client workspaces', 'White-label exports', 'API access', 'Priority support', 'Custom brand guidelines', 'Bulk generation'],
    cta: 'Contact Us', href: '/builder', highlight: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Simple{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">pricing</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">Start free. Upgrade when you need more generations.</p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`relative rounded-2xl border p-8 ${plan.highlight ? 'border-primary/50 bg-gradient-to-br from-primary/10 to-card shadow-xl shadow-primary/10' : 'border-border/50 bg-card/50'}`}>
              {plan.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </span>
                </div>
              )}
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                {plan.period && <span className="text-muted-foreground">{plan.period}</span>}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{plan.desc}</p>
              <ul className="mt-6 mb-8 space-y-3">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant={plan.highlight ? 'default' : 'outline'} className="w-full">
                <Link href={plan.href}>{plan.cta}</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
