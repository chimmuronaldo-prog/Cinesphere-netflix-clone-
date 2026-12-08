import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { useApp } from '../context/useApp';

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const { openAskQuestion } = useApp();

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.section
      id="faq"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-10 py-14 sm:py-20"
    >
      <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-tight text-white">
        Frequently Asked Questions
      </h2>

      {/* Two-Column Accordion Grid */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-start">
        {FAQS.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className={`rounded-xl border transition-colors duration-200 ${
                isOpen
                  ? 'border-[#8500FF]/70 bg-[#140924] shadow-[0_0_24px_rgba(133,0,255,0.22)]'
                  : 'border-[#8500FF]/25 bg-[#100818] hover:border-[#8500FF]/55'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(faq.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
              >
                <span className="text-sm sm:text-[15px] font-medium text-white">
                  {faq.question}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                    isOpen
                      ? 'border-[#8500FF] bg-[#8500FF] text-white rotate-180'
                      : 'border-[#8500FF]/40 bg-[#1a0d2b] text-[#C88BFF]'
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-white/10 px-5 pb-4 pt-3 text-xs sm:text-sm leading-relaxed text-[#A6A0B0]">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Centered Purple CTA Button */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          onClick={openAskQuestion}
          className="btn-purple-primary rounded-md px-6 py-2.5 text-sm font-semibold text-white cursor-pointer"
        >
          Ask a Question
        </button>
      </div>
    </motion.section>
  );
};
