"use client"

import { useState, useEffect } from "react"
import { MessageCircle, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function WhatsAppButton() {
  const { language } = useLanguage()
  const [isVisible, setIsVisible] = useState(false)
  const [showTooltip, setShowTooltip] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 2000)

    const tooltipTimer = setTimeout(() => {
      setShowTooltip(true)
    }, 5000)

    return () => {
      clearTimeout(timer)
      clearTimeout(tooltipTimer)
    }
  }, [])

  const message =
    language === "es"
      ? "Hola! Me interesa saber más sobre sus servicios de desarrollo web."
      : "Hi! I'm interested in learning more about your web development services."

  const tooltipText =
    language === "es" ? "¿Tienes preguntas? ¡Escríbenos!" : "Have questions? Write to us!"

  const whatsappUrl = `https://wa.me/1234567890?text=${encodeURIComponent(message)}`

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
      }`}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-3 glass rounded-xl px-4 py-2 min-w-[200px] animate-fade-in">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-muted-foreground/20 transition-colors"
            aria-label="Close tooltip"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-sm">{tooltipText}</p>
          <div className="absolute bottom-0 right-6 translate-y-1/2 rotate-45 w-3 h-3 glass" />
        </div>
      )}

      {/* Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center justify-center w-16 h-16 rounded-full bg-[#25D366] hover:bg-[#20BA5C] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-110 animate-pulse-glow"
        aria-label="Contact us on WhatsApp"
        style={{
          boxShadow: "0 0 20px rgba(37, 211, 102, 0.4)",
        }}
      >
        <MessageCircle className="w-8 h-8 text-white fill-white group-hover:scale-110 transition-transform" />
      </a>

      {/* Ripple Effect */}
      <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-30" />
    </div>
  )
}
