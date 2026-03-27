"use client"

import { useLanguage } from "@/lib/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function Portfolio() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  const projects = [
    {
      key: "project1",
      title: t("portfolio.project1.title"),
      category: t("portfolio.project1.category"),
      image: "/images/portfolio-1.jpg",
      size: "large",
    },
    {
      key: "project2",
      title: t("portfolio.project2.title"),
      category: t("portfolio.project2.category"),
      image: "/images/portfolio-2.jpg",
      size: "small",
    },
    {
      key: "project3",
      title: t("portfolio.project3.title"),
      category: t("portfolio.project3.category"),
      image: "/images/portfolio-3.jpg",
      size: "small",
    },
    {
      key: "project4",
      title: t("portfolio.project4.title"),
      category: t("portfolio.project4.category"),
      image: "/images/portfolio-4.jpg",
      size: "large",
    },
  ]

  return (
    <section id="portfolio" className="py-24 md:py-32 relative overflow-hidden">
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
            {t("portfolio.subtitle")}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4 text-balance">{t("portfolio.title")}</h2>
        </div>

        {/* Projects Grid - Bento Style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.key}
              className={`group relative rounded-3xl overflow-hidden ${
                project.size === "large" ? "lg:col-span-2 aspect-[2/1]" : "aspect-square"
              }`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 150}ms`,
              }}
            >
              {/* Image */}
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <span className="text-sm text-primary font-medium tracking-wide mb-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  {project.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>

                {/* View Button */}
                <div className="flex items-center gap-2 text-sm font-medium opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  <span>{t("portfolio.view")}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:rotate-45">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
