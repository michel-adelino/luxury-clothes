"use client"

import { use, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, Check } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"
import { useCart } from "@/context/cart-context"
import { getProductById, getRelatedProducts } from "@/lib/products"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = getProductById(parseInt(id))

  if (!product) {
    notFound()
  }

  const relatedProducts = getRelatedProducts(product.id, product.category)

  return <ProductDetail product={product} relatedProducts={relatedProducts} />
}

function ProductDetail({
  product,
  relatedProducts,
}: {
  product: NonNullable<ReturnType<typeof getProductById>>
  relatedProducts: ReturnType<typeof getRelatedProducts>
}) {
  const { addItem } = useCart()
  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name)
  const [isAdded, setIsAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedColor)
    setIsAdded(true)
    setTimeout(() => setIsAdded(false), 2000)
  }

  return (
    <main>
      <Navbar />

      {/* Breadcrumb */}
      <section className="pt-28 lg:pt-32 px-6 lg:px-12">
        <nav className="flex items-center gap-2 text-xs text-muted-foreground font-sans">
          <Link href="/shop" className="hover:text-foreground transition-colors">
            Shop
          </Link>
          <span>/</span>
          <Link href={`/shop?category=${product.category}`} className="hover:text-foreground transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </section>

      {/* Product Detail */}
      <section className="px-6 lg:px-12 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Product Image */}
          <div className="relative aspect-[3/4] bg-muted overflow-hidden">
            <Image
              src={product.image}
              alt={product.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          {/* Product Info */}
          <div className="lg:py-8">
            <div className="lg:max-w-md">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
                {product.category}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
                {product.name}
              </h1>
              <p className="text-xl font-serif text-foreground mb-6">
                ${product.price.toLocaleString()}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-8 font-sans">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="mb-6">
                <p className="text-xs tracking-[0.2em] uppercase text-foreground mb-3 font-sans">
                  Color: {selectedColor}
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color.name)}
                      className={`w-8 h-8 rounded-full border-2 transition-all ${
                        selectedColor === color.name
                          ? "border-foreground scale-110"
                          : "border-transparent hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.value }}
                      aria-label={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs tracking-[0.2em] uppercase text-foreground font-sans">
                    Size
                  </p>
                  <button className="text-xs text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors font-sans">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] px-4 py-3 text-xs tracking-[0.1em] border transition-colors ${
                        selectedSize === size
                          ? "bg-foreground text-background border-foreground"
                          : "border-border text-foreground hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={`w-full py-4 text-xs tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 ${
                  isAdded
                    ? "bg-green-800 text-white"
                    : "bg-foreground text-background hover:bg-foreground/90"
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  "Add to Bag"
                )}
              </button>

              {/* Product Details */}
              <div className="mt-10 pt-8 border-t border-border">
                <h3 className="text-xs tracking-[0.2em] uppercase text-foreground mb-4 font-sans">
                  Product Details
                </h3>
                <ul className="space-y-2">
                  {product.details.map((detail, index) => (
                    <li key={index} className="text-sm text-muted-foreground font-sans">
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Shipping Info */}
              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="text-xs tracking-[0.2em] uppercase text-foreground mb-4 font-sans">
                  Shipping & Returns
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-sans">
                  Complimentary shipping on all orders. Returns accepted within 30 days of delivery for unworn items in original packaging.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="px-6 lg:px-12 py-16 lg:py-24 border-t border-border">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-foreground">You may also like</h2>
            <Link
              href="/shop"
              className="hidden md:inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
            >
              View All
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((relatedProduct) => (
              <Link key={relatedProduct.id} href={`/shop/${relatedProduct.id}`} className="group">
                <div className="relative aspect-[3/4] overflow-hidden mb-4 bg-muted">
                  <Image
                    src={relatedProduct.image}
                    alt={relatedProduct.alt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-sm lg:text-base text-foreground group-hover:text-muted-foreground transition-colors">
                    {relatedProduct.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1 font-sans">
                    ${relatedProduct.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Back to Shop */}
      <section className="px-6 lg:px-12 pb-16 lg:pb-24">
        <Link
          href="/shop"
          className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
          Back to Shop
        </Link>
      </section>

      <NewsletterSection />
      <Footer />
    </main>
  )
}
