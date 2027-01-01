import { createContext, useContext, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage';

const LanguageContext = createContext(null);

const TRANSLATIONS = {
  en: {
    brandSubtitle: 'Donor Network',
    navHome: 'Home',
    navFindDonors: 'Find Donors',
    navRequests: 'Urgent Requests',
    navBecomeDonor: 'Become a Donor',
    navAbout: 'About Us',
    navProfile: 'My Profile',
    bottomHome: 'Home',
    bottomFind: 'Find',
    bottomEmergency: 'Emergency',
    bottomDonate: 'Donate',
    bottomProfile: 'Profile',
    bottomSignIn: 'Sign In',
    login: 'Login',
    register: 'Register',
    heroEyebrow: 'Pakistan Blood Donor Network',
    heroHeadline: 'Every Drop Counts. Every Donor Matters.',
    heroSubtitle:
      'Find verified voluntary blood donors in Peshawar, Mardan, Islamabad, Lahore, Karachi, and across Pakistan in seconds.',
    findDonorsBtn: 'Find Donors',
    becomeDonorBtn: 'Become a Donor',
    urgentBtn: 'Need Blood Urgently?',
    verifiedDonorsTag: 'Verified Donors',
    freeForeverTag: '100% Free',
    privacyProtectedTag: 'Privacy Protected',
    quickFindTitle: 'Find Blood Donor',
    quickFindDesc: 'Filter by group, city & availability',
    quickDonateTitle: 'Become a Donor',
    quickDonateDesc: 'Register & manage availability',
    quickRequestsTitle: 'Urgent Requests',
    quickRequestsOpen: 'open hospital request(s)',
    bloodGroupLabel: 'Blood Group',
    allBloodGroups: 'All Blood Groups',
    cityLabel: 'City',
    allCities: 'All Cities',
    availabilityLabel: 'Availability',
    availableNow: 'Available Now',
    allStatuses: 'All Statuses',
    unavailable: 'Unavailable',
    searchBtn: 'Search',
    registeredDonors: 'Registered Donors',
    realDbRecords: 'Real database records',
    availableDonors: 'Available Now',
    eligibleToday: 'Eligible & ready today',
    bloodGroupsLabel: 'Blood Groups',
    activeGroupsNote: 'Active blood groups',
    citiesCovered: 'Cities Covered',
    citiesWithDonors: 'Cities with donors',
    featuredEyebrow: 'Featured Donors',
    featuredTitle: 'Available Donors in the Directory',
    featuredSubtitle: 'Real-time profiles of volunteers currently eligible to donate.',
    viewAllDonors: 'View All Donors',
    noDonorsYet: 'No donors registered yet. Be the first to',
    browseGroupsTitle: 'Browse by Blood Group',
    browseGroupsSubtitle: 'Select any of the eight blood groups to filter donors immediately.',
    exploreDirectory: 'Explore Directory',
    donorSingular: 'Donor',
    donorPlural: 'Donors',
    availableCountLabel: 'available',
    compatEyebrow: 'Compatibility Helper',
    compatTitle: 'Who Can Donate to Whom?',
    compatSubtitle: "Select the patient's blood group to see compatible donor blood groups.",
    compatBtn: 'Filter Compatible Donors',
    compatReceiveFrom: 'can safely receive from:',
    patientLabel: 'Patient',
    howItWorks: 'How It Works',
    howItWorksTitle: 'Find a donor in three simple steps',
    howItWorksSubtitle:
      'Built for speed on mobile phones so patients and families can connect without friction.',
    step1Title: 'Search Group & City',
    step1Desc:
      'Filter verified donors in Peshawar, Mardan, Islamabad, Lahore, Karachi, and nearby cities.',
    step2Title: 'Check Smart Availability',
    step2Desc:
      'See who is available today—donors who donated within 3 months automatically show their next eligible date.',
    step3Title: 'Call or WhatsApp Directly',
    step3Desc:
      'Connect in one tap with consent-protected Call & WhatsApp buttons, or post an Urgent Blood Request.',
    whyLifeDrop: 'Why Choose LifeDrop',
    whyTitle: 'Built for clarity, trust, and privacy',
    whySubtitle:
      'Every detail is crafted to help communities connect respectfully and efficiently.',
    why1Title: 'Verified Donors',
    why1Desc: 'Admin-verified profiles and authentic community records you can trust.',
    why2Title: 'Free Forever',
    why2Desc: '100% free to search, post urgent requests, and register as a voluntary donor.',
    why3Title: 'Privacy Protected',
    why3Desc:
      'Phone numbers are masked publicly and shared only with donor consent or sign-in.',
    why4Title: '30-Second Emergency Flow',
    why4Desc:
      'Instant compatible-donor matching and WhatsApp group sharing when time matters.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything you need to know about using the LifeDrop donor directory.',
    faq1Q: 'What is LifeDrop?',
    faq1A:
      'LifeDrop is an accessible online directory where voluntary blood donors list their blood group, city, and current availability so people can find and connect with donors more easily.',
    faq2Q: 'Is LifeDrop a medical or emergency service?',
    faq2A:
      'No. LifeDrop is strictly a community donor availability directory. For medical advice or urgent medical care, please contact your local hospital or blood bank.',
    faq3Q: 'How do I register as a blood donor?',
    faq3A:
      'Click "Become a Donor" in the navigation bar, fill out your name, blood group, city, and phone number, and mark whether you are currently available to donate.',
    faq4Q: 'How is donor availability kept up to date?',
    faq4A:
      'Donors can update availability from their profile, and if someone donated less than 3 months ago, LifeDrop automatically shows when they become eligible again.',
    faq5Q: 'Is there any cost to use the LifeDrop directory?',
    faq5A:
      'No. Searching the directory and registering as a voluntary blood donor on LifeDrop is completely free.',
    ctaBadge: 'Join the Network',
    ctaTitle: 'Ready to make an impact in your city?',
    medicalDisclaimer:
      'LifeDrop is a community donor directory, not a medical or emergency service. In a medical emergency, also contact your nearest hospital or blood bank.',
    lastDonated: 'Last Donated',
    firstTimeDonor: 'First-time donor',
    donationsWord: 'donations',
    donationWord: 'donation',
    callBtn: 'Call',
    whatsappBtn: 'WhatsApp',
    viewProfileBtn: 'View Profile',
    availableAfter: 'Available after',
    contactHidden: 'Contact hidden by donor privacy',
    signInToView: 'Sign in to view contact',
    footerPlatform: 'Platform',
    footerTrust: 'Trust & Legal',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Terms of Use',
    footerLogin: 'Donor & Admin Login',
    // Donors Page
    donorsPageTitle: 'Find Blood Donors',
    donorsPageSubtitle:
      'Search registered donors by name, city, hospital/area, blood group, and availability. Phone numbers are protected by donor consent.',
    searchPlaceholder: 'Search by name, city, or hospital…',
    searchLabel: 'Search Name, City or Hospital',
    sortByLabel: 'Sort By',
    clearAllFilters: 'Clear All Filters',
    postUrgentRequestBtn: 'Post Urgent Request',
    noCompatibleFound: 'No compatible donors found yet',
    tryNearbyOrPost:
      'Try nearby cities below or post an urgent blood request so matching donors can reach you.',
    // Requests Page
    requestsPageTitle: 'Urgent Blood Requests',
    requestsPageSubtitle:
      'Post a blood request for your hospital or share requests on WhatsApp groups. LifeDrop is a community directory — in emergencies, also contact your hospital or blood bank.',
    noRequestsAlhamdulillah: 'No urgent requests right now. Alhamdulillah!',
    noRequestsFiltered: 'No matching requests found — try another city or clear filters.',
    // Auth Pages
    loginTitle: 'Sign in to LifeDrop',
    loginSubtitle: 'Access your personal profile, donor availability, and consent settings.',
    registerTitle: 'Join LifeDrop',
    registerSubtitle: 'Create your account and complete your donor profile in 2 quick steps.',
    emailLabel: 'Email Address',
    passwordLabel: 'Password',
    confirmPasswordLabel: 'Confirm Password',
    fullNameLabel: 'Full Name',
  },
  ur: {
    brandSubtitle: 'بلڈ ڈونر نیٹ ورک',
    navHome: 'ہوم',
    navFindDonors: 'ڈونرز تلاش کریں',
    navRequests: 'فوری درخواستیں',
    navBecomeDonor: 'ڈونر بنیں',
    navAbout: 'ہمارے بارے میں',
    navProfile: 'میرا پروفائل',
    bottomHome: 'ہوم',
    bottomFind: 'تلاش',
    bottomEmergency: 'ایمرجنسی',
    bottomDonate: 'عطیہ',
    bottomProfile: 'پروفائل',
    bottomSignIn: 'لاگ ان',
    login: 'لاگ ان',
    register: 'رجسٹر',
    heroEyebrow: 'پاکستان بلڈ ڈونر نیٹ ورک',
    heroHeadline: 'ہر قطرہ قیمتی ہے۔ ہر ڈونر اہم ہے۔',
    heroSubtitle:
      'پشاور، مردان، اسلام آباد، لاہور، کراچی اور پورے پاکستان میں تصدیق شدہ رضاکار بلڈ ڈونرز آسانی سے تلاش کریں۔',
    findDonorsBtn: 'ڈونرز تلاش کریں',
    becomeDonorBtn: 'ڈونر بنیں',
    urgentBtn: 'فوری خون کی ضرورت ہے؟',
    verifiedDonorsTag: 'تصدیق شدہ ڈونرز',
    freeForeverTag: '100% مفت',
    privacyProtectedTag: 'رازداری محفوظ',
    quickFindTitle: 'بلڈ ڈونر تلاش کریں',
    quickFindDesc: 'بلڈ گروپ، شہر اور دستیابی کے مطابق تلاش کریں',
    quickDonateTitle: 'ڈونر بنیں',
    quickDonateDesc: 'اپنا پروفائل رجسٹر کریں اور دستیابی اپڈیٹ کریں',
    quickRequestsTitle: 'فوری درخواستیں',
    quickRequestsOpen: 'جاری ہسپتال درخواستیں',
    bloodGroupLabel: 'بلڈ گروپ',
    allBloodGroups: 'تمام بلڈ گروپس',
    cityLabel: 'شہر',
    allCities: 'تمام شہر',
    availabilityLabel: 'دستیابی',
    availableNow: 'ابھی دستیاب',
    allStatuses: 'تمام اسٹیٹس',
    unavailable: 'غیر دستیاب',
    searchBtn: 'تلاش کریں',
    registeredDonors: 'رجسٹرڈ ڈونرز',
    realDbRecords: 'حقیقی ڈیٹابیس ریکارڈ',
    availableDonors: 'ابھی دستیاب',
    eligibleToday: 'آج عطیہ کے لیے تیار',
    bloodGroupsLabel: 'بلڈ گروپس',
    activeGroupsNote: 'فعال بلڈ گروپس',
    citiesCovered: 'شہر شامل ہیں',
    citiesWithDonors: 'ڈونرز والے شہر',
    featuredEyebrow: 'نمایاں ڈونرز',
    featuredTitle: 'ڈائریکٹری میں دستیاب ڈونرز',
    featuredSubtitle: 'اس وقت خون عطیہ کرنے کے لیے دستیاب رضاکاروں کے پروفائلز۔',
    viewAllDonors: 'تمام ڈونرز دیکھیں',
    noDonorsYet: 'ابھی کوئی ڈونر رجسٹرڈ نہیں۔ سب سے پہلے',
    browseGroupsTitle: 'بلڈ گروپ کے مطابق تلاش کریں',
    browseGroupsSubtitle: 'فوری طور پر ڈونرز دیکھنے کے لیے کوئی بھی بلڈ گروپ منتخب کریں۔',
    exploreDirectory: 'ڈائریکٹری دیکھیں',
    donorSingular: 'ڈونر',
    donorPlural: 'ڈونرز',
    availableCountLabel: 'دستیاب',
    compatEyebrow: 'مطابقت کا مددگار',
    compatTitle: 'کون کسے خون دے سکتا ہے؟',
    compatSubtitle: 'مریض کا بلڈ گروپ منتخب کریں اور موزوں ڈونر گروپس دیکھیں۔',
    compatBtn: 'موزوں ڈونرز فلٹر کریں',
    compatReceiveFrom: 'ان گروپس سے محفوظ طریقے سے خون لے سکتا ہے:',
    patientLabel: 'مریض',
    howItWorks: 'یہ کیسے کام کرتا ہے',
    howItWorksTitle: 'تین آسان مراحل میں ڈونر تلاش کریں',
    howItWorksSubtitle:
      'موبائل فون پر تیز رفتار استعمال کے لیے تیار کیا گیا تاکہ مریض اور اہلِ خانہ آسانی سے رابطہ کر سکیں۔',
    step1Title: 'گروپ اور شہر تلاش کریں',
    step1Desc:
      'پشاور، مردان، اسلام آباد، لاہور، کراچی اور قریبی شہروں میں تصدیق شدہ ڈونرز تلاش کریں۔',
    step2Title: 'اسمارٹ دستیابی دیکھیں',
    step2Desc:
      'دیکھیں کہ آج کون دستیاب ہے—جنہوں نے 3 ماہ کے اندر خون دیا ان کی اگلی تاریخ خودکار طور پر نظر آتی ہے۔',
    step3Title: 'براہِ راست کال یا واٹس ایپ کریں',
    step3Desc:
      'ایک کلک میں کال یا واٹس ایپ کے ذریعے رابطہ کریں، یا فوری خون کی درخواست پوسٹ کریں۔',
    whyLifeDrop: 'لائف ڈراپ کیوں منتخب کریں',
    whyTitle: 'اعتماد، وضاحت اور رازداری کے لیے بنایا گیا',
    whySubtitle:
      'ہر فیچر کمیونٹی کو عزت اور تیزی کے ساتھ جوڑنے کے لیے ڈیزائن کیا گیا ہے۔',
    why1Title: 'تصدیق شدہ ڈونرز',
    why1Desc: 'ایڈمن کے تصدیق شدہ پروفائلز اور قابلِ اعتماد کمیونٹی ریکارڈ۔',
    why2Title: 'ہمیشہ مفت',
    why2Desc: 'ڈونر تلاش کرنا، درخواست پوسٹ کرنا اور رجسٹر ہونا بالکل مفت ہے۔',
    why3Title: 'رازداری کا تحفظ',
    why3Desc:
      'فون نمبرز عوامی طور پر چھپے رہتے ہیں اور صرف اجازت یا لاگ ان کے بعد دکھائے جاتے ہیں۔',
    why4Title: '30 سیکنڈ ایمرجنسی فلو',
    why4Desc:
      'وقت کم ہونے پر فوری موزوں ڈونرز کی تلاش اور واٹس ایپ شیئرنگ۔',
    faqTitle: 'اکثر پوچھے گئے سوالات',
    faqSubtitle: 'لائف ڈراپ ڈونر ڈائریکٹری کے استعمال کے بارے میں بنیادی معلومات۔',
    faq1Q: 'لائف ڈراپ کیا ہے؟',
    faq1A:
      'لائف ڈراپ ایک آسان آن لائن ڈائریکٹری ہے جہاں رضاکار بلڈ ڈونرز اپنا بلڈ گروپ، شہر اور دستیابی درج کرتے ہیں تاکہ ضرورت مند آسانی سے رابطہ کر سکیں۔',
    faq2Q: 'کیا لائف ڈراپ کوئی طبی یا ایمرجنسی سروس ہے؟',
    faq2A:
      'نہیں، لائف ڈراپ صرف ایک کمیونٹی ڈونر ڈائریکٹری ہے۔ طبی مشورے یا ایمرجنسی کے لیے اپنے قریبی ہسپتال یا بلڈ بینک سے رابطہ کریں۔',
    faq3Q: 'میں بلڈ ڈونر کے طور پر کیسے رجسٹر ہو سکتا ہوں؟',
    faq3A:
      'نیویگیشن میں "ڈونر بنیں" پر کلک کریں، اپنا نام، بلڈ گروپ، شہر اور فون نمبر درج کریں اور دستیابی منتخب کریں۔',
    faq4Q: 'ڈونر کی دستیابی کیسے اپڈیٹ رہتی ہے؟',
    faq4A:
      'ڈونرز اپنے پروفائل سے دستیابی اپڈیٹ کر سکتے ہیں، اور اگر کسی نے 3 ماہ سے کم عرصہ پہلے خون دیا ہو تو اگلی دستیاب تاریخ خودکار طور پر ظاہر ہوتی ہے۔',
    faq5Q: 'کیا لائف ڈراپ استعمال کرنے کی کوئی فیس ہے؟',
    faq5A: 'نہیں، ڈونرز تلاش کرنا اور رضاکار ڈونر بننا بالکل مفت ہے۔',
    ctaBadge: 'نیٹ ورک میں شامل ہوں',
    ctaTitle: 'کیا آپ اپنے شہر میں مدد کرنے کے لیے تیار ہیں؟',
    medicalDisclaimer:
      'لائف ڈراپ ایک کمیونٹی ڈونر ڈائریکٹری ہے، طبی یا ایمرجنسی سروس نہیں۔ ایمرجنسی کی صورت میں قریبی ہسپتال یا بلڈ بینک سے بھی رابطہ کریں۔',
    lastDonated: 'آخری عطیہ',
    firstTimeDonor: 'پہلی بار ڈونر',
    donationsWord: 'عطیات',
    donationWord: 'عطیہ',
    callBtn: 'کال',
    whatsappBtn: 'واٹس ایپ',
    viewProfileBtn: 'پروفائل دیکھیں',
    availableAfter: 'دستیاب از',
    contactHidden: 'رازداری کے تحت رابطہ پوشیدہ ہے',
    signInToView: 'نمبر دیکھنے کے لیے لاگ ان کریں',
    footerPlatform: 'پلیٹ فارم',
    footerTrust: 'اعتماد اور قوانین',
    footerPrivacy: 'پرائیویسی پالیسی',
    footerTerms: 'شرائطِ استعمال',
    footerLogin: 'ڈونر اور ایڈمن لاگ ان',
    // Donors Page
    donorsPageTitle: 'بلڈ ڈونرز تلاش کریں',
    donorsPageSubtitle:
      'نام، شہر، ہسپتال، بلڈ گروپ اور دستیابی کے مطابق رجسٹرڈ ڈونرز تلاش کریں۔ فون نمبرز رازداری کے تحت محفوظ ہیں۔',
    searchPlaceholder: 'نام، شہر یا ہسپتال سے تلاش کریں…',
    searchLabel: 'نام، شہر یا ہسپتال تلاش کریں',
    sortByLabel: 'ترتیب دیں',
    clearAllFilters: 'تمام فلٹرز صاف کریں',
    postUrgentRequestBtn: 'فوری درخواست پوسٹ کریں',
    noCompatibleFound: 'ابھی کوئی موزوں ڈونر نہیں ملا',
    tryNearbyOrPost:
      'قریبی شہروں میں تلاش کریں یا فوری خون کی درخواست پوسٹ کریں۔',
    // Requests Page
    requestsPageTitle: 'فوری خون کی درخواستیں',
    requestsPageSubtitle:
      'اپنے ہسپتال کے لیے خون کی درخواست پوسٹ کریں یا واٹس ایپ گروپس میں شیئر کریں۔ ایمرجنسی کی صورت میں قریبی ہسپتال سے بھی رابطہ کریں۔',
    noRequestsAlhamdulillah: 'اس وقت کوئی فوری درخواست موجود نہیں۔ الحمدللہ!',
    noRequestsFiltered: 'کوئی درخواست نہیں ملی — دوسرا شہر آزمائیں یا فلٹرز صاف کریں۔',
    // Auth Pages
    loginTitle: 'لائف ڈراپ میں سائن ان کریں',
    loginSubtitle: 'اپنا ذاتی پروفائل، دستیابی اور رازداری کی ترتیبات سنبھالیں۔',
    registerTitle: 'لائف ڈراپ میں شامل ہوں',
    registerSubtitle: '2 آسان مراحل میں اپنا اکاؤنٹ اور ڈونر پروفائل بنائیں۔',
    emailLabel: 'ای میل ایڈریس',
    passwordLabel: 'پاس ورڈ',
    confirmPasswordLabel: 'پاس ورڈ کی تصدیق کریں',
    fullNameLabel: 'پورا نام',
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage('lifedrop_lang', 'en'));

  useEffect(() => {
    writeStorage('lifedrop_lang', lang);
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ur' : 'en'));
  };

  const t = (key) => TRANSLATIONS[lang]?.[key] || TRANSLATIONS.en[key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
