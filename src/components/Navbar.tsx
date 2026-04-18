'use client'
import { useState } from 'react'
import { useLang } from '@/contexts/LanguageContext'

export default function Navbar() {
  const { t, toggle } = useLang()
  const [open, setOpen] = useState(false)

  const links = [
    { label: t.nav.home, href: '#hero' },
    { label: t.nav.plans, href: '#plans' },
    { label: t.nav.whyUs, href: '#why-us' },
    { label: t.nav.contact, href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 font-bold text-brand-blue">
          <span className="text-xl">💙</span>
          <span className="text-lg">Rinlyn</span>
          <span className="hidden sm:inline text-xs font-normal text-gray-500 border-l border-gray-300 pl-2 ml-1">
            พยาบาลการเงิน
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-gray-600 hover:text-brand-blue transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={toggle}
            className="text-xs font-semibold px-3 py-1.5 border border-brand-blue text-brand-blue rounded-full hover:bg-brand-blue hover:text-white transition-colors"
          >
            {t.nav.langToggle}
          </button>
          <a
            href="#contact"
            className="text-sm font-semibold px-4 py-2 bg-brand-gold text-white rounded-full hover:bg-yellow-500 transition-colors shadow-sm"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>

        {/* Mobile: lang toggle + hamburger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggle}
            className="text-xs font-semibold px-3 py-1.5 border border-brand-blue text-brand-blue rounded-full"
          >
            {t.nav.langToggle}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className="p-2 text-gray-600"
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm text-gray-700 py-2 border-b border-gray-50"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-sm font-semibold text-center px-4 py-2 bg-brand-gold text-white rounded-full mt-1"
          >
            {t.hero.ctaSecondary}
          </a>
        </div>
      )}
    </nav>
  )
}
