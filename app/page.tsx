import { Navbar } from "@/components/navbar"
import { MarqueeBanner } from "@/components/marquee-banner"
import { HeroSection } from "@/components/hero-section"
import { CollectionsSection } from "@/components/collections-section"
import { EditorialSection } from "@/components/editorial-section"
import { BrandStory } from "@/components/brand-story"
import { NewsletterSection } from "@/components/newsletter-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <MarqueeBanner />
      <CollectionsSection />
      <EditorialSection />
      <BrandStory />
      <NewsletterSection />
      <Footer />
    </main>
  )
}
