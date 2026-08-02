"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const REASSURANCES = [
    "No commitment",
    "Free consultation",
    "30-minute personalized walkthrough",
];

const CTA = () => {
    const reduceMotion = useReducedMotion();

    const container: Variants = {
        hidden: {},
        show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
    };

    const item: Variants = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
        },
    };

    return (
        <section id="contactus" className="relative overflow-hidden px-4 py-24 sm:py-32">
            {/* Ambient glow */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
                <motion.div
                    animate={
                        reduceMotion
                            ? {}
                            : { scale: [1, 1.15, 1], opacity: [0.5, 1, 0.5] }
                    }
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute left-1/2 top-1/2 h-144 w-xl -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/20 blur-[130px]"
                />
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.4 }}
                className="mx-auto max-w-2xl text-center"
            >
                <motion.h2
                    variants={item}
                    className="text-balance font-heading text-4xl font-semibold text-text sm:text-5xl"
                >
                    The Future of Home Starts Today.
                </motion.h2>

                <motion.p
                    variants={item}
                    className="mx-auto mt-4 max-w-md text-balance text-base text-text/60 sm:text-lg"
                >
                    Join thousands of homeowners who&apos;ve already made the
                    switch to intelligent living.
                </motion.p>

                <motion.div variants={item} className="mt-9">
                    <Link
                        href="#book"
                        className="inline-block rounded-full bg-accent px-8 py-4 font-heading text-base font-medium text-background transition-all duration-200 hover:shadow-[0_0_32px_rgba(94,234,212,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Book Demo
                    </Link>
                </motion.div>

                <motion.div
                    variants={item}
                    className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
                >
                    {REASSURANCES.map((reassurance) => (
                        <span
                            key={reassurance}
                            className="flex items-center gap-1.5 text-xs text-text/50"
                        >
                            <Check className="h-3.5 w-3.5 text-accent" />
                            {reassurance}
                        </span>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    );
};

export default CTA;