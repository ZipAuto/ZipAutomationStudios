"use client"

import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Packages } from "@/components/packages"
import { Portfolio } from "@/components/portfolio"
import { Testimonials } from "@/components/testimonials"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Home() {
  return (
    <main className="relative">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Navigation */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Statistics */}
      <Stats />

      {/* About Section */}
      <About />

      {/* Services Section */}
      <Services />

      {/* Pricing Packages */}
      <Packages />

      {/* Portfolio Gallery */}
      <Portfolio />

      {/* Testimonials */}
      <Testimonials />

      {/* Call to Action */}
      <CTASection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Button */}
      <WhatsAppButton />
    </main>
  )
}
