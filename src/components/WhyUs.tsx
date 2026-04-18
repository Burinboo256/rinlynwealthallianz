'use client'
import { useLang } from '@/contexts/LanguageContext'

export default function WhyUs() {
  const { t } = useLang()

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-blue mb-3">{t.whyUs.title}</h2>
          <p className="text-gray-500 max-w-xl mx-auto">{t.whyUs.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.whyUs.items.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-2xl border border-gray-100 hover:border-brand-blue/30 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="font-bold text-gray-900 mb-2 text-sm">{item.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Agent profile */}
        <div className="bg-gradient-to-br from-brand-blue to-[#005ab3] rounded-3xl p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8 text-white shadow-xl">
          <div className="flex-shrink-0 w-28 h-28 rounded-full bg-gradient-to-br from-brand-teal to-brand-gold flex items-center justify-center text-5xl shadow-lg">
            🩺
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="text-brand-gold text-sm font-semibold mb-1 uppercase tracking-wider">
              {t.agent.sectionTitle}
            </p>
            <h3 className="text-2xl font-bold mb-1">{t.agent.name}</h3>
            <p className="text-brand-teal text-sm mb-3">{t.agent.role}</p>
            <p className="text-blue-100 text-sm leading-relaxed max-w-lg">{t.agent.description}</p>
            <span className="inline-block mt-4 text-xs bg-white/10 border border-white/20 px-3 py-1 rounded-full text-blue-200">
              ✅ {t.agent.licenseLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
