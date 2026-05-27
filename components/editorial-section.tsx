import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function EditorialSection() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32 bg-secondary">
      <div className="text-center mb-16">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3 font-sans">
          Editorial
        </p>
        <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground text-balance">
          The Lookbook
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        <Link href="#" className="group relative aspect-[3/4] overflow-hidden col-span-1">
          <Image
            src="/images/lookbook-1.jpg"
            alt="Model in draped silk blouse against plaster wall"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
        </Link>

        <Link href="#" className="group relative aspect-[3/4] overflow-hidden col-span-1 lg:translate-y-12">
          <Image
            src="/images/lookbook-2.jpg"
            alt="Model in camel coat walking through sunlit corridor"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
        </Link>

        <Link href="#" className="group relative aspect-[3/4] overflow-hidden col-span-1">
          <Image
            src="/images/lookbook-3.jpg"
            alt="Model in charcoal knit sweater on modernist chair"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
        </Link>

        <Link href="#" className="group relative aspect-[3/4] overflow-hidden col-span-1 lg:translate-y-12">
          <Image
            src="/images/lookbook-4.jpg"
            alt="Close-up of leather bag and tailored sleeve"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
        </Link>
      </div>

      <div className="text-center mt-16 lg:mt-28">
        <Link
          href="#"
          className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
        >
          View Full Lookbook
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  )
}
