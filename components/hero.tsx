"use client"

import { useLanguage } from "@/lib/language-context"
import { useParallax } from "@/hooks/use-scroll-animation"
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const { t } = useLanguage()
  const parallaxOffset = useParallax(0.3)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float"
          style={{ transform: `translateY(${parallaxOffset * 0.5}px)` }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s", transform: `translateY(${parallaxOffset * 0.3}px)` }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-64 h-64 bg-primary/10 rounded-full blur-2xl"
          style={{ animationDelay: "4s" }}
        />

        {/* Grid Pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-foreground/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium tracking-wider">{t("hero.subtitle")}</span>
        </div>

        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6">
          <span className="block animate-slide-up" style={{ animationDelay: "0.1s" }}>
            {t("hero.title1")}
          </span>
          <span
            className="block text-muted-foreground animate-slide-up"
            style={{ animationDelay: "0.2s" }}
          >
            {t("hero.title2")}
          </span>
          <span
            className="block gradient-text animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            {t("hero.title3")}
          </span>
        </h1>

        {/* Description */}
        <p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in text-pretty"
          style={{ animationDelay: "0.5s" }}
        >
          {t("hero.description")}
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.7s" }}
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all duration-300 text-background font-semibold px-8 py-6 text-lg group animate-pulse-glow"
            asChild
          >
            <a href="#services">
              {t("hero.cta1")}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-border hover:bg-foreground/5 transition-all duration-300 px-8 py-6 text-lg"
            asChild
          >
            <a href="#portfolio">{t("hero.cta2")}</a>
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in">
          <span className="text-xs tracking-widest text-muted-foreground">{t("hero.scroll")}</span>
          <ChevronDown className="w-5 h-5 text-muted-foreground animate-bounce" />
        </div>
      </div>
    </section>
  )
}
