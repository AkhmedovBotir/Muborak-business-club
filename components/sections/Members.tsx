"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Quote, Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"


const members = [
  {
    id: "sherzod-nurmatov",
    name: "Sherzod Nurmatov",
    position: "CEO, Digital Solutions",
    testimonial:
      "Muborak Klubi — bu mening biznesim uchun haqiqiy burilish nuqtasi bo'ldi. Bu yerda men ko'plab foydali aloqalar o'rnatdim va biznesimni 3 baravar oshirishga erishdim.",
    image: "/happy-businessman.jpg",
    rating: 5,
  },
  {
    id: "dildora-ismoilova",
    name: "Dildora Ismoilova",
    position: "Founder, Fashion Brand",
    testimonial:
      "Klubning tadbirlari va networking imkoniyatlari ajoyib. Men bu yerda o'z brendimga investorlar topdim va xalqaro bozorga chiqish imkoniyatiga ega bo'ldim.",
    image: "/successful-businesswoman.png",
    rating: 5,
  },
  {
    id: "otabek-karimov",
    name: "Otabek Karimov",
    position: "Managing Partner, Investment Fund",
    testimonial:
      "Klub a'zolari — bu eng yaxshi tadbirkorlar va biznes liderlar. Bu yerda har doim yangi g'oyalar va imkoniyatlar paydo bo'ladi. Juda tavsiya qilaman!",
    image: "/professional-businessman-smiling.jpg",
    rating: 5,
  },
  {
    id: "nigora-abdullayeva",
    name: "Nigora Abdullayeva",
    position: "Director, EdTech Startup",
    testimonial:
      "Muborak Klubi menga nafaqat biznes aloqalarini kengaytirish, balki shaxsiy rivojlanish uchun ham ajoyib platforma bo'ldi. Mentorlar va tajribali tadbirkorlarning maslahatlari bebaho!",
    image: "/young-female-entrepreneur.jpg",
    rating: 5,
  },
]

export default function Members() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="members" ref={ref} className="relative py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Biznes Klub <span className="gradient-text">Faollari</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Klubimiz a'zolarining fikrlari va tajribalari — bu bizning eng yaxshi reklamalarimiz. Ularning
              muvaffaqiyati bizning g'ururimiz.
            </p>
          </motion.div>

          {/* Members Grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {members.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="glass-strong rounded-3xl p-6 lg:p-8 hover:scale-[1.02] transition-transform group h-full">
                  <div className="flex flex-col h-full">
                    {/* Quote Icon */}
                    <div className="relative inline-block mb-6">
                      <Quote className="w-10 h-10 lg:w-12 lg:h-12 text-primary/30 relative z-10" />
                      <div className="absolute inset-0 bg-primary/10 blur-2xl rounded-full" />
                    </div>

                    {/* Testimonial */}
                    <p className="text-base lg:text-lg text-foreground leading-relaxed mb-6 flex-grow line-clamp-4">
                      {member.testimonial}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-6">
                      {[...Array(member.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 lg:w-5 lg:h-5 fill-primary text-primary" />
                      ))}
                    </div>

                    {/* Member Info & CTA */}
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 lg:gap-4 flex-1 min-w-0">
                        <div className="relative w-14 h-14 lg:w-16 lg:h-16 rounded-full overflow-hidden ring-2 ring-primary/20 group-hover:ring-primary/40 transition-all flex-shrink-0">
                          <Image
                            src={member.image || "/placeholder.svg"}
                            alt={member.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h4 className="font-bold text-base lg:text-lg truncate">{member.name}</h4>
                          <p className="text-xs lg:text-sm text-muted-foreground truncate">{member.position}</p>
                        </div>
                      </div>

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
