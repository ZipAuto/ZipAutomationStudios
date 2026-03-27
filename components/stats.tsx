"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { useEffect, useState } from "react"

interface StatItemProps {
  value: string
  label: string
  delay: number
  isVisible: boolean
}

function StatItem({ value, label, delay, isVisible }: StatItemProps) {
  const [count, setCount] = useState(0)
  const numericValue = parseInt(value.replace(/[^0-9]/g, "")) || 0
  const suffix = value.replace(/[0-9]/g, "")

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const end = numericValue
    const duration = 2000
    const startTime = performance.now()

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime - delay
      if (elapsed < 0) {
        requestAnimationFrame(animate)
        return
      }

      const progress = Math.min(elapsed / duration, 1)
      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isVisible, numericValue, delay])

  return (
    <div
      className="text-center p-6 md:p-8"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground tracking-wide uppercase">
        {label}
      </div>
    </div>
  )
}

export function Stats() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>({ threshold: 0.3 })

  const stats = [
    { value: "150+", label: t("stats.projects") },
    { value: "98%", label: t("stats.clients") },
    { value: "5+", label: t("stats.experience") },
    { value: "99.9%", label: t("stats.uptime") },
  ]

  return (
    <section ref={ref} className="py-20 border-y border-border relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5" />

      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={stat.label}
              value={stat.value}
              label={stat.label}
              delay={index * 150}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
