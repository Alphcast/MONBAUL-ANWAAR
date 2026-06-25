"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { BookOpen, Menu, X, LogIn, ChevronDown } from "lucide-react"
import Link from "next/link"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "Results Portal", href: "#results" },
  { label: "News & Events", href: "#news" },
  { label: "Contact Us", href: "#contact" },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F7B3F]">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-[#0F7B3F] font-[family-name:var(--font-heading)]">
              Mahdu MONBAUL ANWAAR
            </span>
            <span className="text-xs text-[#333] font-[family-name:var(--font-arabic)]" dir="rtl">
              معهد منبع الأنوار
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#333] transition-colors hover:text-[#0F7B3F]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative">
            <button
              onClick={() => setLoginOpen(!loginOpen)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#0F7B3F] bg-white px-3 py-2 text-sm font-medium text-[#0F7B3F] transition-all hover:bg-[#E8F5E9]"
            >
              <LogIn className="h-4 w-4" />
              Login
              <ChevronDown className={`h-3 w-3 transition-transform ${loginOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {loginOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full mt-2 w-44 rounded-lg border border-border bg-white p-1 shadow-lg"
                >
                  {["Student Login", "Teacher Login", "Admin Login"].map((role) => (
                    <Link
                      key={role}
                      href={`/${role.toLowerCase().replace(" ", "-")}`}
                      className="block rounded-md px-3 py-2 text-sm text-[#333] transition-colors hover:bg-[#E8F5E9] hover:text-[#0F7B3F]"
                    >
                      {role}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#333] lg:hidden"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border bg-white lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm font-medium text-[#333] transition-colors hover:bg-[#E8F5E9] hover:text-[#0F7B3F]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="border-t border-border pt-3">
                <p className="mb-2 px-3 text-xs font-semibold uppercase text-[#666]">
                  Login
                </p>
                {["Student Login", "Teacher Login", "Admin Login"].map((role) => (
                  <Link
                    key={role}
                    href={`/${role.toLowerCase().replace(" ", "-")}`}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-[#333] transition-colors hover:bg-[#E8F5E9] hover:text-[#0F7B3F]"
                  >
                    {role}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
