"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "Business Clubga qanday a'zo bo'lish mumkin?",
    answer:
      "A'zo bo'lish uchun saytimizda ariza to'ldiring yoki bizga qo'ng'iroq qiling. Arizangiz ko'rib chiqilgandan so'ng, siz bilan bog'lanamiz va keyingi qadamlar haqida ma'lumot beramiz. A'zolik jarayoni odatda 5-7 ish kunini oladi.",
  },
  {
    question: "A'zolik narxi qancha?",
    answer:
      "A'zolik narxi turli paketlarda mavjud: Standart ($500/yil), Premium ($1,000/yil) va VIP ($2,500/yil). Har bir paket turli imkoniyatlar va afzalliklarni o'z ichiga oladi. Batafsil ma'lumot uchun bizga murojaat qiling.",
  },
  {
    question: "Qanday tadbirlar o'tkaziladi?",
    answer:
      "Biz har oyda turli xil tadbirlar o'tkazamiz: networking kechalari, biznes seminarlar, training dasturlar, konferensiyalar va VIP tadbirlar. O'rtacha har oyda 4-5 ta tadbir bo'lib, ularning barchasi a'zolar uchun bepul yoki chegirmali narxlarda mavjud.",
  },
  {
    question: "Kimlar a'zo bo'lishi mumkin?",
    answer:
      "Bizning klubimiz har qanday sohalarda faoliyat yurituvchi tadbirkorlar, biznes egalari, yuqori menejerlar va investorlar uchun ochiq. Asosiy talab - faol biznes bilan shug'ullanish va rivojlanishga intilish.",
  },
  {
    question: "Klub qanday afzalliklar beradi?",
    answer:
      "A'zolar networking imkoniyatlari, ekskluziv tadbirlarga kirish, biznes resurslarga yo'l, mentorlik dasturlari, hamkorlik imkoniyatlari, va ko'plab boshqa afzalliklardan foydalanadilar. Bundan tashqari, siz tajribali biznes liderlar bilan bevosita muloqot qilish imkoniyatiga ega bo'lasiz.",
  },
]

export default function FAQ() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="faq" ref={ref} className="relative py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <div className="inline-flex items-center gap-2 glass px-6 py-3 rounded-full mb-6">
              <HelpCircle className="w-5 h-5 text-primary" />
              <span className="text-sm font-medium">Savol-Javob</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-serif font-bold mb-6">
              Tez-tez <span className="gradient-text">so'raladigan savollar</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Klubimiz haqida eng ko'p so'raladigan savollarga javoblar
            </p>
          </motion.div>

          {/* FAQ Accordion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-strong rounded-3xl p-8"
          >
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-border last:border-0">
                  <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
