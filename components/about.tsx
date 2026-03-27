"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { Target, Eye } from "lucide-react"
import Image from "next/image"

export function About() {
  const { t } = useLanguage()
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLDivElement>()

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent" />

      <div ref={sectionRef} className="container mx-auto px-4 md:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div
            className="space-y-8"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(-50px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div>
              <span className="text-sm tracking-widest text-primary font-medium">
                {t("about.subtitle")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">
                {t("about.title")}
              </h2>
            </div>

            <p className="text-lg text-muted-foreground leading-relaxed">
              {t("about.description")}
            </p>

            {/* Mission & Vision Cards */}
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="glass rounded-2xl p-6 group hover:bg-foreground/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t("about.mission.title")}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t("about.mission.text")}
                </p>
              </div>

              <div className="glass rounded-2xl p-6 group hover:bg-foreground/5 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{t("about.vision.title")}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t("about.vision.text")}
                </p>
              </div>
            </div>
          </div>

          {/* Image Grid */}
          <div
            className="relative"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateX(0)" : "translateX(50px)",
              transition: "all 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.2s",
            }}
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass">
                  <Image
                    src="/images/about-1.jpg"
                    alt="Team collaboration"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden glass">
                  <Image
                    src="/images/about-2.jpg"
                    alt="Modern workspace"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden glass">
                  <Image
                    src="/images/about-3.jpg"
                    alt="Technology"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass">
                  <Image
                    src="/images/about-4.jpg"
                    alt="Innovation"
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute -bottom-6 -left-6 glass rounded-2xl p-4 animate-float">
              <div className="text-3xl font-bold gradient-text">5+</div>
              <div className="text-sm text-muted-foreground">{t("stats.experience")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
