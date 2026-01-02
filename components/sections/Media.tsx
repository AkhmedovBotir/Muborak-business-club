"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, ArrowRight, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const posts = [
  {
    title: "2025 yilda biznes trendlari: Nimalarga e'tibor berish kerak?",
    excerpt: "Yangi yilda biznes olamida qanday o'zgarishlar bo'ladi va qanday imkoniyatlar paydo bo'ladi.",
    date: "10 Yanvar, 2025",
    category: "Trend",
    image: "/business-trends-2025.jpg",
    readTime: "5 daqiqa",
  },
  {
    title: "Muvaffaqiyatli startapning 7 ta asosiy xususiyati",
    excerpt: "Startapni muvaffaqiyatga olib boruvchi eng muhim omillar va ularni qanday amalga oshirish.",
    date: "5 Yanvar, 2025",
    category: "Startap",
    image: "/successful-startup-office.jpg",
    readTime: "8 daqiqa",
  },
  {
    title: "Networking: Professional aloqalarni qanday o'rnatish?",
    excerpt: "Samarali networking strategiyalari va biznes aloqalarini kengaytirish bo'yicha maslahatlar.",
    date: "28 Dekabr, 2024",
    category: "Networking",
    image: "/business-networking-handshake.jpg",
    readTime: "6 daqiqa",
  },
]

export default function Media() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="media" ref={ref} className="relative py-32 bg-secondary/30">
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
              <BookOpen className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Blog va Media</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Yangiliklar va <span className="gradient-text">Maqolalar</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Biznes dunyosidagi eng so'nggi yangiliklar, foydali maslahatlar va ekspert fikrlarini o'qing
            </p>
          </motion.div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="glass-strong rounded-3xl overflow-hidden hover:scale-[1.02] transition-transform group"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 glass-strong px-4 py-2 rounded-full">
                    <span className="text-sm font-medium text-primary">{post.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-xl font-serif font-bold leading-tight group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>


                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
