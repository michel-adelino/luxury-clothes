"use client"

import Image from "next/image"
import Link from "next/link"
import { X, Minus, Plus, ArrowRight } from "lucide-react"
import { useCart } from "@/context/cart-context"

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, itemCount, total } = useCart()

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-50"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background z-50 shadow-xl flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-serif text-lg text-foreground">Shopping Bag ({itemCount})</h2>
          <button
            onClick={closeCart}
            className="text-foreground hover:text-muted-foreground transition-colors"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full px-6 text-center">
              <p className="text-muted-foreground text-sm mb-6 font-sans">Your bag is empty</p>
              <Link
                href="/shop"
                onClick={closeCart}
                className="inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-foreground border-b border-border pb-1 hover:border-foreground transition-colors group"
              >
                Continue Shopping
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ) : (
            <div className="px-6 py-6 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.color}`}
                  className="flex gap-4"
                >
                  <Link
                    href={`/shop/${item.product.id}`}
                    onClick={closeCart}
                    className="relative w-24 h-32 flex-shrink-0 bg-muted overflow-hidden"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.alt}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </Link>
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link
                          href={`/shop/${item.product.id}`}
                          onClick={closeCart}
                          className="font-serif text-sm text-foreground hover:text-muted-foreground transition-colors"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-muted-foreground mt-1 font-sans">
                          {item.size} / {item.color}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.product.id, item.size, item.color)}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                        aria-label="Remove item"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-border">
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                          className="p-2 text-foreground hover:text-muted-foreground transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-xs font-sans w-4 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                          className="p-2 text-foreground hover:text-muted-foreground transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="text-sm text-foreground font-sans">
                        ${(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-border px-6 py-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs tracking-[0.2em] uppercase text-muted-foreground font-sans">Subtotal</span>
              <span className="text-lg font-serif text-foreground">${total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-muted-foreground font-sans">
              Shipping and taxes calculated at checkout
            </p>
            <button className="w-full bg-foreground text-background py-4 text-xs tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors">
              Checkout
            </button>
            <button
              onClick={closeCart}
              className="w-full text-center text-xs tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}
