"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")

  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32 bg-foreground">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-background/50 mb-4 font-sans">
          Stay Connected
        </p>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-background leading-[1.1] mb-4 text-balance">
          Join the Maison
        </h2>
        <p className="text-sm text-background/60 max-w-md mx-auto mb-10 leading-relaxed font-sans">
          Receive early access to new collections, exclusive invitations, and stories from our atelier.
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setEmail("")
          }}
          className="flex flex-col sm:flex-row items-stretch gap-3 max-w-md mx-auto"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="flex-1 bg-transparent border border-background/20 px-4 py-3 text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-background/50 transition-colors font-sans"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-background text-foreground px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-background/90 transition-colors font-sans"
          >
            Subscribe
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>
    </section>
  )
}
