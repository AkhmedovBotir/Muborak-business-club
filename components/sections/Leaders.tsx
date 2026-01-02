"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Users, Award, Target } from "lucide-react"
import Image from "next/image"

const leaders = [
  {
    name: "Aziz Rahimov",
    position: "Bosh ijrochi direktor",
    company: "TechCorp",
    image: "/business-leader-portrait.jpg",
    achievements: ["Forbes 30 Under 30", "10+ yillik tajriba", "Serial tadbirkor"],
  },
  {
    name: "Malika Karimova",
    position: "Marketing Direktori",
    company: "InnovateLab",
    image: "/female-business-leader.jpg",
    achievements: ["MBA Harvard", "Xalqaro mukofotlar", "Mentor"],
  },
  {
    name: "Bobur Shodmonov",
    position: "Moliya Direktori",
    company: "FinanceHub",
    image: "/finance-executive-portrait.jpg",
    achievements: ["CFA Charter", "15+ yillik tajriba", "Angel investor"],
  },
]

export default function Leaders() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="leaders" ref={ref} className="relative py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full mb-6">
              <Award className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Biznes Liderlar</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Klub <span className="gradient-text">Rahbariyati</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Klubimiz yo'nalishini belgilaydigan va rivojiga hissa qo'shadigan tajribali biznes liderlar jamoasi
            </p>
          </motion.div>

          {/* Leaders Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {leaders.map((leader, index) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group"
              >
                <div className="glass-strong rounded-3xl overflow-hidden hover:scale-[1.02] transition-all h-full">
                  {/* Image */}
                  <div className="relative h-96 overflow-hidden">
                    <Image
                      src={leader.image || "/placeholder.svg"}
                      alt={leader.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />

                    {/* Floating Badge */}
                    <div className="absolute top-6 right-6 glass-strong px-4 py-2 rounded-full">
                      <Users className="w-5 h-5 text-primary" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-8 space-y-4">
                    <div>
                      <h3 className="text-2xl font-serif font-bold mb-2">{leader.name}</h3>
                      <p className="text-primary font-medium">{leader.position}</p>
                      <p className="text-sm text-muted-foreground">{leader.company}</p>
                    </div>

                    {/* Achievements */}
                    <div className="space-y-2 pt-4">
                      {leader.achievements.map((achievement) => (
                        <div key={achievement} className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{achievement}</span>
                        </div>
                      ))}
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
