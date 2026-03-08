import { NextResponse } from 'next/server'
import { callClaude, parseJSON } from '@/lib/ai'
import { SalesPage, BusinessIdea, ProductStructure } from '@/lib/types'

export async function POST(request: Request) {
  try {
    const { idea, brandName, product }: { idea: BusinessIdea; brandName: string; product: ProductStructure } = await request.json()

    if (!idea || !product) {
      return NextResponse.json({ error: 'Idea and product are required' }, { status: 400 })
    }

    const prompt = `You are a world-class direct response copywriter who has written sales pages generating millions in revenue. Write a complete, high-converting sales page for:

Brand: ${brandName || idea.name}
Product: ${product.title}
Subtitle: ${product.subtitle}
Transformation Promise: ${product.transformationPromise}
Target Audience: ${idea.targetAudience}
Price: ${idea.priceRange}
Format: ${idea.productFormat}

Return ONLY valid JSON (no markdown):
{
  "headline": "The most compelling, benefit-focused headline possible - must stop the scroll",
  "subheadline": "Expand on the headline, name the target audience, and hint at the mechanism",
  "heroDescription": "2-3 sentences painting the vision of life AFTER using the product",
  "problemStatement": "3-4 sentences agitating the pain the target audience feels daily. Be specific, not generic.",
  "solutionIntro": "2-3 sentences introducing the product as THE solution. Build curiosity and credibility.",
  "benefits": [
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"},
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"},
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"},
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"},
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"},
    {"title": "Benefit title", "description": "Specific, outcome-focused description of this benefit", "icon": "emoji"}
  ],
  "socialProof": [
    {"quote": "Specific result testimonial with real numbers", "author": "First Name L., Job Title", "result": "Key outcome metric"},
    {"quote": "Specific result testimonial with real numbers", "author": "First Name L., Job Title", "result": "Key outcome metric"},
    {"quote": "Specific result testimonial with real numbers", "author": "First Name L., Job Title", "result": "Key outcome metric"}
  ],
  "offerStack": [
    {"item": "Main product name", "value": "dollar value"},
    {"item": "Bonus 1 name", "value": "dollar value"},
    {"item": "Bonus 2 name", "value": "dollar value"},
    {"item": "Bonus 3 name", "value": "dollar value"}
  ],
  "price": "${idea.priceRange}",
  "priceJustification": "1-2 sentences making the price feel like a no-brainer investment vs the cost of NOT buying",
  "guarantee": "A strong, specific satisfaction guarantee that reduces risk",
  "faq": [
    {"question": "Most common objection phrased as a question", "answer": "Honest, benefit-focused answer"},
    {"question": "Common question about results", "answer": "Specific, believable answer"},
    {"question": "Question about format or access", "answer": "Clear, reassuring answer"},
    {"question": "Question about who this is for", "answer": "Answer that qualifies and disqualifies appropriately"}
  ],
  "callToAction": "The main CTA button text - action-oriented and specific",
  "urgencyText": "A legitimate reason to act now (not fake countdown timers)"
}`

    const raw = await callClaude(prompt, 3500)
    const salesPage = parseJSON<SalesPage>(raw)

    return NextResponse.json({ success: true, salesPage })
  } catch (error) {
    console.error('Sales page generation error:', error)
    return NextResponse.json(
      { error: 'Failed to generate sales page. Please try again.' },
      { status: 500 }
    )
  }
}
