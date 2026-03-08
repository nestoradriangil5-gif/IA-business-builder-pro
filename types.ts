export interface BusinessIdea {
  id: string
  name: string
  description: string
  targetAudience: string
  monetizationModel: string
  productFormat: string
  uniqueSellingProposition: string
  priceRange: string
  niche: string
  createdAt: string
}

export interface BrandKit {
  brandNames: { name: string; rationale: string }[]
  taglines: string[]
  domains: { domain: string }[]
  colorPalette: string[]
  brandVoice: string
}

export interface ProductStructure {
  title: string
  subtitle: string
  transformationPromise: string
  format: string
  totalLength: string
  chapters: {
    number: number
    title: string
    description: string
    keyPoints: string[]
    exercise?: string
  }[]
  bonuses: { title: string; description: string; value: string }[]
  targetOutcome: string
}

export interface SalesPage {
  headline: string
  subheadline: string
  heroDescription: string
  problemStatement: string
  solutionIntro: string
  benefits: { title: string; description: string; icon: string }[]
  socialProof: { quote: string; author: string; result: string }[]
  offerStack: { item: string; value: string }[]
  price: string
  priceJustification: string
  guarantee: string
  faq: { question: string; answer: string }[]
  callToAction: string
  urgencyText: string
}

export interface GalleryIdea {
  id: string
  title: string
  description: string
  niche: string
  productFormat: string
  priceRange: string
  votes: number
  publishedAt: string
  author: string
  tags: string[]
}
