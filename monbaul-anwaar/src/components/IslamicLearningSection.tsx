"use client"

import { motion } from "framer-motion"
import { BookText, BookHeart, BookMarked, BookA, Quote } from "lucide-react"

const resources = [
  {
    title: "Quran & Tajweed",
    arabic: "القرآن والتجويد",
    description:
      "Learn Quran recitation with proper Tajweed rules and understanding of Tafsir.",
    image:
      "https://images.unsplash.com/photo-1609599002809-1f889a413e0c?q=80&w=600&auto=format&fit=crop",
    icon: BookText,
  },
  {
    title: "Arabic Language",
    arabic: "اللغة العربية",
    description:
      "Master Arabic grammar (Nahw), morphology (Sarf), and rhetoric (Balaghah).",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop",
    icon: BookA,
  },
  {
    title: "Hadith Studies",
    arabic: "الحديث الشريف",
    description:
      "Study of Prophetic traditions including authentication, commentary, and application.",
    image:
      "https://images.unsplash.com/photo-1585145489827-1e5d0d1fdcb8?q=80&w=600&auto=format&fit=crop",
    icon: BookHeart,
  },
  {
    title: "Fiqh & Islamic Law",
    arabic: "الفقه الإسلامي",
    description:
      "Comprehensive study of Islamic jurisprudence across the major schools of thought.",
    image:
      "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=600&auto=format&fit=crop",
    icon: BookMarked,
  },
]

export default function IslamicLearningSection() {
  return (
    <section id="about" className="bg-[#E8F5E9] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <span className="inline-block rounded-full bg-[#0F7B3F] px-4 py-1.5 text-xs font-semibold text-white">
            Islamic Learning
          </span>
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-[#D4AF37]" />
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-[#333] sm:text-4xl">
              Islamic Studies Resource Center
            </h2>
            <div className="h-px w-12 bg-[#D4AF37]" />
          </div>
          <p
            className="mx-auto mt-4 font-[family-name:var(--font-arabic)] text-2xl text-[#0F7B3F]"
            dir="rtl"
          >
            وَمَنْ أَحْسَنُ قَوْلًا مِمَّنْ دَعَا إِلَى اللَّهِ وَعَمِلَ صَالِحًا
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-[#666]">
            <Quote className="h-4 w-4 text-[#D4AF37]" />
            <p className="text-sm italic">Quran 41:33 - Who is better in speech than one who calls to Allah?</p>
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {resources.map((resource, index) => {
            const Icon = resource.icon
            return (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group overflow-hidden rounded-xl bg-white shadow-md transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden sm:h-56">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${resource.image}')` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]">
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-[family-name:var(--font-heading)] text-lg font-semibold text-white">
                        {resource.title}
                      </h3>
                      <p
                        className="font-[family-name:var(--font-arabic)] text-sm text-[#D4AF37]"
                        dir="rtl"
                      >
                        {resource.arabic}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm leading-relaxed text-[#666]">
                    {resource.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-xl bg-[#0F7B3F] p-8 text-center sm:p-12"
        >
          <p
            className="mb-4 font-[family-name:var(--font-arabic)] text-3xl text-[#D4AF37]"
            dir="rtl"
          >
            خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
          </p>
          <p className="text-sm italic text-white/80">
            &ldquo;The best among you are those who learn the Quran and teach it.&rdquo;
          </p>
          <p className="mt-1 text-xs text-white/60">Sahih al-Bukhari</p>
        </motion.div>
      </div>
    </section>
  )
}
