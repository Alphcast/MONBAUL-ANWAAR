"use client"

import { motion } from "framer-motion"
import { ArrowRight, GraduationCap, BookOpen } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1609599002809-1f889a413e0c?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F7B3F]/90 via-[#0F7B3F]/70 to-black/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm text-white backdrop-blur-sm">
              <BookOpen className="h-4 w-4 text-[#D4AF37]" />
              <span className="font-[family-name:var(--font-arabic)] text-lg" dir="rtl">
                رَبِّ زِدْنِي عِلْمًا
              </span>
              <span className="text-white/60">|</span>
              <span className="italic text-white/90">&ldquo;My Lord, Increase Me In Knowledge&rdquo;</span>
            </div>

            <h1 className="font-[family-name:var(--font-heading)] text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Mahdu MONBAUL ANWAAR
            </h1>

            <p className="mt-4 mb-2 font-[family-name:var(--font-arabic)] text-2xl text-[#D4AF37]" dir="rtl">
              معهد منبع الأنوار
            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
              A Modern Islamic School Management Portal Empowering Education Through Knowledge,
              Excellence, and Islamic Values.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="#results"
                className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#0F7B3F] transition-all hover:bg-[#B8960E]"
              >
                <GraduationCap className="h-4 w-4" />
                Check Results
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#admissions"
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-transparent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Student Login
              </Link>
              <Link
                href="#admissions"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#0F7B3F] transition-all hover:bg-white/90"
              >
                Apply for Admission
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-2xl bg-[#D4AF37]/20 blur-xl" />
              <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
                <div className="p-8 text-center">
                  <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#D4AF37]/30">
                    <BookOpen className="h-12 w-12 text-[#D4AF37]" />
                  </div>
                  <p className="mb-4 font-[family-name:var(--font-arabic)] text-3xl leading-relaxed text-white" dir="rtl">
                    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                  </p>
                  <p className="mb-4 font-[family-name:var(--font-arabic)] text-2xl leading-relaxed text-[#D4AF37]" dir="rtl">
                    اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ
                  </p>
                  <p className="text-sm italic text-white/70">Surah Al-Alaq, 96:1</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
