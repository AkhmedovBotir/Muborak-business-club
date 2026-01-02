"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Linkedin, Mail } from "lucide-react"
import Image from "next/image"

const founders = [
  {
    name: "Sardor Umarov",
    role: "Ta'sischi va Bosh Direktor",
    bio: "20 yillik tajribaga ega biznes konsultant va serial tadbirkor. 10 dan ortiq muvaffaqiyatli startaplar asoschisi.",
    image: "/professional-businessman-portrait.png",
    linkedin: "#",
    email: "sardor@muborakklubi.uz",
  },
  {
    name: "Nilufar Karimova",
    role: "Hamta'sischi va Strategiya Direktori",
    bio: "MBA darajasiga ega biznes strategiya mutaxassisi. Xalqaro kompaniyalarda yuqori lavozimlarni egallagan.",
    image: "/professional-businesswoman-portrait.png",
    linkedin: "#",
    email: "nilufar@muborakklubi.uz",
  },
  {
    name: "Javohir Rahmonov",
    role: "Hamta'sischi va Investitsiya Direktori",
    bio: "Venture kapital sohasida 15 yillik tajriba. 50 dan ortiq startaplarga investitsiya kiritgan.",
    image: "/professional-businessman-portrait.png",
    linkedin: "#",
    email: "javohir@muborakklubi.uz",
  },
]

export default function Founders() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="founders" ref={ref} className="relative py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Klub <span className="gradient-text">Asoschilari</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Klubimizni yaratgan va uning rivojlanishiga katta hissa qo'shgan ko'plab tajribaga ega liderlar
            </p>
          </motion.div>

          {/* Founders Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="h-full"
              >
                <div className="glass-strong rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all h-full">
                  {/* Image */}
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={founder.image || "/placeholder.svg"}
                      alt={founder.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent group-hover:opacity-80 transition-opacity" />
                  </div>

                  {/* Content */}
                  <div className="p-8 space-y-4">
                    <div>
                      <h3 className="text-2xl font-serif font-bold mb-2">{founder.name}</h3>
                      <p className="text-primary font-medium">{founder.role}</p>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">{founder.bio}</p>

                    {/* Social Links */}
                    <div className="flex items-center gap-3 pt-4">
                      <a
                        href={founder.linkedin}
                        className="glass p-3 rounded-full hover:bg-primary/10 transition-colors"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Linkedin className="w-5 h-5 text-primary" />
                      </a>
                      <a
                        href={`mailto:${founder.email}`}
                        className="glass p-3 rounded-full hover:bg-primary/10 transition-colors"
                      >
                        <Mail className="w-5 h-5 text-primary" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
