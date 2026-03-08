import { GalleryIdea } from './types'

export const galleryStore: GalleryIdea[] = [
  {
    id: 'idea-001',
    title: 'AI Meal Planner para Atletas Keto',
    description: 'Plataforma SaaS que genera planes de comida keto personalizados para atletas de CrossFit y resistencia, considerando intensidad de entrenamiento, macros y recuperación.',
    niche: 'fitness & nutrición',
    productFormat: 'SaaS',
    priceRange: '$29/mes',
    votes: 247,
    publishedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    author: 'Sarah K.',
    tags: ['fitness', 'keto', 'AI', 'salud'],
  },
  {
    id: 'idea-002',
    title: 'Constructor de Contratos para Freelancers',
    description: 'Herramienta que ayuda a freelancers a generar contratos legales, propuestas y documentos de alcance en minutos. La IA adapta el lenguaje al tipo de servicio.',
    niche: 'freelancing',
    productFormat: 'SaaS',
    priceRange: '$19/mes',
    votes: 189,
    publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    author: 'Marcus T.',
    tags: ['freelance', 'legal', 'productividad'],
  },
  {
    id: 'idea-003',
    title: 'Masterclass de Entrenamiento Canino',
    description: 'Curso online completo de adiestramiento de perros con refuerzo positivo. Cubre cachorros hasta perros mayores, con videos, guías imprimibles y comunidad privada.',
    niche: 'mascotas',
    productFormat: 'Curso Online',
    priceRange: '$197 único',
    votes: 156,
    publishedAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    author: 'Emma R.',
    tags: ['perros', 'entrenamiento', 'mascotas'],
  },
  {
    id: 'idea-004',
    title: 'Guía de Finanzas para Gen Z',
    description: 'Ebook diseñado para 18-25 años cubriendo presupuesto, crédito, inversión de los primeros $1,000 y cómo evitar trampas de deuda estudiantil.',
    niche: 'finanzas personales',
    productFormat: 'Ebook',
    priceRange: '$27 único',
    votes: 98,
    publishedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
    author: 'Alex J.',
    tags: ['finanzas', 'Gen Z', 'inversión'],
  },
]

export function getGalleryIdeas(): GalleryIdea[] {
  return [...galleryStore].sort((a, b) => b.votes - a.votes)
}

export function addGalleryIdea(idea: GalleryIdea): void {
  galleryStore.unshift(idea)
}

export function voteForIdea(id: string): GalleryIdea | null {
  const idea = galleryStore.find(i => i.id === id)
  if (idea) { idea.votes += 1; return idea }
  return null
}

export function getIdeaById(id: string): GalleryIdea | null {
  return galleryStore.find(i => i.id === id) || null
}
