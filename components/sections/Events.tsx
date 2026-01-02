"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"


const events = [
  {
    id: "business-summit-2025",
    title: "Yillik Biznes Sammit 2025",
    date: "15 Mart, 2025",
    time: "10:00 - 18:00",
    location: "Hyatt Regency Tashkent",
    attendees: 500,
    category: "Konferensiya",
    image: "/business-conference-hall.png",
    description: "O'zbekiston va MDH mamlakatlari biznes liderlarining yillik uchrashuvi",
  },
  {
    id: "networking-night",
    title: "Networking Kechasi",
    date: "22 Mart, 2025",
    time: "18:00 - 22:00",
    location: "Wyndham Tashkent",
    attendees: 150,
    category: "Networking",
    image: "/business-networking-event.png",
    description: "Tadbirkorlar va investorlar uchun norasmiy muhitda tanishuv imkoniyati",
  },
  {
    id: "startup-pitch-day",
    title: "Startap Pitch Day",
    date: "5 Aprel, 2025",
    time: "14:00 - 19:00",
    location: "IT Park Tashkent",
    attendees: 200,
    category: "Startaplar",
    image: "/startup-pitch.png",
    description: "Yosh startaplar o'z loyihalarini investorlarga taqdim etadi",
  },
]

export default function Events() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="events" ref={ref} className="relative py-32 bg-secondary/30">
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
              <Calendar className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Yaqinlashayotgan tadbirlar</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Klub <span className="gradient-text">Tadbirlari</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Muntazam networking tadbirlari, seminarlar va konferensiyalar orqali o'z bilimingizni boyiting va yangi
              hamkorlar toping
            </p>
          </motion.div>

          {/* Events List */}
          <div className="space-y-6 lg:space-y-8">
            {events.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                <div className="glass-strong rounded-3xl overflow-hidden hover:scale-[1.01] transition-transform group">
                  <div className="grid md:grid-cols-5 gap-6 lg:gap-8 p-6 lg:p-8">
                    {/* Image */}
                    <div className="md:col-span-2 relative h-48 md:h-auto rounded-2xl overflow-hidden">
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4 glass-strong px-4 py-2 rounded-full">
                        <span className="text-sm font-medium text-primary">{event.category}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-3 flex flex-col justify-between">
                      <div className="space-y-3 lg:space-y-4">
                        <h3 className="text-2xl lg:text-3xl font-serif font-bold group-hover:text-primary transition-colors">
                          {event.title}
                        </h3>
                        <p className="text-sm lg:text-base text-muted-foreground leading-relaxed line-clamp-2">
                          {event.description}
                        </p>

                        {/* Event Details */}
                        <div className="grid sm:grid-cols-2 gap-3 lg:gap-4 pt-2 lg:pt-4">
                          <div className="flex items-center gap-3">
                            <div className="glass p-2 lg:p-3 rounded-full flex-shrink-0">
                              <Calendar className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs lg:text-sm text-muted-foreground">Sana va vaqt</p>
                              <p className="font-medium text-sm lg:text-base truncate">{event.date}</p>
                              <p className="text-xs lg:text-sm text-muted-foreground">{event.time}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="glass p-2 lg:p-3 rounded-full flex-shrink-0">
                              <MapPin className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs lg:text-sm text-muted-foreground">Joylashuv</p>
                              <p className="font-medium text-sm lg:text-base truncate">{event.location}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <div className="glass p-2 lg:p-3 rounded-full flex-shrink-0">
                              <Users className="w-4 h-4 lg:w-5 lg:h-5 text-primary" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-xs lg:text-sm text-muted-foreground">Ishtirokchilar</p>
                              <p className="font-medium text-sm lg:text-base">{event.attendees}+ tadbirkor</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 lg:pt-6 flex gap-3">
                        <Button
                          onClick={() => {
                            // Registration logic here
                          }}
                          className="bg-primary text-primary-foreground hover:bg-primary/90 group/btn flex-1 sm:flex-initial"
                        >
                          Ro'yxatdan o'tish
                          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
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
