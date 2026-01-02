"use client"

import { motion } from "framer-motion"
import { ArrowDown, TrendingUp, Users, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import CountUp from "@/components/CountUp"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full"
          >
            <Award className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Eksklyuziv Biznes Hamjamiyati</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-tight"
          >
            Muvaffaqiyat
            <br />
            <span className="gradient-text">Chegarasiz</span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            Muborak Klubi — O'zbekistonning eng nufuzli biznes klubi. Tadbirkorlarni birlashtirish va rivojlantirish
            orqali, insonlarni hayotini yaxshilash! To'g'ri fikrlashni, to'g'ri odat qurishni va to'g'ri biznes
            boshqarishni o'rganamiz!
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6">
              A'zo bo'lish
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="grid grid-cols-3 gap-8 max-w-3xl mx-auto mt-16"
          >
            <div className="glass-strong p-6 rounded-2xl">
              <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-3xl font-bold gradient-text">
                <CountUp end={500} suffix="+" />
              </div>
              <div className="text-sm text-muted-foreground mt-1">A'zolar</div>
            </div>
            <div className="glass-strong p-6 rounded-2xl">
              <Users className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-3xl font-bold gradient-text">
                <CountUp end={50} suffix="+" />
              </div>
              <div className="text-sm text-muted-foreground mt-1">Tadbirlar</div>
            </div>
            <div className="glass-strong p-6 rounded-2xl">
              <Award className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-3xl font-bold gradient-text">
                <CountUp end={15} suffix="+" />
              </div>
              <div className="text-sm text-muted-foreground mt-1">Yillik tajriba</div>
            </div>
          </motion.div>


        </div>
      </div>
    </section>
  )
}
