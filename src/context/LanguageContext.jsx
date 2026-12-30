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
    login: 'Login',
    register: 'Register',
    heroEyebrow: 'Pakistan Blood Donor Network',
    heroHeadline: 'Every Drop Counts. Every Donor Matters.',
    heroSubtitle:
      'Find verified voluntary blood donors in Peshawar, Mardan, Islamabad, Lahore, Karachi, and across Pakistan in seconds.',
    findDonorsBtn: 'Find Donors',
    becomeDonorBtn: 'Become a Donor',
    urgentBtn: 'Need Blood Urgently?',
    availableNowStrip: 'Available Now',
    registeredDonors: 'Registered Donors',
    availableDonors: 'Available Now',
    bloodGroupsLabel: 'Blood Groups',
    citiesCovered: 'Cities Covered',
    searchTitle: 'Quick Donor Search',
    howItWorks: 'How It Works',
    whyLifeDrop: 'Why Choose LifeDrop',
    faqTitle: 'Frequently Asked Questions',
    medicalDisclaimer:
      'LifeDrop is a community donor directory, not a medical or emergency service. In a medical emergency, also contact your nearest hospital or blood bank.',
  },
  ur: {
    brandSubtitle: 'بلڈ ڈونر نیٹ ورک',
    navHome: 'ہوم',
    navFindDonors: 'ڈونرز تلاش کریں',
    navRequests: 'فوری درخواستیں',
    navBecomeDonor: 'ڈونر بنیں',
    navAbout: 'ہمارے بارے میں',
    login: 'لاگ ان',
    register: 'رجسٹر',
    heroEyebrow: 'پاکستان بلڈ ڈونر نیٹ ورک',
    heroHeadline: 'ہر قطرہ قیمتی ہے۔ ہر ڈونر اہم ہے۔',
    heroSubtitle:
      'پشاور، مردان، اسلام آباد، لاہور، کراچی اور پورے پاکستان میں تصدیق شدہ رضاکار بلڈ ڈونرز آسانی سے تلاش کریں۔',
    findDonorsBtn: 'ڈونرز تلاش کریں',
    becomeDonorBtn: 'ڈونر بنیں',
    urgentBtn: 'فوری خون کی ضرورت ہے؟',
    availableNowStrip: 'ابھی دستیاب',
    registeredDonors: 'رجسٹرڈ ڈونرز',
    availableDonors: 'ابھی دستیاب',
    bloodGroupsLabel: 'بلڈ گروپس',
    citiesCovered: 'شہر شامل ہیں',
    searchTitle: 'فوری ڈونر تلاش',
    howItWorks: 'یہ کیسے کام کرتا ہے',
    whyLifeDrop: 'لائف ڈراپ کیوں منتخب کریں',
    faqTitle: 'اکثر پوچھے گئے سوالات',
    medicalDisclaimer:
      'لائف ڈراپ ایک کمیونٹی ڈونر ڈائریکٹری ہے، طبی یا ایمرجنسی سروس نہیں۔ ایمرجنسی کی صورت میں قریبی ہسپتال یا بلڈ بینک سے بھی رابطہ کریں۔',
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => readStorage('lifedrop_lang', 'en'));

  useEffect(() => {
    writeStorage('lifedrop_lang', lang);
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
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
