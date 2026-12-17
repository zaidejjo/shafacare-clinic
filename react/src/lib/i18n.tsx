import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react";
import { useRouterState, useNavigate } from "@tanstack/react-router";

export type Lang = "en" | "ar";

type Dict = typeof en;

const en = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    products: "Products",
    doctors: "Doctors",
    contact: "Contact",
  },
  actions: {
    book: "Book appointment",
    callNow: "Call now",
    whatsapp: "WhatsApp",
    directions: "Get directions",
    explore: "Explore services",
    learnMore: "Learn more",
  },
  hero: {
    badge: "Trusted family clinic",
    title: "Compassionate care for every stage of life.",
    subtitle:
      "At Shafa Care, our team combines modern medicine with a warm, personal approach — so you feel heard, cared for, and well.",
    stat1: "Years of care",
    stat2: "Patients served",
    stat3: "Patient rating",
    openToday: "Open today",
    hours: "8:00 AM – 12:00 PM",
  },
  services: {
    title: "Our Medical Services",
    subtitle: "Comprehensive healthcare tailored to your needs",
    heroBadge: "Full-spectrum care",
    items: {
      general: {
        title: "General Medicine",
        desc: "Comprehensive primary care — annual physicals, chronic care, and acute treatment.",
      },
      pediatrics: {
        title: "Pediatrics",
        desc: "Gentle, kid-friendly care from newborn check-ups through adolescence.",
      },
      aesthetics: {
        title: "Aesthetics",
        desc: "Advanced non-surgical aesthetics, skin boosters, and hair therapy for beauty and confidence.",
      },
      dental: {
        title: "Dental Care",
        desc: "Cleanings, cosmetic treatments, and orthodontics in a calming space.",
      },
      cardio: {
        title: "Cardiology",
        desc: "Heart health screenings, ECGs, and specialist consultations.",
      },
      lab: {
        title: "Lab & Diagnostics",
        desc: "On-site laboratory with fast, accurate results you can trust.",
      },
      wellness: {
        title: "Wellness & Vaccines",
        desc: "Immunizations, nutrition guidance, and preventive wellness plans.",
      },
      mental: {
        title: "Mental Health",
        desc: "Confidential counseling and support by licensed clinicians.",
      },
      physio: {
        title: "Physiotherapy",
        desc: "Rehabilitation and mobility programs by certified therapists.",
      },
    },
  },
  about: {
    title: "About Shafa Care Clinic",
    lead: "Shafa Care Clinic is a premier healthcare destination dedicated to providing world-class medical services. Under the expert leadership of Dr. Firas Ali, we combine cutting-edge medical technology with a compassionate, patient-first approach.",
    mission:
      "Our mission is to deliver exceptional, patient-centered healthcare that improves the wellbeing of our community through clinical excellence, compassion, and innovation.",
    values: "Our Values",
    valuesList: {
      compassion: {
        title: "Compassion",
        desc: "We treat every patient like family — with warmth and respect.",
      },
      excellence: {
        title: "Excellence",
        desc: "Evidence-based practice and continued education, always.",
      },
      community: {
        title: "Community",
        desc: "A trusted health partner to the neighborhood we call home.",
      },
      innovation: {
        title: "Innovation",
        desc: "Modern tools and thoughtful design that make care easier.",
      },
    },
  },
  doctors: {
    title: "Meet Our Medical Team",
    subtitle: "Experienced professionals dedicated to your wellbeing",
    list: [
      { name: "Dr. Firas Ali", role: "General Medicine and Pediatrics" },
      { name: "Dr. Sura AL-Hasi", role: "Aesthetic Medicine" },
    ],
  },
  testimonials: {
    title: "What Our Patients Say",
    subtitle: "Hear from those who trust us with their health",
    list: [
      {
        quote:
          "The doctors at Shafa Care truly listen. My kids actually look forward to their check-ups now.",
        name: "Layla Al-Atoum",
        role: "Patient since 2024",
      },
      {
        quote: "Professional, warm, and precise. The best clinic experience I've had in Amman.",
        name: "Kareem Al-Masry",
        role: "Patient since 2023",
      },
      {
        quote: "Dr. Firas explained everything clearly and made me feel completely at ease.",
        name: "Noor Shoman",
        role: "Patient since 2022",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        q: "Do I need to book in advance?",
        a: "Same-week appointments are available, and walk-ins are welcome during clinic hours.",
      },
      {
        q: "What insurance do you accept?",
        a: "We work with most major providers. Contact us with your provider name and we'll confirm coverage.",
      },
      {
        q: "Do you treat children?",
        a: "Yes — our pediatric team cares for newborns through adolescents in a kid-friendly space.",
      },
      {
        q: "Where are you located?",
        a: "Visit us in Amman. Tap the address on this page for turn-by-turn directions.",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    subtitle: "Book an appointment, ask a question, or just say hello.",
    address: "Address",
    phone: "Phone",
    email: "Email",
    hours: "Working hours",
    hoursValue: "Sun–Thu 8:00 – 12:00 · Fri Closed · Sat 8:00 – 12:00",
    addressValue: "Amman, Jordan — tap for directions",
    form: {
      name: "Full name",
      phone: "Phone",
      email: "Email",
      reason: "Reason for visit",
      message: "Your message",
      submit: "Send message",
      successTitle: "Message received",
      success: "Thank you — our team will be in touch within one business day.",
    },
  },
  footer: {
    tagline: "Compassionate healthcare, close to home.",
    quickLinks: "Quick links",
    services: "Services",
    contact: "Contact",
    hours: "Hours",
    sunThu: "Sun – Thu: 8:00 – 12:00",
    fri: "Friday: Closed",
    sat: "Saturday: 8:00 – 12:00",
    rights: "All rights reserved.",
  },
  ui: { language: "Language", theme: "Theme", menu: "Menu" },
};

const ar: Dict = {
  nav: {
    home: "الرئيسية",
    about: "من نحن",
    services: "الخدمات",
    products: "المنتجات",
    doctors: "الكادر الطبي",
    contact: "اتصل بنا",
  },
  actions: {
    book: "احجز موعداً",
    callNow: "اتصل الآن",
    whatsapp: "واتساب",
    directions: "الاتجاهات",
    explore: "استكشف الخدمات",
    learnMore: "اقرأ المزيد",
  },
  hero: {
    badge: "عيادة عائلية موثوقة",
    title: "رعاية بحُبّ في كل مرحلة من مراحل الحياة.",
    subtitle:
      "في عيادة شفا، يجمع فريقنا بين الطب الحديث واللمسة الإنسانية الدافئة — لتشعر بأنك مسموع، ومحاط بالرعاية، وبأفضل حال.",
    stat1: "سنوات من الرعاية",
    stat2: "مريض تمّت خدمته",
    stat3: "تقييم المرضى",
    openToday: "مفتوحة اليوم",
    hours: "8:00 ص – 12:00 م",
  },
  services: {
    title: "خدماتنا الطبية",
    subtitle: "رعاية صحية شاملة مصممة لاحتياجاتك",
    heroBadge: "رعاية متكاملة",
    items: {
      general: {
        title: "الطب العام",
        desc: "رعاية أولية شاملة — فحوصات سنوية ومتابعة الأمراض المزمنة والحالات الطارئة.",
      },
      pediatrics: { title: "طب الأطفال", desc: "رعاية لطيفة وودّية من الرضّع حتى المراهقين." },
      aesthetics: {
        title: "التجميل",
        desc: "التجميل غير الجراحي المتقدم، ومنشطات البشرة، وعلاج الشعر للجمال والثقة.",
      },
      dental: { title: "طب الأسنان", desc: "تنظيف وتجميل وتقويم في بيئة مريحة." },
      cardio: { title: "أمراض القلب", desc: "فحوصات القلب وتخطيط القلب واستشارات الاختصاصيين." },
      lab: { title: "المختبر والتشخيص", desc: "مختبر داخلي بنتائج سريعة ودقيقة." },
      wellness: { title: "الصحة واللقاحات", desc: "تطعيمات وإرشاد غذائي وخطط وقاية." },
      mental: { title: "الصحة النفسية", desc: "استشارات سرية ودعم من مختصين مرخصين." },
      physio: { title: "العلاج الطبيعي", desc: "برامج تأهيل وحركة يقدّمها معالجون معتمدون." },
    },
  },
  about: {
    title: "عن عيادة شفا الطبية",
    lead: "عيادة شفا وجهة صحية رائدة تقدّم خدمات طبية عالمية المستوى. بقيادة الدكتور فراس علي, نجمع بين أحدث التقنيات الطبية ونهج إنساني يضع المريض أولاً.",
    mission:
      "مهمتنا تقديم رعاية صحية استثنائية تركّز على المريض لتحسين صحة مجتمعنا من خلال التميز والرحمة والابتكار.",
    values: "قيمنا",
    valuesList: {
      compassion: { title: "الرحمة", desc: "نعامل كل مريض كأنه من العائلة — بدفء واحترام." },
      excellence: { title: "التميّز", desc: "ممارسة قائمة على الأدلة وتعليم مستمر دائماً." },
      community: { title: "المجتمع", desc: "شريك صحي موثوق للمجتمع الذي ننتمي إليه." },
      innovation: { title: "الابتكار", desc: "أدوات حديثة وتصميم مدروس يجعل الرعاية أسهل." },
    },
  },
  doctors: {
    title: "تعرّف على فريقنا الطبي",
    subtitle: "خبراء مخلصون لرعاية صحتك",
    list: [
      { name: "د. فراس علي", role: "الطب العام والاطفال" },
      { name: "د. سرى الحاسي", role: "طب التجميل" },
    ],
  },
  testimonials: {
    title: "ماذا يقول مرضانا",
    subtitle: "استمع لمن يثقون بنا في صحتهم",
    list: [
      {
        quote: "أطباء شفا يستمعون فعلاً. أطفالي أصبحوا يتطلعون إلى مواعيدهم.",
        name: "ليلى العتوم",
        role: "مريضة منذ 2024",
      },
      {
        quote: "احترافية ودفء ودقة. أفضل تجربة عيادة في عمّان.",
        name: "كريم المصري",
        role: "مريض منذ 2023",
      },
      {
        quote: "الدكتور فراس شرح كل شيء بوضوح وجعلني مرتاحاً تماماً.",
        name: "نور شومان",
        role: "مريضة منذ 2022",
      },
    ],
  },
  faq: {
    title: "الأسئلة الشائعة",
    items: [
      {
        q: "هل أحتاج للحجز مسبقاً؟",
        a: "تتوفر مواعيد خلال الأسبوع، والزيارات دون موعد مرحّب بها خلال ساعات العمل.",
      },
      { q: "ما التأمينات المقبولة؟", a: "نتعامل مع معظم شركات التأمين. تواصل معنا لنؤكد التغطية." },
      { q: "هل تعالجون الأطفال؟", a: "نعم — فريق الأطفال لدينا يعتني بالرضّع حتى المراهقين." },
      { q: "أين تقعون؟", a: "في عمّان. اضغط على العنوان في هذه الصفحة للحصول على الاتجاهات." },
    ],
  },
  contact: {
    title: "تواصل معنا",
    subtitle: "احجز موعداً أو اسأل عن أي شيء — نحن هنا للمساعدة.",
    address: "العنوان",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    hours: "ساعات العمل",
    hoursValue: "الأحد–الخميس 8:00 – 12:00 · الجمعة مغلق · السبت 8:00 – 12:00",
    addressValue: "عمّان، الأردن — اضغط للاتجاهات",
    form: {
      name: "الاسم الكامل",
      phone: "رقم الهاتف",
      email: "البريد الإلكتروني",
      reason: "سبب الزيارة",
      message: "رسالتك",
      submit: "إرسال الرسالة",
      successTitle: "تم استلام رسالتك",
      success: "شكراً لك — سيتواصل فريقنا معك خلال يوم عمل واحد.",
    },
  },
  footer: {
    tagline: "رعاية صحية بحُبّ، قريبة من بيتك.",
    quickLinks: "روابط سريعة",
    services: "الخدمات",
    contact: "اتصل بنا",
    hours: "ساعات العمل",
    sunThu: "الأحد – الخميس: 8:00 – 12:00",
    fri: "الجمعة: مغلق",
    sat: "السبت: 8:00 – 12:00",
    rights: "جميع الحقوق محفوظة.",
  },
  ui: { language: "اللغة", theme: "المظهر", menu: "القائمة" },
};

const dicts: Record<Lang, Dict> = { en, ar };

function getLangFromPath(pathname: string): Lang {
  if (pathname.startsWith("/ar/") || pathname === "/ar") return "ar";
  return "en";
}

function replaceLangInPath(pathname: string, newLang: Lang): string {
  return pathname.replace(/^\/[a-z]{2}/, `/${newLang}`);
}

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: Dict; dir: "ltr" | "rtl" };
const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  const [lang, setLangState] = useState<Lang>(() => getLangFromPath(pathname));

  // Sync language when pathname changes (SSR hydration / navigation)
  useEffect(() => {
    const detected = getLangFromPath(pathname);
    if (detected !== lang) {
      setLangState(detected);
    }
  }, [pathname]);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback(
    (newLang: Lang) => {
      if (newLang === lang) return;
      const newPath = replaceLangInPath(pathname, newLang);
      navigate({ to: newPath, replace: true });
    },
    [lang, pathname, navigate],
  );

  return (
    <I18nContext.Provider value={{ lang, setLang, t: dicts[lang], dir }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
