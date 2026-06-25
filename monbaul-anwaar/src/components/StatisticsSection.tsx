"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users, BookOpen, School, Award } from "lucide-react"
import CountUp from "./CountUp"

const stats = [
  { icon: Users, value: 1250, label: "Total Students", suffix: "+" },
  { icon: BookOpen, value: 85, label: "Teachers", suffix: "+" },
  { icon: School, value: 30, label: "Classes", suffix: "+" },
  { icon: Award, value: 15, label: "Years of Excellence", suffix: "+" },
]

export default function StatisticsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative overflow-hidden bg-[#0F7B3F] py-20">
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1609599002809-1f889a413e0c?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </div>

      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white sm:text-4xl">
            Our School in Numbers
          </h2>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[#D4AF37]" />
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center rounded-xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-sm"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#D4AF37]/20">
                  <Icon className="h-8 w-8 text-[#D4AF37]" />
                </div>
                <span className="font-[family-name:var(--font-heading)] text-4xl font-bold text-white">
                  {isInView ? <CountUp end={stat.value} duration={2.5} /> : 0}
                  {stat.suffix}
                </span>
                <span className="mt-2 text-sm text-white/80">
                  {stat.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
