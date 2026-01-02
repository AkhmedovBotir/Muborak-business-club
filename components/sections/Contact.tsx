"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" ref={ref} className="relative py-32 bg-secondary/30">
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
              Biz bilan <span className="gradient-text">bog'lanish</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Savollaringiz bormi? Biz sizga yordam berishga tayyormiz. Xabar qoldiring yoki to'g'ridan-to'g'ri murojaat
              qiling.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-3xl font-serif font-bold mb-8">Aloqa ma'lumotlari</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="glass-strong p-4 rounded-2xl">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Telefon</p>
                      <a
                        href="tel:+998712345678"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        +998 (71) 234-56-78
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="glass-strong p-4 rounded-2xl">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Email</p>
                      <a
                        href="mailto:info@businessclub.uz"
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@businessclub.uz
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="glass-strong p-4 rounded-2xl">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">Manzil</p>
                      <p className="text-muted-foreground">
                        Amir Temur ko'chasi 107A,
                        <br />
                        Toshkent, O'zbekiston
                      </p>
                    </div>
                  </div>
                </div>
              </div>



            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="glass-strong rounded-3xl p-8"
            >
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">
                      Ism
                    </label>
                    <Input id="name" placeholder="Ismingiz" className="glass" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">
                      Email
                    </label>
                    <Input id="email" type="email" placeholder="email@example.com" className="glass" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium">
                    Telefon
                  </label>
                  <Input id="phone" type="tel" placeholder="+998 XX XXX-XX-XX" className="glass" />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Xabar
                  </label>
                  <Textarea id="message" placeholder="Xabaringizni yozing..." rows={6} className="glass resize-none" />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group"
                >
                  Xabar yuborish
                  <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
