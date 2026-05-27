"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    title: "Essentials",
    subtitle: "12 Pieces",
    image: "/images/collection-1.jpg",
    alt: "Cashmere sweater and tailored trousers on marble surface",
  },
  {
    title: "Tailoring",
    subtitle: "8 Pieces",
    image: "/images/collection-2.jpg",
    alt: "Model in structured black blazer in modern gallery",
  },
  {
    title: "Knitwear",
    subtitle: "10 Pieces",
    image: "/images/collection-3.jpg",
    alt: "Luxurious knit textiles in natural tones",
  },
]

export function CollectionsSection() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
            Collections
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] text-balance">
            Curated for the
            <br />
            modern wardrobe
          </h2>
        </div>
        <Link
          href="#"
          className="mt-6 md:mt-0 inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
        >
          View All
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
        {collections.map((collection) => (
          <Link key={collection.title} href="#" className="group">
            <div className="relative aspect-[3/4] overflow-hidden mb-4">
              <Image
                src={collection.image}
                alt={collection.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-lg text-foreground">{collection.title}</h3>
                <p className="text-xs tracking-[0.15em] text-muted-foreground mt-0.5 font-sans">
                  {collection.subtitle}
                </p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
