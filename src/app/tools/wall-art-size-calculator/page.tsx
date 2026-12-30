import type { Metadata } from 'next'
import Link from 'next/link'
import SiteHeader from '@/components/SiteHeader'
import SiteFooter from '@/components/SiteFooter'
import CtaSection from '@/components/CtaSection'
import FadeUpObserver from '@/components/FadeUpObserver'
import WallArtCalculator from '@/components/widgets/WallArtCalculator'

const SITE_URL = 'https://mockupwall.com'
const url = `${SITE_URL}/tools/wall-art-size-calculator/`
const title = 'Wall Art Size Calculator – Width and Hanging Height'
const description =
  'Enter the width of your sofa, bed or wall and get the right size for your art, the size of each frame in a set, the gap between them and the hanging height.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url },
}

const faqs = [
  { q: 'What size art should go over a sofa?', a: 'About two-thirds to three-quarters of the sofa’s width. For a 200 cm (79 in) sofa that’s roughly 133–150 cm (52–59 in), as one piece or as a group measured from edge to edge.' },
  { q: 'How high should the art hang?', a: 'On an empty wall, put its center about 145–152 cm (57–60 in) from the floor. Over furniture, leave roughly 15–25 cm (6–10 in) between the furniture and the bottom of the frame.' },
  { q: 'Do I measure with or without the frame?', a: 'With the frame and the mat. The eye reads the outer edge, so that’s the width that has to fit the furniture.' },
  { q: 'What if my art is smaller than the result?', a: 'Add a wider mat, choose a larger frame, or hang two or three pieces as a group with 5–8 cm between them.' },
]
const schemas = [
  { '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Wall Art Size Calculator', url, description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' } },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'MockupWall', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Wall Art Size Calculator', item: url },
  ] },
]
const links = [
  ['/blog/what-size-should-wall-art-be/', 'What Size Should Wall Art Be?'],
  ['/blog/gallery-wall-spacing-and-hanging-guide/', 'Gallery Wall Spacing Guide'],
  ['/tools/room-visualizer/', 'Room Art Visualizer'],
  ['/tools/gallery-wall-designer/', 'Gallery Wall Designer'],
]

export default function WallArtSizeCalculatorPage() {
  return (
    <main className="overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }} />
      <FadeUpObserver />
      <SiteHeader />
      <article className="pt-[160px] pb-[80px]">
        <div className="container max-w-[760px]">
          <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] mb-6">Wall Art Size Calculator</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Art looks right over furniture when it spans about two-thirds to three-quarters of the width below it.
            Enter your measurements to get the size, the gaps and the hanging height.
          </p>
          <WallArtCalculator />
          <div className="space-y-6 mt-12 text-lg text-muted-foreground leading-relaxed">
            <h2 className="text-[clamp(1.4rem,2.5vw,1.9rem)] text-foreground">How it works</h2>
            <p>
              The width range comes from the usual two-thirds rule. For an empty wall the calculator uses 60 to 75
              percent of the wall, so the art fills the space without touching the edges. For several pieces it takes
              out a 6 cm gap between each pair and divides what’s left.
            </p>
            <p>
              These are starting points, not laws. A single oversized piece can be wider, and a tall narrow print can be
              smaller if the wall is narrow too. When you’re between two sizes, the larger one is usually the better bet.
            </p>
            <h2 className="text-[clamp(1.4rem,2.5vw,1.9rem)] text-foreground">Then check it on your own wall</h2>
            <p>
              A number tells you what should fit. A picture tells you whether you like it. In MockupWall you upload a
              photo of your wall, enter the real size of the art and see it at that scale, framed, before you order or
              drill.
            </p>
          </div>
          <div className="mt-14 pt-10 border-t border-border">
            <h2 className="text-xl mb-6">Frequently Asked Questions</h2>
            <div className="space-y-7">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="text-base normal-case tracking-normal font-sans font-semibold text-foreground mb-2">{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-14 pt-10 border-t border-border">
            <h2 className="text-xl mb-6">Related Pages</h2>
            <div className="flex gap-4 flex-wrap">
              {links.map(([href, label]) => (
                <Link key={href} href={href} className="px-5 py-2.5 rounded-full border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors duration-200">
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
      <CtaSection />
      <SiteFooter />
    </main>
  )
}
