import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card, Heading, Text } from '../common';

const FAQ_ITEMS = [
  {
    question: 'What is LifeDrop?',
    answer:
      'LifeDrop is an accessible online directory where voluntary blood donors list their blood group, city, and current availability so people can find and connect with donors more easily.',
  },
  {
    question: 'Is LifeDrop a medical or emergency service?',
    answer:
      'No. LifeDrop is strictly a community donor availability directory. For medical advice or urgent medical care, please contact your local hospital or healthcare provider.',
  },
  {
    question: 'How do I register as a blood donor?',
    answer:
      'Click "Become a Donor" in the navigation bar, fill out your name, blood group, city, and phone number, and mark whether you are currently available to donate.',
  },
  {
    question: 'How is donor availability kept up to date?',
    answer:
      'Donors can indicate their current availability during registration, and directory administrators can toggle donor status and verify profiles as needed.',
  },
  {
    question: 'Is there any cost to use the LifeDrop directory?',
    answer:
      'No. Searching the directory and registering as a voluntary blood donor on LifeDrop is completely free.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 space-y-2 text-center">
        <Heading as="h2">Frequently Asked Questions</Heading>
        <Text variant="muted">
          Everything you need to know about using the LifeDrop donor directory.
        </Text>
      </div>

      <div className="space-y-3">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Card
              key={item.question}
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
