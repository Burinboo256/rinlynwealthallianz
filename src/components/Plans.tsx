'use client'
import { useLang } from '@/contexts/LanguageContext'

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: 'bg-blue-100',
    tag: 'bg-blue-100 text-blue-700',
    btn: 'bg-brand-blue text-white hover:bg-blue-800',
  },
  teal: {
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    icon: 'bg-teal-100',
    tag: 'bg-teal-100 text-teal-700',
    btn: 'bg-teal-600 text-white hover:bg-teal-700',
  },
  rose: {
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    icon: 'bg-rose-100',
    tag: 'bg-rose-100 text-rose-700',
    btn: 'bg-rose-600 text-white hover:bg-rose-700',
  },
  amber: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: 'bg-amber-100',
    tag: 'bg-amber-100 text-amber-700',
    btn: 'bg-amber-500 text-white hover:bg-amber-600',
  },
}

export default function Plans() {
  const { t } = useLang()

  return (
    <section id="plans" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-blue mb-3">{t.plans.title}</h2>
          <p className="text-gray-500 max-w-xl mx-auto">{t.plans.subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.plans.items.map((plan) => {
            const c = colorMap[plan.color]
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col rounded-2xl border-2 p-6 shadow-sm hover:shadow-lg transition-shadow ${c.bg} ${c.border}`}
              >
                {'popular' in plan && plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-brand-gold text-white text-xs font-bold rounded-full shadow">
                      ⭐ {t.plans.popular}
                    </span>
                  </div>
                )}

                <div className={`w-12 h-12 rounded-xl ${c.icon} flex items-center justify-center text-2xl mb-4`}>
                  {plan.icon}
                </div>

                <h3 className="font-bold text-gray-900 text-base mb-1">{plan.name}</h3>
                <p className="text-xs text-gray-400 mb-3">{plan.tagline}</p>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1">{plan.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {plan.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.tag}`}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="text-xs text-gray-500 mb-4 border-t border-gray-200 pt-3">
                  <span className="font-medium">{t.plans.bestFor}:</span> {plan.bestFor}
                </div>

                <div className="font-bold text-gray-900 text-sm mb-4">{plan.price}</div>

                <a
                  href="#contact"
                  className={`block text-center text-sm font-semibold py-2.5 rounded-xl transition-colors ${c.btn}`}
                >
                  {t.plans.askUs}
                </a>
              </div>
            )
          })}
        </div>

        <p className="text-center text-xs text-gray-400 mt-8">{t.plans.note}</p>
      </div>
    </section>
  )
}
