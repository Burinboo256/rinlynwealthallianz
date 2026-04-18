'use client'
import { useLang } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="bg-brand-blue text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-6">
          <div className="text-center sm:text-left">
            <div className="flex items-center gap-2 font-bold text-lg mb-1 justify-center sm:justify-start">
              <span>💙</span>
              <span>Rinlyn Wealth</span>
            </div>
            <p className="text-blue-200 text-sm">{t.footer.tagline}</p>
            <p className="text-blue-300 text-xs mt-1">{t.footer.company}</p>
          </div>

          <div className="flex gap-4">
            <a
              href={`tel:${t.contact.rawPhone}`}
              className="flex items-center gap-2 text-sm text-blue-200 hover:text-white transition-colors"
            >
              📞 {t.contact.phone}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 space-y-2 text-center">
          <p className="text-blue-300 text-xs">{t.footer.disclaimer}</p>
          <p className="text-blue-400 text-xs">{t.footer.rights}</p>
        </div>
      </div>
    </footer>
  )
}
