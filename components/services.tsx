"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import {
  Code2,
  Workflow,
  Cloud,
  Megaphone,
  HeadphonesIcon,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react"

const serviceIcons = {
  web: Code2,
  automation: Workflow,
  cloud: Cloud,
  marketing: Megaphone,
  support: HeadphonesIcon,
  consulting: Lightbulb,
}

export function Services() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  const services = [
    {
      key: "web",
      title: t("services.web.title"),
      description: t("services.web.description"),
      gradient: "from-primary to-primary/50",
    },
    {
      key: "automation",
      title: t("services.automation.title"),
      description: t("services.automation.description"),
      gradient: "from-accent to-accent/50",
    },
    {
      key: "cloud",
      title: t("services.cloud.title"),
      description: t("services.cloud.description"),
      gradient: "from-primary to-accent",
    },
    {
      key: "marketing",
      title: t("services.marketing.title"),
      description: t("services.marketing.description"),
      gradient: "from-accent to-primary",
    },
    {
      key: "support",
      title: t("services.support.title"),
      description: t("services.support.description"),
      gradient: "from-primary/80 to-accent/80",
    },
    {
      key: "consulting",
      title: t("services.consulting.title"),
      description: t("services.consulting.description"),
      gradient: "from-accent/80 to-primary/80",
    },
  ]

  return (
    <section id="services" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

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
            {t("services.subtitle")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">{t("services.title")}</h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.key as keyof typeof serviceIcons]
            return (
              <div
                key={service.key}
                className="group relative glass rounded-2xl p-8 hover:bg-foreground/5 transition-all duration-500 cursor-pointer overflow-hidden"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(40px)",
                  transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
                }}
              >
                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                />

                {/* Icon */}
                <div
                  className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="w-7 h-7 text-background" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  {service.title}
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>

                {/* Bottom Line */}
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${service.gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
                />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
