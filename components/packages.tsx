"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Check, Star, Zap, Building2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Packages() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  const packages = [
    {
      key: "basic",
      icon: Star,
      name: t("packages.basic.name"),
      price: t("packages.basic.price"),
      period: t("packages.basic.period"),
      description: t("packages.basic.description"),
      features: [
        t("packages.basic.feature1"),
        t("packages.basic.feature2"),
        t("packages.basic.feature3"),
        t("packages.basic.feature4"),
        t("packages.basic.feature5"),
        t("packages.basic.feature6"),
      ],
      popular: false,
      gradient: "from-muted to-muted",
    },
    {
      key: "pro",
      icon: Zap,
      name: t("packages.pro.name"),
      price: t("packages.pro.price"),
      period: t("packages.pro.period"),
      description: t("packages.pro.description"),
      features: [
        t("packages.pro.feature1"),
        t("packages.pro.feature2"),
        t("packages.pro.feature3"),
        t("packages.pro.feature4"),
        t("packages.pro.feature5"),
        t("packages.pro.feature6"),
      ],
      popular: true,
      gradient: "from-primary to-accent",
    },
    {
      key: "enterprise",
      icon: Building2,
      name: t("packages.enterprise.name"),
      price: t("packages.enterprise.price"),
      period: t("packages.enterprise.period"),
      description: t("packages.enterprise.description"),
      features: [
        t("packages.enterprise.feature1"),
        t("packages.enterprise.feature2"),
        t("packages.enterprise.feature3"),
        t("packages.enterprise.feature4"),
        t("packages.enterprise.feature5"),
        t("packages.enterprise.feature6"),
      ],
      popular: false,
      gradient: "from-accent to-primary",
    },
  ]

  return (
    <section id="packages" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-accent/5 to-transparent" />

      <div ref={ref} className="container mx-auto px-4 md:px-6 relative">
        {/* Header */}
        <div
          className="text-center max-w-3xl mx-auto mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          <span className="text-sm tracking-widest text-primary font-medium">
            {t("packages.subtitle")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">{t("packages.title")}</h2>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon
            return (
              <div
                key={pkg.key}
                className={`relative glass rounded-3xl p-8 flex flex-col transition-all duration-500 ${
                  pkg.popular
                    ? "ring-2 ring-primary scale-105 lg:scale-110 z-10"
                    : "hover:scale-105"
                }`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible
                    ? pkg.popular
                      ? "translateY(-10px)"
                      : "translateY(0)"
                    : "translateY(40px)",
                  transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
                }}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-gradient-to-r from-primary to-accent text-background text-xs font-bold px-4 py-1.5 rounded-full">
                      {t("packages.popular")}
                    </div>
                  </div>
                )}

                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${pkg.gradient} flex items-center justify-center`}
                  >
                    <Icon className="w-6 h-6 text-background" />
                  </div>
                  <h3 className="text-2xl font-bold">{pkg.name}</h3>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-4xl md:text-5xl font-bold gradient-text">{pkg.price}</span>
                  <span className="text-muted-foreground">{pkg.period}</span>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6">{pkg.description}</p>

                {/* Features */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  className={`w-full py-6 font-semibold ${
                    pkg.popular
                      ? "bg-gradient-to-r from-primary to-accent hover:opacity-90 text-background"
                      : "bg-foreground/10 hover:bg-foreground/20"
                  }`}
                  asChild
                >
                  <a href="#contact">{t("packages.cta")}</a>
                </Button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
