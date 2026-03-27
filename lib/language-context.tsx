"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type Language = "es" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  es: {
    // Navigation
    "nav.services": "Servicios",
    "nav.packages": "Paquetes",
    "nav.portfolio": "Portafolio",
    "nav.contact": "Contacto",
    "nav.cta": "Comenzar",

    // Hero
    "hero.subtitle": "ZIPAUTOMATION STUDIOS",
    "hero.title1": "Automatización",
    "hero.title2": "que",
    "hero.title3": "transforma",
    "hero.description": "Creamos experiencias digitales elegantes, modernas y robustas que impulsan tu negocio hacia el futuro.",
    "hero.cta1": "Explorar Servicios",
    "hero.cta2": "Ver Portafolio",
    "hero.scroll": "DESPLÁZATE PARA EXPLORAR",

    // Stats
    "stats.projects": "Proyectos Completados",
    "stats.clients": "Clientes Satisfechos",
    "stats.experience": "Años de Experiencia",
    "stats.uptime": "Tiempo Activo",

    // About
    "about.subtitle": "QUIÉNES SOMOS",
    "about.title": "Tu socio tecnológico integral",
    "about.description": "Somos una startup especializada en desarrollo web, automatizaciones digitales y arquitectura en la nube. Combinamos diseño elegante con robustez técnica para crear soluciones escalables.",
    "about.mission.title": "Nuestra Misión",
    "about.mission.text": "Democratizar el acceso a tecnología de primer nivel para pequeñas y medianas empresas.",
    "about.vision.title": "Nuestra Visión",
    "about.vision.text": "Ser el socio tecnológico de referencia para empresas que buscan presencia digital eficiente.",

    // Services
    "services.subtitle": "NUESTROS SERVICIOS",
    "services.title": "Soluciones digitales integrales",
    "services.web.title": "Desarrollo Web",
    "services.web.description": "Páginas web modernas, responsivas y optimizadas para convertir visitantes en clientes.",
    "services.automation.title": "Automatización Digital",
    "services.automation.description": "Flujos de trabajo automatizados que ahorran tiempo y reducen errores humanos.",
    "services.cloud.title": "Arquitectura en la Nube",
    "services.cloud.description": "Infraestructura escalable y segura para soportar el crecimiento de tu negocio.",
    "services.marketing.title": "Marketing Digital",
    "services.marketing.description": "Estrategias de marketing que aumentan tu visibilidad y generan leads cualificados.",
    "services.support.title": "Soporte Técnico",
    "services.support.description": "Asistencia técnica 24/7 para mantener tus sistemas funcionando sin interrupciones.",
    "services.consulting.title": "Consultoría Tech",
    "services.consulting.description": "Asesoramiento estratégico para tomar las mejores decisiones tecnológicas.",

    // Packages
    "packages.subtitle": "PLANES Y PRECIOS",
    "packages.title": "Paquetes que se adaptan a ti",
    "packages.popular": "MÁS POPULAR",
    "packages.basic.name": "Básico",
    "packages.basic.price": "$299",
    "packages.basic.period": "/proyecto",
    "packages.basic.description": "Perfecto para emprendedores que inician su presencia digital",
    "packages.basic.feature1": "Página de aterrizaje estática",
    "packages.basic.feature2": "Botón de WhatsApp integrado",
    "packages.basic.feature3": "Diseño 100% responsivo",
    "packages.basic.feature4": "4-5 secciones personalizadas",
    "packages.basic.feature5": "SEO básico optimizado",
    "packages.basic.feature6": "Imágenes comprimidas",

    "packages.pro.name": "Profesional",
    "packages.pro.price": "$599",
    "packages.pro.period": "/proyecto",
    "packages.pro.description": "Ideal para negocios que buscan destacar en su industria",
    "packages.pro.feature1": "Todo del Plan Básico",
    "packages.pro.feature2": "Galería de productos/servicios",
    "packages.pro.feature3": "Sección de testimonios",
    "packages.pro.feature4": "Branding personalizado",
    "packages.pro.feature5": "Animaciones modernas",
    "packages.pro.feature6": "Integración redes sociales",

    "packages.enterprise.name": "Empresarial",
    "packages.enterprise.price": "Personalizado",
    "packages.enterprise.period": "",
    "packages.enterprise.description": "Soluciones avanzadas para empresas con necesidades específicas",
    "packages.enterprise.feature1": "Tienda online con carrito",
    "packages.enterprise.feature2": "Pasarelas de pago (Stripe, MercadoPago)",
    "packages.enterprise.feature3": "Formularios avanzados con CRM",
    "packages.enterprise.feature4": "Reservas y calendarios online",
    "packages.enterprise.feature5": "Correos con dominio propio",
    "packages.enterprise.feature6": "Hosting premium dedicado",

    "packages.cta": "Solicitar Cotización",

    // Portfolio
    "portfolio.subtitle": "NUESTRO TRABAJO",
    "portfolio.title": "Proyectos que inspiran",
    "portfolio.view": "Ver Proyecto",
    "portfolio.project1.title": "E-Commerce Luxury",
    "portfolio.project1.category": "Tienda Online",
    "portfolio.project2.title": "Tech Dashboard",
    "portfolio.project2.category": "Aplicación Web",
    "portfolio.project3.title": "Real Estate Platform",
    "portfolio.project3.category": "Portal Inmobiliario",
    "portfolio.project4.title": "Health & Wellness",
    "portfolio.project4.category": "Sitio Corporativo",

    // Testimonials
    "testimonials.subtitle": "TESTIMONIOS",
    "testimonials.title": "Lo que dicen nuestros clientes",

    // CTA
    "cta.title": "¿Listo para transformar tu negocio?",
    "cta.description": "Agenda una consulta gratuita y descubre cómo podemos llevar tu presencia digital al siguiente nivel.",
    "cta.button": "Agendar Consulta",

    // Footer
    "footer.description": "Tu socio tecnológico integral para desarrollo web, automatizaciones y arquitectura en la nube.",
    "footer.services": "Servicios",
    "footer.company": "Empresa",
    "footer.about": "Sobre Nosotros",
    "footer.blog": "Blog",
    "footer.careers": "Carreras",
    "footer.contact": "Contacto",
    "footer.legal": "Legal",
    "footer.privacy": "Privacidad",
    "footer.terms": "Términos",
    "footer.rights": "Todos los derechos reservados.",
  },
  en: {
    // Navigation
    "nav.services": "Services",
    "nav.packages": "Packages",
    "nav.portfolio": "Portfolio",
    "nav.contact": "Contact",
    "nav.cta": "Get Started",

    // Hero
    "hero.subtitle": "ZIPAUTOMATION STUDIOS",
    "hero.title1": "Automation",
    "hero.title2": "that",
    "hero.title3": "transforms",
    "hero.description": "We create elegant, modern, and robust digital experiences that propel your business into the future.",
    "hero.cta1": "Explore Services",
    "hero.cta2": "View Portfolio",
    "hero.scroll": "SCROLL TO EXPLORE",

    // Stats
    "stats.projects": "Projects Completed",
    "stats.clients": "Satisfied Clients",
    "stats.experience": "Years of Experience",
    "stats.uptime": "Uptime",

    // About
    "about.subtitle": "WHO WE ARE",
    "about.title": "Your integral technology partner",
    "about.description": "We are a startup specialized in web development, digital automation, and cloud architecture. We combine elegant design with technical robustness to create scalable solutions.",
    "about.mission.title": "Our Mission",
    "about.mission.text": "To democratize access to first-class technology for small and medium-sized businesses.",
    "about.vision.title": "Our Vision",
    "about.vision.text": "To be the go-to technology partner for businesses seeking efficient digital presence.",

    // Services
    "services.subtitle": "OUR SERVICES",
    "services.title": "Comprehensive digital solutions",
    "services.web.title": "Web Development",
    "services.web.description": "Modern, responsive websites optimized to convert visitors into customers.",
    "services.automation.title": "Digital Automation",
    "services.automation.description": "Automated workflows that save time and reduce human errors.",
    "services.cloud.title": "Cloud Architecture",
    "services.cloud.description": "Scalable and secure infrastructure to support your business growth.",
    "services.marketing.title": "Digital Marketing",
    "services.marketing.description": "Marketing strategies that increase your visibility and generate qualified leads.",
    "services.support.title": "Technical Support",
    "services.support.description": "24/7 technical assistance to keep your systems running without interruptions.",
    "services.consulting.title": "Tech Consulting",
    "services.consulting.description": "Strategic advice to make the best technological decisions.",

    // Packages
    "packages.subtitle": "PLANS & PRICING",
    "packages.title": "Packages that fit your needs",
    "packages.popular": "MOST POPULAR",
    "packages.basic.name": "Basic",
    "packages.basic.price": "$299",
    "packages.basic.period": "/project",
    "packages.basic.description": "Perfect for entrepreneurs starting their digital presence",
    "packages.basic.feature1": "Static landing page",
    "packages.basic.feature2": "Integrated WhatsApp button",
    "packages.basic.feature3": "100% responsive design",
    "packages.basic.feature4": "4-5 custom sections",
    "packages.basic.feature5": "Optimized basic SEO",
    "packages.basic.feature6": "Compressed images",

    "packages.pro.name": "Professional",
    "packages.pro.price": "$599",
    "packages.pro.period": "/project",
    "packages.pro.description": "Ideal for businesses looking to stand out in their industry",
    "packages.pro.feature1": "Everything in Basic Plan",
    "packages.pro.feature2": "Product/service gallery",
    "packages.pro.feature3": "Testimonials section",
    "packages.pro.feature4": "Custom branding",
    "packages.pro.feature5": "Modern animations",
    "packages.pro.feature6": "Social media integration",

    "packages.enterprise.name": "Enterprise",
    "packages.enterprise.price": "Custom",
    "packages.enterprise.period": "",
    "packages.enterprise.description": "Advanced solutions for businesses with specific needs",
    "packages.enterprise.feature1": "Online store with cart",
    "packages.enterprise.feature2": "Payment gateways (Stripe, MercadoPago)",
    "packages.enterprise.feature3": "Advanced forms with CRM",
    "packages.enterprise.feature4": "Online bookings and calendars",
    "packages.enterprise.feature5": "Custom domain emails",
    "packages.enterprise.feature6": "Dedicated premium hosting",

    "packages.cta": "Request Quote",

    // Portfolio
    "portfolio.subtitle": "OUR WORK",
    "portfolio.title": "Projects that inspire",
    "portfolio.view": "View Project",
    "portfolio.project1.title": "E-Commerce Luxury",
    "portfolio.project1.category": "Online Store",
    "portfolio.project2.title": "Tech Dashboard",
    "portfolio.project2.category": "Web Application",
    "portfolio.project3.title": "Real Estate Platform",
    "portfolio.project3.category": "Real Estate Portal",
    "portfolio.project4.title": "Health & Wellness",
    "portfolio.project4.category": "Corporate Website",

    // Testimonials
    "testimonials.subtitle": "TESTIMONIALS",
    "testimonials.title": "What our clients say",

    // CTA
    "cta.title": "Ready to transform your business?",
    "cta.description": "Schedule a free consultation and discover how we can take your digital presence to the next level.",
    "cta.button": "Schedule Consultation",

    // Footer
    "footer.description": "Your integral technology partner for web development, automation, and cloud architecture.",
    "footer.services": "Services",
    "footer.company": "Company",
    "footer.about": "About Us",
    "footer.blog": "Blog",
    "footer.careers": "Careers",
    "footer.contact": "Contact",
    "footer.legal": "Legal",
    "footer.privacy": "Privacy",
    "footer.terms": "Terms",
    "footer.rights": "All rights reserved.",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("es")

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    if (savedLang && (savedLang === "es" || savedLang === "en")) {
      setLanguage(savedLang)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["es"]] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
