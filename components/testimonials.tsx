"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "María García",
    role: "CEO, TechStart",
    image: "/images/testimonial-1.jpg",
    rating: 5,
    text: {
      es: "ZipAutomation transformó completamente nuestra presencia digital. El equipo entendió nuestra visión y la llevó a la realidad con un diseño impecable.",
      en: "ZipAutomation completely transformed our digital presence. The team understood our vision and brought it to life with impeccable design.",
    },
  },
  {
    name: "Carlos Rodríguez",
    role: "Founder, InnovaHub",
    image: "/images/testimonial-2.jpg",
    rating: 5,
    text: {
      es: "Las automatizaciones que implementaron nos ahorraron más de 20 horas semanales. Increíble retorno de inversión desde el primer mes.",
      en: "The automations they implemented saved us over 20 hours per week. Incredible return on investment from the first month.",
    },
  },
  {
    name: "Ana Martínez",
    role: "Director, DigitalWave",
    image: "/images/testimonial-3.jpg",
    rating: 5,
    text: {
      es: "Profesionalismo excepcional y atención al detalle. Nuestra nueva web ha duplicado las conversiones en solo 3 meses.",
      en: "Exceptional professionalism and attention to detail. Our new website has doubled conversions in just 3 months.",
    },
  },
]

export function Testimonials() {
  const { language, t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-primary/5" />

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
            {t("testimonials.subtitle")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">
            {t("testimonials.title")}
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="relative glass rounded-3xl p-8 group hover:bg-foreground/5 transition-all duration-500"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 150}ms`,
              }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-6" />

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              {/* Text */}
              <p className="text-muted-foreground leading-relaxed mb-6">
                {testimonial.text[language]}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
