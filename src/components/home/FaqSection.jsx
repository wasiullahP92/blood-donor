import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { Card, Heading, Text } from '../common';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const { t } = useLanguage();

  const faqItems = [
    { question: t('faq1Q'), answer: t('faq1A') },
    { question: t('faq2Q'), answer: t('faq2A') },
    { question: t('faq3Q'), answer: t('faq3A') },
    { question: t('faq4Q'), answer: t('faq4A') },
    { question: t('faq5Q'), answer: t('faq5A') },
  ];

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-2 text-center">
        <Heading as="h2">{t('faqTitle')}</Heading>
        <Text variant="muted">{t('faqSubtitle')}</Text>
      </div>

      <div className="space-y-3">
        {faqItems.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Card
              key={idx}
              padding="p-0"
              className="overflow-hidden transition-colors duration-200 hover:border-[#DC2626]/30"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                aria-expanded={isOpen}
              >
                <span className="font-[var(--font-display)] text-sm sm:text-base font-semibold text-[#111827]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#DC2626]' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#E5E7EB]/70 px-5 py-4 animate-[var(--animate-fade-in)]">
                  <Text variant="muted">{item.answer}</Text>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </section>
  );
}
