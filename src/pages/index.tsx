import Head from 'next/head'
import { useLang } from '@/contexts/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Plans from '@/components/Plans'
import WhyUs from '@/components/WhyUs'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  const { t, lang } = useLang()
  const seo = t.seo

  return (
    <>
      <Head>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content={lang === 'th' ? 'th_TH' : 'en_US'} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <link rel="canonical" href="https://burinboo256.github.io/rinlynwealthallianz/" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'Rinlyn Wealth — Allianz Ayudhya Insurance Agent',
              description: seo.description,
              telephone: '+66655165497',
              url: 'https://burinboo256.github.io/rinlynwealthallianz/',
              address: { '@type': 'PostalAddress', addressCountry: 'TH' },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+66655165497',
                contactType: 'customer service',
                availableLanguage: ['Thai', 'English'],
              },
            }),
          }}
        />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <Plans />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
