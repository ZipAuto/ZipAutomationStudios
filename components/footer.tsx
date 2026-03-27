"use client"

import { useLanguage } from "@/lib/language-context"
import {
  Code2,
  Workflow,
  Cloud,
  Megaphone,
  HeadphonesIcon,
  Linkedin,
  Twitter,
  Instagram,
  Github,
} from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  const currentYear = new Date().getFullYear()

  const services = [
    { icon: Code2, label: t("services.web.title"), href: "#services" },
    { icon: Workflow, label: t("services.automation.title"), href: "#services" },
    { icon: Cloud, label: t("services.cloud.title"), href: "#services" },
    { icon: Megaphone, label: t("services.marketing.title"), href: "#services" },
    { icon: HeadphonesIcon, label: t("services.support.title"), href: "#services" },
  ]

  const company = [
    { label: t("footer.about"), href: "#about" },
    { label: t("footer.blog"), href: "#" },
    { label: t("footer.careers"), href: "#" },
    { label: t("footer.contact"), href: "#contact" },
  ]

  const legal = [
    { label: t("footer.privacy"), href: "#" },
    { label: t("footer.terms"), href: "#" },
  ]

  const socials = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Github, href: "#", label: "GitHub" },
  ]

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-lg font-bold text-background">Z</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Zip<span className="gradient-text">Automation</span>
              </span>
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              {t("footer.description")}
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">{t("footer.services")}</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <a
                    href={service.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                  >
                    <service.icon className="w-4 h-4" />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">{t("footer.company")}</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">{t("footer.legal")}</h4>
            <ul className="space-y-3">
              {legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} ZipAutomation Studios. {t("footer.rights")}
          </p>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Made with</span>
            <span className="text-primary">♥</span>
            <span>in the Cloud</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
