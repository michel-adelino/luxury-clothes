import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function BrandStory() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="/images/brand-story.jpg"
            alt="Artisan workshop with luxurious fabrics and natural light"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div className="lg:max-w-md">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-sans">
            Our Story
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] mb-6 text-balance">
            Rooted in craft, shaped by intention
          </h2>
          <div className="space-y-4 mb-8">
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">
              Founded on the belief that true luxury lives in the details, MAISON creates garments
              that honor traditional craftsmanship while embracing modern sensibility. Each piece is
              thoughtfully designed to transcend seasons and trends.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">
              We source only the finest natural materials from heritage mills across Italy, Japan,
              and Scotland, ensuring every thread tells a story of quality and care.
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
          >
            Learn Our Story
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  )
}
