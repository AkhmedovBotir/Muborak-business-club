"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Lightbulb, Heart, Zap, Users, Calendar, Award } from "lucide-react"
import CountUp from "@/components/CountUp"

const features = [
  {
    icon: Target,
    title: "Missiyamiz",
    description: "Biznes muhitini rivojlantirish va tadbirkorlar o'rtasida hamkorlikni mustahkamlash",
  },
  {
    icon: Lightbulb,
    title: "Viziyamiz",
    description:
      "Tadbirkorlarni birlashtirish va rivojlantirish orqali, insonlarning hayotini yaxshilash! To'g'ri fikrlashni, to'g'ri odat qurishni va to'g'ri biznes boshqarishni o'rganamiz!",
  },
  {
    icon: Heart,
    title: "Qadriyatlarimiz",
    description: "Halollik, professionallik, innovatsiya va o'zaro hurmat asosida ishlash",
  },
  {
    icon: Zap,
    title: "Oliy Maqsadimiz",
    description: "Tadbirkorlarni birlashtirish va rivojlantirish orqali, insonlarni hayotini yaxshilash!",
  },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={ref} className="relative py-32">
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
              Klub <span className="gradient-text">Haqida</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Muborak Klubi — bu O'zbekistonda faoliyat yurituvchi eng yirik va nufuzli biznes hamjamiyatlaridan biri.
              2008-yildan buyon biz minglab muvaffaqiyatli tadbirkorlarga o'z bizneslarini yangi bosqichga olib
              chiqishda yordam berdik.
            </p>
          </motion.div>



          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-strong p-8 rounded-3xl hover:scale-[1.02] transition-transform group"
              >
                <div className="relative inline-block mb-6">
                  <feature.icon className="w-12 h-12 text-primary relative z-10" />
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full group-hover:bg-primary/30 transition-colors" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-16 glass p-12 rounded-3xl text-center"
          >
            <p className="text-lg text-muted-foreground leading-relaxed max-w-4xl mx-auto">
              Klubimiz a'zolari — bu turli sohalarda faoliyat yurituvchi muvaffaqiyatli tadbirkorlar, investorlar va
              biznes liderlar. Biz yaqin hamkorlik muhitini yaratamiz, bu yerda har bir a'zo o'z tajribasi va
              bilimlarini baham ko'radi, yangi imkoniyatlar topadi va biznesini rivojlantiradi.
            </p>
          </motion.div>
        </div>
      </div>
    </section >
  )
}
