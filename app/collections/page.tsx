import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

const collections = [
  {
    id: 1,
    title: "Essentials",
    subtitle: "The Foundation",
    description: "Timeless wardrobe staples crafted from premium materials. Pieces designed to be worn daily and loved for years.",
    pieces: 12,
    image: "/images/collection-essentials.jpg",
    alt: "Minimalist arrangement of essential garments",
  },
  {
    id: 2,
    title: "Tailoring",
    subtitle: "Structured Elegance",
    description: "Impeccably cut blazers, trousers, and suiting pieces that bring refined sophistication to any occasion.",
    pieces: 8,
    image: "/images/collection-tailoring.jpg",
    alt: "Tailored blazer detail showing expert craftsmanship",
  },
  {
    id: 3,
    title: "Knitwear",
    subtitle: "Warmth Refined",
    description: "Luxurious cashmere and merino pieces that wrap you in comfort while maintaining effortless style.",
    pieces: 10,
    image: "/images/collection-knitwear.jpg",
    alt: "Textured knitwear in warm neutral tones",
  },
  {
    id: 4,
    title: "Outerwear",
    subtitle: "Shelter in Style",
    description: "Coats and jackets designed to protect against the elements while making a quiet statement.",
    pieces: 6,
    image: "/images/collection-outerwear.jpg",
    alt: "Elegant overcoat draped over architectural element",
  },
]

const seasonal = [
  {
    id: 1,
    title: "Spring / Summer 2026",
    description: "Light layers and breathable fabrics for the warmer months ahead.",
    image: "/images/seasonal-ss26.jpg",
    alt: "Airy linen pieces in sun-drenched setting",
  },
  {
    id: 2,
    title: "Autumn / Winter 2025",
    description: "Rich textures and layered silhouettes for the colder season.",
    image: "/images/seasonal-aw25.jpg",
    alt: "Cozy knits and structured outerwear",
  },
]

export default function CollectionsPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-12">
        <div className="max-w-4xl">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
            Curated Selections
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] text-balance">
            Collections
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-lg leading-relaxed font-sans">
            Explore our thoughtfully curated collections, each designed around a distinct purpose and aesthetic to build the perfect wardrobe.
          </p>
        </div>
      </section>

      {/* Main Collections */}
      <section className="px-6 lg:px-12 pb-24 lg:pb-32">
        <div className="space-y-16 lg:space-y-24">
          {collections.map((collection, index) => (
            <Link
              key={collection.id}
              href="#"
              className="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
            >
              <div className={`relative aspect-[4/5] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <Image
                  src={collection.image}
                  alt={collection.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className={`lg:max-w-md ${index % 2 === 1 ? 'lg:order-1 lg:ml-auto' : ''}`}>
                <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
                  {collection.subtitle}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] mb-4">
                  {collection.title}
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6 font-sans">
                  {collection.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 group-hover:border-foreground transition-colors">
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="text-xs text-muted-foreground font-sans">
                    {collection.pieces} Pieces
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Seasonal Collections */}
      <section className="px-6 lg:px-12 py-24 lg:py-32 bg-card">
        <div className="mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
            Seasonal
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1] text-balance">
            Shop by season
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {seasonal.map((season) => (
            <Link key={season.id} href="#" className="group">
              <div className="relative aspect-[16/10] overflow-hidden mb-6">
                <Image
                  src={season.image}
                  alt={season.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <h3 className="font-serif text-xl lg:text-2xl text-foreground mb-2">
                {season.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-sans">
                {season.description}
              </p>
              <span className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 group-hover:border-foreground transition-colors">
                Shop Now
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Lookbook CTA */}
      <section className="relative min-h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <Image
            src="/images/lookbook-cta.jpg"
            alt="Editorial fashion photography showcasing the collection"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-foreground/30" />
        </div>

        <div className="relative z-10 w-full px-6 lg:px-12">
          <div className="max-w-xl">
            <p className="text-xs tracking-[0.3em] uppercase text-background/70 mb-4 font-sans">
              The Lookbook
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-background leading-[1] mb-6 text-balance">
              See the collection in motion
            </h2>
            <p className="text-sm text-background/70 max-w-md mb-8 leading-relaxed font-sans">
              Explore our latest editorial featuring the Spring/Summer collection styled in unexpected ways.
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-background border-b border-background/40 pb-1 hover:border-background transition-colors group"
            >
              View Lookbook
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
