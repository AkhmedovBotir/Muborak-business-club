"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2 } from "lucide-react"
import Image from "next/image"

const partners = [
  {
    id: "techcorp",
    name: "TechCorp Solutions",
    logo: "/tech-company-logo.jpg",
    category: "Texnologiya",
    description: "Ilg'or IT yechimlar provayderi",
  },
  {
    id: "innovatelab",
    name: "InnovateLab Group",
    logo: "/innovation-lab-logo.png",
    category: "Innovatsiya",
    description: "Innovatsion loyihalar inkubatori",
  },
  {
    id: "financehub",
    name: "FinanceHub International",
    logo: "/finance-company-logo.png",
    category: "Moliya",
    description: "Moliyaviy xizmatlar markazi",
  },
  {
    id: "globalinvest",
    name: "GlobalInvest Capital",
    logo: "/investment-fund-logo.png",
    category: "Investitsiya",
    description: "Xalqaro investitsiya fondi",
  },
  {
    id: "startupspace",
    name: "StartupSpace Uzbekistan",
    logo: "/startup-incubator-logo.jpg",
    category: "Startap",
    description: "Startaplar uchun akselerator",
  },
  {
    id: "businesspro",
    name: "BusinessPro Consulting",
    logo: "/business-consulting-logo.jpg",
    category: "Konsalting",
    description: "Biznes maslahat xizmatlari",
  },
  {
    id: "marketleader",
    name: "MarketLeader Agency",
    logo: "/marketing-agency-logo.png",
    category: "Marketing",
    description: "Raqamli marketing agentligi",
  },
  {
    id: "digitaledge",
    name: "DigitalEdge Solutions",
    logo: "/digital-agency-logo.png",
    category: "Raqamli",
    description: "Raqamli transformatsiya bo'yicha ekspert",
  },
]

export default function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="partners" ref={ref} className="relative py-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 skew-x-12 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-secondary/30 -skew-x-12 blur-3xl -z-10" />

      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full mb-6">
              <Building2 className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Ishonchli hamkorlar</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Hamkorlar va <span className="gradient-text">Sponsorlar</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Biz O'zbekistonning yetakchi kompaniyalari va xalqaro brendlar bilan hamkorlik qilamiz
            </p>
          </motion.div>

          {/* Marquee Animation Container */}
          <div className="relative w-full overflow-hidden mask-gradient-x">
            {/* Gradient Overlays */}
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />

            <motion.div
              className="flex gap-8 whitespace-nowrap py-10 pr-8"
              animate={{ x: "-25%" }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear",
              }}
            >
              {/* Duplicate list for infinite scroll effect */}
              {[...partners, ...partners, ...partners, ...partners].map((partner, index) => (
                <div
                  key={`${partner.id}-${index}`}
                  className="w-[280px] shrink-0 glass-strong p-6 rounded-3xl border border-white/5 bg-white/5 hover:bg-white/10 transition-colors group cursor-default"
                >
                  <div className="flex flex-col items-center gap-4">
                    {/* Logo */}
                    <div className="w-full h-32 relative flex items-center justify-center p-4 rounded-xl bg-white/5 overflow-hidden">
                      <Image
                        src={partner.logo || "/placeholder.svg"}
                        alt={partner.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain p-2 filter grayscale group-hover:grayscale-0 transition-all duration-500 opacity-70 group-hover:opacity-100"
                      />
                    </div>
                    {/* Text */}
                    <div className="text-center w-full">
                      <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors truncate">{partner.name}</h3>
                      <p className="text-xs text-primary/70 font-medium uppercase tracking-wider mt-1">{partner.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
