"use client"

import Link from "next/link"
import { useState } from "react"
import Logo from "./logo"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="border-b border-border sticky top-0 z-50 bg-background/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Logo />
            </div>
            <div>
              <div className="font-bold text-sm bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">
                DeSci Tallinn
              </div>
              <div className="text-xs text-muted-foreground">by FromScroobles</div>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#about" className="text-sm hover:text-red-600 transition-colors duration-200">
            About
          </Link>
          <Link href="#features" className="text-sm hover:text-red-600 transition-colors duration-200">
            Program
          </Link>
          <Link href="#packages" className="text-sm hover:text-red-600 transition-colors duration-200">
            Tickets
          </Link>
          <Link href="#sponsors" className="text-sm hover:text-red-600 transition-colors duration-200">
            Sponsor
          </Link>
          <button className="px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-medium hover:shadow-lg hover:scale-105 transition-all duration-200">
            Apply Now
          </button>
        </nav>

        <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isMenuOpen && (
        <nav className="md:hidden border-t border-border p-4 flex flex-col gap-4 bg-gradient-to-b from-background to-background/50">
          <Link href="#about" className="text-sm hover:text-red-600 transition-colors">
            About
          </Link>
          <Link href="#features" className="text-sm hover:text-red-600 transition-colors">
            Program
          </Link>
          <Link href="#packages" className="text-sm hover:text-red-600 transition-colors">
            Tickets
          </Link>
          <Link href="#sponsors" className="text-sm hover:text-red-600 transition-colors">
            Sponsor
          </Link>
          <button className="w-full px-6 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-full text-sm font-medium hover:shadow-lg transition-all">
            Apply Now
          </button>
        </nav>
      )}
    </header>
  )
}
