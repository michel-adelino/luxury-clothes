"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, ShoppingBag } from "lucide-react"
import { useCart } from "@/context/cart-context"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { itemCount, openCart } = useCart()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md">
      <nav className="flex items-center justify-between px-6 py-5 lg:px-12">
        <div className="flex items-center gap-8">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="hidden lg:flex items-center gap-8">
            <Link href="/shop" className="text-xs tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors">
              Shop
            </Link>
            <Link href="/collections" className="text-xs tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors">
              Collections
            </Link>
            <Link href="/about" className="text-xs tracking-[0.2em] uppercase text-foreground hover:text-muted-foreground transition-colors">
              About
            </Link>
          </div>
        </div>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2">
          <span className="font-serif text-2xl tracking-[0.15em] text-foreground">MAISON</span>
        </Link>

        <div className="flex items-center gap-6">
          <button aria-label="Search" className="text-foreground hover:text-muted-foreground transition-colors">
            <Search className="h-4 w-4" />
          </button>
          <button
            onClick={openCart}
            className="relative text-foreground hover:text-muted-foreground transition-colors"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="absolute -top-1.5 -right-1.5 h-3.5 w-3.5 rounded-full bg-foreground text-background text-[9px] flex items-center justify-center font-sans">
              {itemCount}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden bg-background border-t border-border px-6 py-8">
          <div className="flex flex-col gap-6">
            <Link href="/shop" className="text-sm tracking-[0.2em] uppercase text-foreground" onClick={() => setIsOpen(false)}>
              Shop
            </Link>
            <Link href="/collections" className="text-sm tracking-[0.2em] uppercase text-foreground" onClick={() => setIsOpen(false)}>
              Collections
            </Link>
            <Link href="/about" className="text-sm tracking-[0.2em] uppercase text-foreground" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="#" className="text-sm tracking-[0.2em] uppercase text-foreground" onClick={() => setIsOpen(false)}>
              Journal
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
