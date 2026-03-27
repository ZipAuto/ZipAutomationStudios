"use client"

import { useScrollProgress } from "@/hooks/use-scroll-animation"

export function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div className="fixed top-0 left-0 right-0 h-1 z-[60] bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-primary via-accent to-primary transition-all duration-100"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  )
}
