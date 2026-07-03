"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What services does AVSM Construction offer?",
      answer: "We deliver full-scale residential, commercial, and industrial construction. This includes architectural designing (AutoCAD 2D/3D layouts), building planning permission, structural engineering, structural renovations, and modern interior designing.",
    },
    {
      question: "What are the structural rates for residential construction?",
      answer: "We offer standardized transparent pricing: Basic Package at ₹1900/sq.ft (perfect for budget-friendly structures), Premium Package at ₹2100/sq.ft (optimized for standard family villas), and Luxury Package at ₹2400/sq.ft (premium finishes, woodworks, modular kitchens). Detailed specifications are available on our Packages page.",
    },
    {
      question: "What setups are available in AVSM Gaming Arena?",
      answer: "Our gaming setup features multiple zones: PS2 Retro Classics for nostalgia, PS4 Multiplayer Zones (Next Gen Fun) supporting up to 4 local players, PS4 Cockpit Driving Simulators for realistic racing dynamics, and our PS5 Premium Arena hosting high-framerate FIFA 24, FC 26, and Cricket leagues.",
    },
    {
      question: "How do I book slot timings or register for E-sports tournaments?",
      answer: "You can book slot playtimes using our interactive Gaming Booking Form on the Gaming page. Select your console choice, date, and time slot. Upon submission, click 'Confirm on WhatsApp' to secure your controller booking instantly. For tournaments, contact coordinates are listed on our tournament banners.",
    },
    {
      question: "Do you supply bulk construction materials directly?",
      answer: "Yes, AVSM Material Supply distributes structural grades of cement, steel, reinforcement aggregates, bricks, sand, and other raw building materials to project sites with flexible fleet logistics.",
    },
    {
      question: "Can I consult AVSM Groups for real estate purchases?",
      answer: "Yes, our Real Estate vertical specializes in premium land development, plotting sales, legal advisory, and RERA approval guides to assist clients in secure site purchases.",
    },
  ];

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = activeIndex === index;
        return (
          <div
            key={index}
            className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-300"
          >
            <button
              onClick={() => handleToggle(index)}
              className="w-full flex justify-between items-center p-6 text-left focus:outline-none select-none cursor-pointer"
            >
              <span className="font-subhead-lg text-sm md:text-base font-semibold text-white tracking-wide">
                {faq.question}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-secondary shrink-0 ml-4"
              >
                <ChevronDown size={20} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="px-6 pb-6 pt-2 border-t border-white/5 font-body-md text-sm text-on-surface-variant leading-relaxed">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
