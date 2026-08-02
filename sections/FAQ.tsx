"use client";

import { useState } from "react";
import Heading from "@/components/Heading";
import { Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const FAQS = [
    {
        question: "Can I install Domosist myself?",
        answer: "Yes. Most setups take under 15 minutes with our guided app — no electrician required for standard installs.",
    },
    {
        question: "Does it support Matter?",
        answer: "Domosist is Matter-certified, so it works seamlessly with the growing ecosystem of Matter-compatible devices.",
    },
    {
        question: "Can I connect Alexa?",
        answer: "Absolutely. Pair your Alexa account in the app and start controlling your home with voice in seconds.",
    },
    {
        question: "Can I use Google Home?",
        answer: "Yes, Domosist integrates natively with Google Home so you can manage everything from a single app if you prefer.",
    },
    {
        question: "Offline support?",
        answer: "Core automations and local controls keep working without an internet connection — only remote access and voice require Wi-Fi.",
    },
    {
        question: "Warranty?",
        answer: "Every Domosist device ships with a 2-year limited warranty covering hardware defects, plus free firmware updates for life.",
    },
];

const FAQ = () => {
    const reduceMotion = useReducedMotion();
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggle = (i: number) =>
        setOpenIndex((prev) => (prev === i ? null : i));

    return (
        <section className="px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-2xl">
                <Heading title="Frequently Asked Questions" />

                <div className="mt-10 border-y border-text/10">
                    {FAQS.map((faq, i) => {
                        const isOpen = openIndex === i;
                        return (
                            <div
                                key={faq.question}
                                className="border-b border-text/10 last:border-none"
                            >
                                <button
                                    onClick={() => toggle(i)}
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center gap-4 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary"
                                >
                                    <span className="shrink-0 font-mono text-xs text-accent/50">
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="flex-1 font-heading text-base font-medium text-text sm:text-lg">
                                        {faq.question}
                                    </span>
                                    <motion.span
                                        animate={{ rotate: isOpen ? 45 : 0 }}
                                        transition={{ duration: 0.25 }}
                                        className="shrink-0 text-accent"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </motion.span>
                                </button>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            initial={{
                                                height: 0,
                                                opacity: 0,
                                            }}
                                            animate={{
                                                height: "auto",
                                                opacity: 1,
                                            }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{
                                                duration: reduceMotion
                                                    ? 0.01
                                                    : 0.3,
                                                ease: [0.16, 1, 0.3, 1],
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <p className="pb-5 pl-10 pr-6 text-sm leading-relaxed text-text/60">
                                                {faq.answer}
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
