"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { ArrowRight, SlidersHorizontal } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { products } from "@/lib/products"

const categories = ["All", "Outerwear", "Knitwear", "Tailoring", "Essentials", "Accessories"]

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [showFilters, setShowFilters] = useState(false)

  const filteredProducts = activeCategory === "All"
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <main>
      <Navbar />

      {/* Hero Banner */}
      <section className="pt-28 pb-16 lg:pt-36 lg:pb-20 px-6 lg:px-12">
        <div className="max-w-4xl">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
            The Collection
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1] text-balance">
            Shop all pieces
          </h1>
          <p className="text-sm text-muted-foreground mt-4 max-w-lg leading-relaxed font-sans">
            Discover our complete range of thoughtfully designed garments, each crafted to become a lasting part of your wardrobe.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 lg:px-12 pb-8 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="hidden md:flex items-center gap-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-xs tracking-[0.2em] uppercase transition-colors ${
                  activeCategory === category
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-foreground"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filter
          </button>
          <p className="text-xs text-muted-foreground font-sans">
            {filteredProducts.length} pieces
          </p>
        </div>

        {/* Mobile Filters */}
        {showFilters && (
          <div className="md:hidden mt-6 flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category)
                  setShowFilters(false)
                }}
                className={`px-4 py-2 text-xs tracking-[0.15em] uppercase border transition-colors ${
                  activeCategory === category
                    ? "bg-foreground text-background border-foreground"
                    : "border-border text-foreground hover:border-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Products Grid */}
      <section className="px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {filteredProducts.map((product) => (
            <Link key={product.id} href={`/shop/${product.id}`} className="group">
              <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-muted">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <div>
                <h3 className="font-serif text-sm lg:text-base text-foreground group-hover:text-muted-foreground transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1 font-sans">
                  ${product.price.toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Banner */}
      <section className="px-6 lg:px-12 py-16 lg:py-24 bg-card">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/shop-featured.jpg"
              alt="Model in curated seasonal ensemble"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="lg:max-w-md">
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 font-sans">
              New Arrivals
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.1] mb-6 text-balance">
              Spring essentials have arrived
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8 font-sans">
              Discover the latest additions to our collection, designed to transition seamlessly between seasons with effortless elegance.
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
            >
              Shop New Arrivals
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
