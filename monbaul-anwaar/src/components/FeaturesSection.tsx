"use client"

import { motion } from "framer-motion"
import {
  UserCircle,
  LayoutDashboard,
  FileCheck,
  CalendarCheck,
  Users,
  BookOpen,
} from "lucide-react"

const features = [
  {
    title: "Student Portal",
    description:
      "Access your results, attendance, assignments, and learning materials all in one place.",
    icon: UserCircle,
    color: "#0F7B3F",
    bgColor: "#E8F5E9",
  },
  {
    title: "Teacher Dashboard",
    description:
      "Manage classes, upload results, take attendance, and communicate with ease.",
    icon: LayoutDashboard,
    color: "#0F7B3F",
    bgColor: "#E8F5E9",
  },
  {
    title: "Online Results",
    description: "View and download examination results instantly with detailed performance analytics.",
    icon: FileCheck,
    color: "#D4AF37",
    bgColor: "#FFF8E1",
  },
  {
    title: "Attendance Tracking",
    description:
      "Monitor attendance records with real-time updates and comprehensive reports.",
    icon: CalendarCheck,
    color: "#0F7B3F",
    bgColor: "#E8F5E9",
  },
  {
    title: "Parent Access",
    description:
      "Stay informed with your child's academic progress, attendance, and school announcements.",
    icon: Users,
    color: "#D4AF37",
    bgColor: "#FFF8E1",
  },
  {
    title: "Islamic Learning Resources",
    description:
      "Access Quran verses, Hadith, Arabic lessons, and Islamic educational materials.",
    icon: BookOpen,
    color: "#0F7B3F",
    bgColor: "#E8F5E9",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function FeaturesSection() {
  return (
    <section id="academics" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full bg-[#E8F5E9] px-4 py-1.5 text-xs font-semibold text-[#0F7B3F]">
            Our Features
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-heading)] text-3xl font-bold text-[#333] sm:text-4xl">
            Everything You Need in One Portal
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#666]">
            Comprehensive tools designed for students, teachers, parents, and administrators to
            manage the entire school experience seamlessly.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="group rounded-xl border border-[#e0e0e0] bg-white p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg"
                  style={{ backgroundColor: feature.bgColor }}
                >
                  <Icon className="h-6 w-6" style={{ color: feature.color }} />
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-heading)] text-lg font-semibold text-[#333]">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#666]">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
