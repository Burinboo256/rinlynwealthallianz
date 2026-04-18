'use client'
import { useLang } from '@/contexts/LanguageContext'

export default function Hero() {
  const { t, lang } = useLang()

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-brand-blue via-[#004fa3] to-[#006bb3] pt-16"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-brand-teal/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-brand-gold/10 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 flex flex-col md:flex-row items-center gap-12">
        {/* Text side */}
        <div className="flex-1 text-center md:text-left">
          <span className="inline-block px-4 py-1.5 bg-brand-teal/20 border border-brand-teal/40 text-brand-teal text-sm font-medium rounded-full mb-6">
            {t.hero.badge}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
            {t.hero.title}
            <br />
            <span className="text-brand-gold">{t.hero.titleHighlight}</span>
          </h1>
          <p className="text-lg text-blue-100 max-w-lg mb-8 leading-relaxed">
            {t.hero.description}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#plans"
              className="px-8 py-3.5 bg-brand-gold text-white font-semibold rounded-full shadow-lg hover:bg-yellow-500 transition-all hover:scale-105 text-center"
            >
              {t.hero.cta}
            </a>
            <a
              href="#contact"
              className="px-8 py-3.5 bg-white/10 border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all text-center"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Card side */}
        <div className="flex-shrink-0 w-72 sm:w-80">
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-8 text-center shadow-2xl">
            {/* Avatar placeholder */}
            <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-brand-teal to-brand-gold flex items-center justify-center text-4xl shadow-lg">
              🩺
            </div>
            <div className="text-white font-bold text-xl mb-1">{t.agent.name}</div>
            <div className="text-brand-gold text-sm font-medium mb-3">
              &ldquo;{t.agent.nickname}&rdquo;
            </div>
            <div className="text-blue-200 text-xs leading-relaxed mb-5">{t.agent.role}</div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 text-center">
              {[
                { num: '4', label: lang === 'th' ? 'แผนแนะนำ' : 'Plans' },
                { num: '100%', label: lang === 'th' ? 'ฟรีปรึกษา' : 'Free Consult' },
              ].map((s) => (
                <div key={s.label} className="bg-white/10 rounded-xl p-3">
                  <div className="text-white font-bold text-lg">{s.num}</div>
                  <div className="text-blue-200 text-xs">{s.label}</div>
                </div>
              ))}
            </div>

            <a
              href={`tel:${t.contact.rawPhone}`}
              className="mt-5 flex items-center justify-center gap-2 text-sm text-brand-gold hover:text-yellow-300 transition-colors font-medium"
            >
              <span>📞</span>
              <span>{t.contact.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce text-white/50">
        <span className="text-xs">↓</span>
      </div>
    </section>
  )
}
