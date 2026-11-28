import type { Lang } from "./types";

/** Fixed interface wording (the CMS owns page content; this is only the site chrome, form messages and states). */
type Dictionary = typeof ar;

const ar = {
  siteName: "دينتورا",
  skipToContent: "تخطَّ إلى المحتوى",
  menu: "القائمة",
  closeMenu: "إغلاق القائمة",
  switchLanguage: "English",
  switchLanguageLabel: "التبديل إلى الإنجليزية",
  theme: "المظهر",
  themeLight: "فاتح",
  themeDark: "داكن",
  themeSystem: "تلقائي",
  startTrial: "ابدأ تجربتك",
  openDemo: "افتح العرض التجريبي",
  footerLinks: "روابط",
  footerContact: "تواصل معنا",
  footerRights: "جميع الحقوق محفوظة.",
  email: "البريد الإلكتروني",
  phone: "الهاتف",
  whatsapp: "واتساب",
  address: "العنوان",
  followUs: "تابعنا",
  social: {
    facebook: "فيسبوك", instagram: "إنستغرام", linkedin: "لينكدإن", x: "إكس", youtube: "يوتيوب", tiktok: "تيك توك",
  } as Record<string, string>,
  mostPopular: "الأكثر طلبًا",
  perMonth: "شهريًا",
  perYear: "سنويًا",
  setupFee: "رسوم التأسيس",
  priceOnRequest: "السعر عند الطلب",
  free: "مجانًا",
  includedModules: "يشمل",
  choosePlan: "ابدأ بهذه الباقة",
  promoCode: "كود الخصم",
  validUntil: "ساري حتى",
  limitedOffer: "عرض لفترة محدودة",
  off: "خصم",
  noPlans: "ستظهر الباقات هنا قريبًا.",
  noOffers: "لا توجد عروض حاليًا.",
  featuresMore: "اعرف المزيد",
  modulesGroup: "مجموعة",
  form: {
    submit: "إرسال",
    sending: "جارٍ الإرسال...",
    required: "هذا الحقل مطلوب.",
    invalid: "يرجى مراجعة هذا الحقل.",
    summary: "يرجى مراجعة الحقول المظلّلة ثم المحاولة مرة أخرى.",
    rateLimited: "يرجى المحاولة مرة أخرى بعد بضع دقائق.",
    error: "تعذّر إرسال الطلب الآن. ما كتبته محفوظ، يرجى المحاولة مرة أخرى بعد قليل.",
    // {phone} and {email} are replaced with the contact details.
    unreachableBoth: "تعذّر إرسال الطلب الآن. اتصل بنا على {phone} أو راسلنا على {email}.",
    unreachablePhone: "تعذّر إرسال الطلب الآن. اتصل بنا على {phone}.",
    unreachableEmail: "تعذّر إرسال الطلب الآن. راسلنا على {email}.",
    unreachablePlain: "تعذّر إرسال الطلب الآن. يرجى المحاولة مرة أخرى بعد قليل.",
    thanks: "شكرًا لك",
    unavailable: "النموذج غير متاح حاليًا.",
  },
  notFound: {
    title: "الصفحة غير موجودة",
    text: "الرابط الذي فتحته غير صحيح أو لم يعد متاحًا.",
    home: "العودة إلى الرئيسية",
  },
  demo: {
    title: "جرّب دينتورا بنفسك",
    intro: "عيادة تجريبية بالكامل ببيانات وهمية، ما تفعله فيها يبقى في متصفحك ويُمسح عند إعادة التحميل.",
    open: "افتح العرض التجريبي",
    sampleNote: "بيانات تجريبية فقط",
    unavailableTitle: "ابدأ تجربتك مع دينتورا",
    unavailableText: "العرض التجريبي غير متاح حاليًا. يمكنك البدء بتجربة حقيقية لعيادتك، أو ترك بياناتك ونتواصل معك.",
    trial: "ابدأ تجربتك",
    rolesTitle: "جرّب العرض بدور موظف",
    rolesIntro: "كل دور يرى وحداته وبياناته فقط، كما تحددها صلاحياته. يمكنك تغيير الدور في أي وقت من شريط العرض التجريبي أعلى الصفحة.",
    rolesNote: "أدوار مقترحة للعرض؛ في العيادة الفعلية يحدد المالك صلاحيات كل دور.",
    tryAs: "جرّب بدور",
    roles: [
      { id: "owner", name: "مالك العيادة", text: "كل الوحدات، من المواعيد إلى الحسابات والإعدادات والفريق." },
      { id: "receptionist", name: "موظف استقبال", text: "المواعيد والمرضى والمتابعات والحجز الإلكتروني والتأمين والنماذج والتحصيل." },
      { id: "dentist", name: "طبيب أسنان", text: "الملف السريري وخطط العلاج والتخصصات والمعامل والإحالات." },
      { id: "assistant", name: "مساعد", text: "التعقيم وتتبع الأدوات والمخزون والمشتريات والأجهزة." },
      { id: "accountant", name: "محاسب", text: "مطالبات التأمين والخزينة والمحاسبة ودفتر الأستاذ والرواتب والتقارير." },
      { id: "manager", name: "مدير العيادة والتسويق", text: "العملاء المحتملون والحملات والولاء والموقع الإلكتروني وحالات الإرسال." },
    ],
  },
};

const en: Dictionary = {
  siteName: "Dentora",
  skipToContent: "Skip to content",
  menu: "Menu",
  closeMenu: "Close menu",
  switchLanguage: "العربية",
  switchLanguageLabel: "Switch to Arabic",
  theme: "Theme",
  themeLight: "Light",
  themeDark: "Dark",
  themeSystem: "Auto",
  startTrial: "Start your trial",
  openDemo: "Open the demo",
  footerLinks: "Links",
  footerContact: "Contact us",
  footerRights: "All rights reserved.",
  email: "Email",
  phone: "Phone",
  whatsapp: "WhatsApp",
  address: "Address",
  followUs: "Follow us",
  social: {
    facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn", x: "X", youtube: "YouTube", tiktok: "TikTok",
  },
  mostPopular: "Most popular",
  perMonth: "per month",
  perYear: "per year",
  setupFee: "Setup fee",
  priceOnRequest: "Price on request",
  free: "Free",
  includedModules: "Includes",
  choosePlan: "Start with this plan",
  promoCode: "Promo code",
  validUntil: "Valid until",
  limitedOffer: "Limited-time offer",
  off: "off",
  noPlans: "Plans will appear here soon.",
  noOffers: "There are no offers right now.",
  featuresMore: "Learn more",
  modulesGroup: "Group",
  form: {
    submit: "Send",
    sending: "Sending...",
    required: "This field is required.",
    invalid: "Please check this field.",
    summary: "Please check the highlighted fields and try again.",
    rateLimited: "Please try again in a few minutes.",
    error: "We could not send your request right now. What you wrote is kept, please try again shortly.",
    unreachableBoth: "We couldn't send this right now. Call us on {phone} or email {email}.",
    unreachablePhone: "We couldn't send this right now. Call us on {phone}.",
    unreachableEmail: "We couldn't send this right now. Email us at {email}.",
    unreachablePlain: "We couldn't send this right now. Please try again shortly.",
    thanks: "Thank you",
    unavailable: "This form is not available right now.",
  },
  notFound: {
    title: "Page not found",
    text: "The link you opened is wrong or no longer available.",
    home: "Back to the home page",
  },
  demo: {
    title: "Try Dentora yourself",
    intro: "A complete sample clinic with made-up data. Whatever you do stays in your browser and is cleared when you reload.",
    open: "Open the demo",
    sampleNote: "Sample data only",
    unavailableTitle: "Start your Dentora trial",
    unavailableText: "The demo is not available right now. You can start a real trial for your clinic, or leave your details and we will get in touch.",
    trial: "Start your trial",
    rolesTitle: "Try it as a staff role",
    rolesIntro: "Each role sees only the modules and data its permissions allow. You can switch role at any time from the demo strip at the top of the page.",
    rolesNote: "Suggested roles for the demo; in a real clinic the owner sets each role's rights.",
    tryAs: "Try as",
    roles: [
      { id: "owner", name: "Clinic owner", text: "Every module, from the schedule to accounts, settings and the team." },
      { id: "receptionist", name: "Receptionist", text: "Schedule, patients, follow-ups, online booking, insurance, forms and payments at the desk." },
      { id: "dentist", name: "Dentist", text: "The clinical file, treatment plans, specialty care, labs and referrals." },
      { id: "assistant", name: "Assistant", text: "Sterilization and instrument trace, inventory, purchasing and equipment." },
      { id: "accountant", name: "Accountant", text: "Insurance claims, treasury, accounting, the general ledger, payroll and reports." },
      { id: "manager", name: "Manager & marketing", text: "Leads, campaigns, loyalty, the clinic website and delivery states." },
    ],
  },
};

const dictionaries: Record<Lang, Dictionary> = { ar, en };

export function t(lang: Lang): Dictionary {
  return dictionaries[lang];
}

export function direction(lang: Lang): "rtl" | "ltr" {
  return lang === "ar" ? "rtl" : "ltr";
}

/** Western digits in both languages (the kit's rule), Arabic or English wording. */
function locale(lang: Lang): string {
  return lang === "ar" ? "ar-EG-u-nu-latn" : "en-US";
}

export function formatMoney(minor: number, currency: string, lang: Lang): string {
  const amount = minor / 100;
  return new Intl.NumberFormat(locale(lang), {
    style: "currency",
    currency,
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(iso: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { dateStyle: "long", timeZone: "Africa/Cairo" }).format(new Date(iso));
}

export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(locale(lang)).format(value);
}
