import { BookOpen, Mail, Phone, MapPin } from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "Results Portal", href: "#results" },
  { label: "News & Events", href: "#news" },
  { label: "Contact Us", href: "#contact" },
]

const resourceLinks = [
  { label: "Student Portal", href: "#" },
  { label: "Teacher Portal", href: "#" },
  { label: "Parent Portal", href: "#" },
  { label: "Admin Login", href: "#" },
  { label: "Quran Learning", href: "#" },
  { label: "Arabic Studies", href: "#" },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F7B3F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]">
                <BookOpen className="h-5 w-5 text-[#0F7B3F]" />
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-white font-[family-name:var(--font-heading)]">
                  Mahdu MONBAUL ANWAAR
                </span>
                <span className="text-xs text-[#D4AF37] font-[family-name:var(--font-arabic)]" dir="rtl">
                  معهد منبع الأنوار
                </span>
              </div>
            </div>
            <p className="mb-6 text-sm leading-relaxed text-white/70">
              Empowering Education Through Knowledge, Excellence, and Islamic Values.
            </p>
            <div className="flex gap-3">
              {["facebook", "twitter", "instagram", "youtube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs capitalize text-white/80 transition-all hover:bg-[#D4AF37] hover:text-white"
                >
                  {social[0].toUpperCase()}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
              Resources
            </h3>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-[family-name:var(--font-heading)] text-sm font-semibold uppercase tracking-wider text-[#D4AF37]">
              Contact Us
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span className="text-sm text-white/70">
                  Islamic School Road, Knowledge City, Education District
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <a
                  href="mailto:info@monbaulanwaar.edu"
                  className="text-sm text-white/70 transition-colors hover:text-[#D4AF37]"
                >
                  info@monbaulanwaar.edu
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#D4AF37]" />
                <span className="text-sm text-white/70">+234 800 000 0000</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-xs text-white/60">
            &copy; 2026 Mahdu MONBAUL ANWAAR. All Rights Reserved.
          </p>
          <p
            className="text-xs text-white/40 font-[family-name:var(--font-arabic)]"
            dir="rtl"
          >
            معهد منبع الأنوار - بوابة الإدارة التعليمية الإسلامية
          </p>
        </div>
      </div>
    </footer>
  )
}
