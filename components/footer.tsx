import Link from "next/link"

const footerLinks = {
  Shop: ["New Arrivals", "Essentials", "Tailoring", "Knitwear", "Accessories"],
  About: ["Our Story", "Craftsmanship", "Sustainability", "Careers"],
  Help: ["Contact Us", "Shipping & Returns", "Size Guide", "Care Instructions"],
}

export function Footer() {
  return (
    <footer className="px-6 lg:px-12 py-16 lg:py-24 border-t border-border">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-16">
        <div className="col-span-2 md:col-span-1">
          <Link href="#" className="font-serif text-xl tracking-[0.15em] text-foreground">
            MAISON
          </Link>
          <p className="text-xs text-muted-foreground leading-relaxed mt-4 max-w-xs font-sans">
            Timeless silhouettes for the modern wardrobe. Crafted with intention,
            designed to endure.
          </p>
        </div>

        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <p className="text-xs tracking-[0.2em] uppercase text-foreground mb-4 font-sans">
              {category}
            </p>
            <ul className="flex flex-col gap-2.5">
              {links.map((link) => (
                <li key={link}>
                  <Link
                    href="#"
                    className="text-xs text-muted-foreground hover:text-foreground transition-colors font-sans"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between pt-8 border-t border-border gap-4">
        <p className="text-[10px] tracking-[0.15em] text-muted-foreground font-sans">
          &copy; 2026 MAISON. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          <Link href="#" className="text-[10px] tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-sans">
            Privacy
          </Link>
          <Link href="#" className="text-[10px] tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-sans">
            Terms
          </Link>
          <Link href="#" className="text-[10px] tracking-[0.15em] text-muted-foreground hover:text-foreground transition-colors font-sans">
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  )
}
