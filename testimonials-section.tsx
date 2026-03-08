const testimonials = [
  { name: 'Marcus T.', role: 'Indie Hacker', quote: 'I went from a vague idea about fitness apps to having a complete business plan, brand name, product outline, and sales page in under 20 minutes. Absolutely wild what this tool does.', result: 'Launched his SaaS in 6 weeks' },
  { name: 'Sarah K.', role: 'Digital Creator', quote: 'The sales page copy alone saves me $2,000 in copywriting fees. I used to spend weeks writing this stuff. Now I generate it, tweak 10%, and publish.', result: '$8K in first month sales' },
  { name: 'Priya M.', role: 'Course Creator', quote: 'The product structure builder is insane. It gave me a 7-module course outline with exercises and bonuses that I would have taken weeks to figure out myself. Genuinely impressed.', result: '500+ course enrollments' },
  { name: 'Alex J.', role: 'Entrepreneur', quote: "I've tried other AI tools but this is the only one that takes you through the WHOLE business creation process — idea to brand to product to sales. It's a complete system.", result: '3 digital products launched' },
  { name: 'Emma R.', role: 'Freelancer', quote: 'The idea gallery alone is worth it. I found 3 ideas I wanted to build, remixed them with AI, and now have a whole pipeline of products to launch.', result: 'Building her first SaaS' },
  { name: 'David L.', role: 'Agency Owner', quote: 'We use this for client work. Takes the brief, generates ideas, we pick the best one, generate everything else, and present to the client in one session. Hours of work done in minutes.', result: '15 client projects delivered' },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground md:text-4xl">
            Builders love{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">AI Business Builder</span>
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map(({ name, role, quote, result }) => (
            <div key={name} className="rounded-2xl border border-border/50 bg-card/50 p-6">
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{name}</p>
                    <p className="text-xs text-muted-foreground">{role}</p>
                  </div>
                </div>
                <span className="rounded-full bg-accent/10 border border-accent/20 px-2 py-1 text-[10px] font-medium text-accent">{result}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
