import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

const values = [
  {
    title: "Quality First",
    description: "Every garment begins with the finest materials, sourced from heritage mills known for their uncompromising standards.",
  },
  {
    title: "Timeless Design",
    description: "We create pieces meant to transcend seasons, designed with enduring style rather than passing trends.",
  },
  {
    title: "Mindful Production",
    description: "Small-batch manufacturing ensures attention to detail and reduces waste, honoring both craft and environment.",
  },
  {
    title: "Lasting Value",
    description: "True luxury is measured in years of wear. Our garments are built to become long-term wardrobe companions.",
  },
]

const timeline = [
  { year: "2018", event: "Founded in Paris with a vision for quiet luxury" },
  { year: "2019", event: "First collection launched with 12 essential pieces" },
  { year: "2021", event: "Opened atelier in Milan for tailoring production" },
  { year: "2023", event: "Introduced sustainable cashmere program" },
  { year: "2025", event: "Expanded to global shipping from our London flagship" },
]

export default function AboutPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end pb-16 lg:pb-24">
        <div className="absolute inset-0">
          <Image
            src="/images/about-hero.jpg"
            alt="Artisan hands working on fine tailoring"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/25" />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs tracking-[0.3em] uppercase text-background/70 mb-4 font-sans">
              Our Story
            </p>
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-background leading-[0.95] text-balance">
              Rooted in craft, shaped by intention
            </h1>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-sans">
              The Beginning
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-[1.1] text-balance">
              A commitment to understated excellence
            </h2>
          </div>
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">
              MAISON was born from a simple belief: that true luxury whispers rather than shouts. In a world of excess, we sought to create garments that speak through their quality, their fit, their ability to make the wearer feel quietly confident.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">
              Founded in Paris in 2018, our atelier brings together artisans who share our reverence for craft. Each piece passes through hands that understand the difference a perfectly placed seam or a precisely cut collar can make.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed font-sans">
              We source only the finest natural materials from heritage mills across Italy, Japan, and Scotland, ensuring every thread tells a story of quality and care.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 lg:px-12 py-24 lg:py-32 bg-card">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1] text-balance">
            What guides us
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {values.map((value) => (
            <div key={value.title} className="border-t border-border pt-6">
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-3">
                {value.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about-craft.jpg"
              alt="Close-up of hand-stitching on premium fabric"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:max-w-md">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-sans">
              The Craft
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] mb-6 text-balance">
              Made by hand, built to last
            </h2>
            <div className="space-y-4 mb-8">
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                Our garments are produced in small batches, allowing for the attention to detail that mass production cannot achieve. From the initial pattern to the final press, each step is executed with precision.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                We work with a select group of ateliers across Europe, each chosen for their specific expertise. Our blazers come from Milan, our knitwear from Scotland, our shirts from Portugal.
              </p>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
            >
              Explore Our Process
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 lg:px-12 py-24 lg:py-32 bg-card">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
              Our Journey
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1] text-balance">
              Milestones
            </h2>
          </div>

          <div className="space-y-8">
            {timeline.map((item, index) => (
              <div key={item.year} className="flex gap-8 items-start">
                <span className="font-serif text-2xl lg:text-3xl text-foreground w-20 flex-shrink-0">
                  {item.year}
                </span>
                <p className="text-sm text-muted-foreground leading-relaxed pt-2 font-sans border-t border-border flex-1">
                  {item.event}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="px-6 lg:px-12 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="lg:order-2 relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/about-sustainability.jpg"
              alt="Natural fibers and sustainable materials"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="lg:order-1 lg:max-w-md">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-sans">
              Responsibility
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] mb-6 text-balance">
              Mindful luxury
            </h2>
            <div className="space-y-4 mb-8">
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                Sustainability is not a trend for us; it is a fundamental principle. By creating garments meant to last for years, we inherently reduce the cycle of consumption.
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                Our packaging uses only recycled and recyclable materials. We offset the carbon footprint of every shipment. And we are committed to full supply chain transparency.
              </p>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
            >
              Our Commitments
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
