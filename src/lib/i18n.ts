export type Lang = 'th' | 'en'

export const translations = {
  th: {
    nav: {
      home: 'หน้าหลัก',
      plans: 'แผนประกัน',
      whyUs: 'ทำไมต้องเรา',
      contact: 'ติดต่อเรา',
      langToggle: 'EN',
    },
    hero: {
      badge: 'ตัวแทนประกัน อลิอันซ์ อยุธยา',
      title: 'พยาบาลการเงิน',
      titleHighlight: 'ของคุณ',
      description:
        'ให้เราดูแลสุขภาพการเงินของคุณ เหมือนพยาบาลดูแลสุขภาพร่างกาย ด้วยแผนประกันที่เหมาะกับคุณและครอบครัว',
      cta: 'ดูแผนประกัน',
      ctaSecondary: 'ปรึกษาฟรี',
    },
    plans: {
      title: 'แผนประกันที่แนะนำ',
      subtitle: 'เลือกแผนที่เหมาะกับความต้องการและงบประมาณของคุณ',
      popular: 'ยอดนิยม',
      askUs: 'สอบถามรายละเอียด',
      bestFor: 'เหมาะสำหรับ',
      note: '* ราคาโดยประมาณ ขึ้นอยู่กับอายุและเงื่อนไข กรุณาติดต่อเพื่อรับใบเสนอราคาที่แม่นยำ',
      items: [
        {
          id: 'ipd',
          icon: '🏥',
          name: 'ประกันสุขภาพ IPD',
          tagline: 'ผู้ป่วยใน',
          description:
            'คุ้มครองค่าใช้จ่ายเมื่อต้องนอนโรงพยาบาล ไม่ว่าจะเป็นค่าห้อง ค่าแพทย์ ค่ายา และค่าผ่าตัด',
          price: 'เริ่มต้น ~1,500 บาท/ปี',
          tags: ['ค่าห้อง', 'ค่าแพทย์', 'ค่ายา', 'ค่าผ่าตัด'],
          bestFor: 'คนที่ต้องการคุ้มครองกรณีนอนโรงพยาบาลในราคาที่เข้าถึงได้',
          color: 'blue' as const,
        },
        {
          id: 'opd',
          icon: '💊',
          name: 'ประกันสุขภาพ OPD+IPD',
          tagline: 'ครอบคลุมทุกการรักษา',
          description:
            'คุ้มครองทั้งผู้ป่วยนอกและผู้ป่วยใน ตั้งแต่ไปพบแพทย์ทั่วไปจนถึงผ่าตัด ครบจบในแผนเดียว',
          price: 'เริ่มต้น ~3,500 บาท/ปี',
          tags: ['OPD', 'IPD', 'ฉุกเฉิน', 'ตรวจสุขภาพ'],
          bestFor: 'คนที่ต้องการความคุ้มครองสูงสุดครบทุกการรักษา',
          color: 'teal' as const,
          popular: true,
        },
        {
          id: 'ci',
          icon: '❤️',
          name: 'ประกันโรคร้ายแรง',
          tagline: 'CI — เงินก้อนเมื่อป่วยหนัก',
          description:
            'รับเงินก้อนทันทีเมื่อตรวจพบโรคร้ายแรง เช่น มะเร็ง โรคหัวใจ หลอดเลือดสมอง เพื่อรักษาโดยไม่กังวลเรื่องค่าใช้จ่าย',
          price: 'เริ่มต้น ~2,000 บาท/ปี',
          tags: ['มะเร็ง', 'โรคหัวใจ', 'อัมพาต', 'เงินก้อน'],
          bestFor: 'คนอายุ 30 ปีขึ้นไป หรือมีประวัติครอบครัวเป็นโรคร้ายแรง',
          color: 'rose' as const,
        },
        {
          id: 'pa',
          icon: '🛡️',
          name: 'ประกันอุบัติเหตุ',
          tagline: 'PA — คุ้มครองทุกที่ทุกเวลา',
          description:
            'คุ้มครองอุบัติเหตุในชีวิตประจำวัน รับค่าชดเชยกรณีบาดเจ็บ พิการ หรือเสียชีวิต เบี้ยต่ำ คุ้มค่า',
          price: 'เริ่มต้น ~500 บาท/ปี',
          tags: ['อุบัติเหตุ', 'พิการ', 'เสียชีวิต', 'บาดเจ็บ'],
          bestFor: 'ทุกคน โดยเฉพาะคนขับรถ ทำงานกลางแจ้ง หรือมีบุตรหลาน',
          color: 'amber' as const,
        },
      ],
    },
    whyUs: {
      title: 'ทำไมต้องเลือกเรา?',
      subtitle: 'เราไม่ได้แค่ขายประกัน แต่ดูแลคุณเหมือนพยาบาลดูแลคนไข้',
      items: [
        {
          icon: '🩺',
          title: 'วิเคราะห์ตามสุขภาพจริง',
          description:
            'ด้วยพื้นฐานความรู้ด้านสุขภาพ ช่วยวิเคราะห์แผนที่เหมาะกับสุขภาพและไลฟ์สไตล์ของคุณที่สุด',
        },
        {
          icon: '💬',
          title: 'ปรึกษาก่อน ไม่กดดัน',
          description: 'ไม่รีบขาย ไม่กดดัน พร้อมตอบทุกคำถามจนคุณมั่นใจ 100%',
        },
        {
          icon: '🤝',
          title: 'ดูแลต่อเนื่องหลังซื้อ',
          description: 'ช่วยเคลมประกัน แนะนำโรงพยาบาลในเครือ และอัปเดตแผนเมื่อชีวิตเปลี่ยน',
        },
        {
          icon: '⚡',
          title: 'ตอบไว ทำเร็ว',
          description: 'ติดต่อได้ตลอด ไม่ต้องรอนาน เพราะสุขภาพไม่มีวันหยุด',
        },
      ],
    },
    agent: {
      sectionTitle: 'ตัวแทนของคุณ',
      name: 'นวพร เด่นดวง',
      nickname: 'Rinlyn',
      role: 'พยาบาลการเงิน | ตัวแทนประกัน อลิอันซ์ อยุธยา',
      description:
        'ด้วยความเชื่อว่าทุกคนควรมีหลักประกันที่มั่นคง จึงพร้อมให้คำปรึกษาและเลือกแผนประกันที่เหมาะสมกับคุณที่สุด เหมือนพยาบาลที่ดูแลสุขภาพ เราดูแลสุขภาพการเงินของคุณ',
      licenseLabel: 'ผู้มีใบอนุญาตตัวแทนประกันชีวิต',
    },
    contact: {
      title: 'ติดต่อเรา',
      subtitle: 'ให้คำปรึกษาฟรี ไม่มีค่าใช้จ่าย',
      phone: '065-516-5497',
      rawPhone: '0655165497',
      lineId: '@rinlyn',
      phoneLabel: 'โทรศัพท์',
      lineLabel: 'LINE',
      callCta: 'โทรหาเรา',
      lineCta: 'เพิ่มเพื่อน LINE',
      orText: 'หรือ',
    },
    footer: {
      tagline: 'พยาบาลการเงินของคุณ',
      company: 'ตัวแทนประกัน อลิอันซ์ อยุธยา',
      rights: '© 2025 Rinlyn Wealth. สงวนลิขสิทธิ์',
      disclaimer:
        'เว็บไซต์นี้จัดทำโดยตัวแทนประกันชีวิต มิใช่ บริษัท อลิอันซ์ อยุธยา ประกันชีวิต จำกัด (มหาชน) โดยตรง',
    },
    seo: {
      title: 'Rinlyn | พยาบาลการเงิน ตัวแทนประกัน อลิอันซ์ อยุธยา',
      description:
        'ปรึกษาประกันสุขภาพ ประกันชีวิต อลิอันซ์ อยุธยา กับนวพร เด่นดวง (Rinlyn) พยาบาลการเงินของคุณ วิเคราะห์แผนที่เหมาะกับคุณฟรี โทร 065-516-5497',
      keywords:
        'ประกันสุขภาพ อลิอันซ์ อยุธยา, ตัวแทนประกัน, ประกัน OPD IPD, ประกันโรคร้ายแรง, ประกันอุบัติเหตุ, Allianz Ayudhya, Rinlyn',
    },
  },
  en: {
    nav: {
      home: 'Home',
      plans: 'Plans',
      whyUs: 'Why Us',
      contact: 'Contact',
      langToggle: 'ไทย',
    },
    hero: {
      badge: 'Allianz Ayudhya Insurance Agent',
      title: 'Your Financial',
      titleHighlight: 'Nurse',
      description:
        "Let us care for your financial health just like a nurse cares for your physical health. Find the insurance plan that's right for you and your family.",
      cta: 'View Plans',
      ctaSecondary: 'Free Consultation',
    },
    plans: {
      title: 'Recommended Plans',
      subtitle: 'Choose the plan that fits your needs and budget',
      popular: 'Popular',
      askUs: 'Get Details',
      bestFor: 'Best for',
      note: '* Estimated prices vary by age and conditions. Contact us for an accurate quote.',
      items: [
        {
          id: 'ipd',
          icon: '🏥',
          name: 'Inpatient (IPD) Insurance',
          tagline: 'Hospital Admission Coverage',
          description:
            'Covers room & board, doctor fees, medication, and surgery costs when you are admitted to hospital.',
          price: 'From ~1,500 THB/year',
          tags: ['Room & Board', 'Doctor Fees', 'Medication', 'Surgery'],
          bestFor: 'Those seeking hospital admission coverage at an accessible price',
          color: 'blue' as const,
        },
        {
          id: 'opd',
          icon: '💊',
          name: 'OPD + IPD Insurance',
          tagline: 'Full Healthcare Coverage',
          description:
            'Covers both outpatient visits and hospital admissions — from everyday doctor visits to major surgery.',
          price: 'From ~3,500 THB/year',
          tags: ['Outpatient', 'Inpatient', 'Emergency', 'Check-up'],
          bestFor: 'Those who want maximum coverage for all types of medical care',
          color: 'teal' as const,
          popular: true,
        },
        {
          id: 'ci',
          icon: '❤️',
          name: 'Critical Illness Insurance',
          tagline: 'CI — Lump Sum on Diagnosis',
          description:
            'Receive a lump sum immediately upon diagnosis of cancer, heart disease, stroke, or other critical illnesses.',
          price: 'From ~2,000 THB/year',
          tags: ['Cancer', 'Heart Disease', 'Stroke', 'Lump Sum'],
          bestFor: 'People 30+ or those with family history of critical illness',
          color: 'rose' as const,
        },
        {
          id: 'pa',
          icon: '🛡️',
          name: 'Personal Accident (PA)',
          tagline: 'PA — 24/7 Accident Protection',
          description:
            'Covers everyday accidents with compensation for injury, disability, or death. Low premium, high value.',
          price: 'From ~500 THB/year',
          tags: ['Accident', 'Disability', 'Death', 'Injury'],
          bestFor: 'Everyone — especially drivers, outdoor workers, and parents',
          color: 'amber' as const,
        },
      ],
    },
    whyUs: {
      title: 'Why Choose Us?',
      subtitle: "We don't just sell insurance — we care for you like a nurse cares for a patient.",
      items: [
        {
          icon: '🩺',
          title: 'Health-Based Analysis',
          description:
            'Using healthcare knowledge, we analyze which plan best fits your health profile and lifestyle.',
        },
        {
          icon: '💬',
          title: 'Consult First, No Pressure',
          description: 'No rush, no pressure. We answer every question until you are 100% confident.',
        },
        {
          icon: '🤝',
          title: 'Ongoing After-Sales Care',
          description: 'We assist with claims, recommend network hospitals, and review your plan as life changes.',
        },
        {
          icon: '⚡',
          title: 'Fast Response',
          description: "Always reachable. We understand that health doesn't take a day off.",
        },
      ],
    },
    agent: {
      sectionTitle: 'Your Agent',
      name: 'Nawaporn Dendung',
      nickname: 'Rinlyn',
      role: 'Financial Nurse | Allianz Ayudhya Insurance Agent',
      description:
        'Believing everyone deserves financial security, I am ready to advise and find the insurance plan that fits you best — caring for your financial health just like a nurse cares for your physical health.',
      licenseLabel: 'Licensed Life Insurance Agent',
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Free consultation — no charge',
      phone: '065-516-5497',
      rawPhone: '0655165497',
      lineId: '@rinlyn',
      phoneLabel: 'Phone',
      lineLabel: 'LINE',
      callCta: 'Call Us',
      lineCta: 'Add on LINE',
      orText: 'or',
    },
    footer: {
      tagline: 'Your Financial Nurse',
      company: 'Allianz Ayudhya Insurance Agent',
      rights: '© 2025 Rinlyn Wealth. All rights reserved.',
      disclaimer:
        'This website is operated by an independent insurance agent and is not directly affiliated with Allianz Ayudhya Life Assurance PCL.',
    },
    seo: {
      title: 'Rinlyn | Financial Nurse — Allianz Ayudhya Insurance Agent',
      description:
        'Consult on health and life insurance with Nawaporn Dendung (Rinlyn), your Financial Nurse. Free plan analysis. Call 065-516-5497.',
      keywords:
        'Allianz Ayudhya insurance, health insurance Thailand, life insurance agent, OPD IPD insurance, critical illness, personal accident',
    },
  },
} as const

export type Translations = (typeof translations)['th']
