"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Building2, TrendingUp, Users2, Briefcase } from "lucide-react"

const audience = [
  {
    icon: Building2,
    title: "Biznes Egalari",
    description: "O'z biznesini rivojlantirmoqchi bo'lgan va yangi imkoniyatlarni izlayotgan tadbirkorlar",
  },
  {
    icon: TrendingUp,
    title: "Startap Asoschilari",
    description: "Innovatsion g'oyalar bilan startaplarini bozorga olib chiqmoqchi bo'lgan yosh tadbirkorlar",
  },
  {
    icon: Users2,
    title: "Investorlar",
    description: "Istiqbolli loyihalarga investitsiya kiritish va o'z portfelini kengaytirish istagida bo'lganlar",
  },
  {
    icon: Briefcase,
    title: "Yuqori Menejerlar",
    description: "Kompaniyalarini yangi bosqichga olib chiqish uchun networking va tajriba kerak bo'lganlar",
  },
]

export default function WhoIsItFor() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="who-is-it-for" ref={ref} className="relative py-32">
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
              Kim uchun <span className="gradient-text">mo'ljallangan?</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Business Club — har qanday darajadagi tadbirkorlar uchun ochiq. Asosiy talab — rivojlanishga intilish va
              muvaffaqiyatga erishish istagi.
            </p>
          </motion.div>

          {/* Audience Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {audience.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-strong p-10 rounded-3xl hover:scale-[1.02] transition-transform group"
              >
                <div className="relative inline-block mb-6">
                  <item.icon className="w-14 h-14 text-primary relative z-10" />
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full group-hover:bg-primary/30 transition-colors" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
