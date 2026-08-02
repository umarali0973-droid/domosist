"use client";

import Heading from "@/components/Heading";
import {
    Cpu,
    Network,
    ShieldCheck,
    Sparkles,
    Zap,
    type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

type Reason = {
    icon: LucideIcon;
    title: string;
    description: string;
    metricLabel: string;
    metricValue: string;
    color: "accent" | "secondary";
};

const REASONS: Reason[] = [
    {
        icon: Network,
        title: "Unified Ecosystem",
        description:
            "Every device, every brand, one dashboard. No more switching between five different apps to manage your home.",
        metricLabel: "Integrations",
        metricValue: "40+",
        color: "accent",
    },
    {
        icon: Sparkles,
        title: "AI Automation",
        description:
            "Domosist learns your routines and adapts on its own, refining every automation the longer you live in your home.",
        metricLabel: "Learns your routine in",
        metricValue: "7 Days",
        color: "secondary",
    },
    {
        icon: ShieldCheck,
        title: "Privacy-First",
        description:
            "Sensitive data is processed on-device by default. Nothing leaves your home network unless you say so.",
        metricLabel: "Cloud dependency",
        metricValue: "None",
        color: "accent",
    },
    {
        icon: Zap,
        title: "Energy Savings",
        description:
            "Smart scheduling and real-time usage tracking cut waste automatically, without you lifting a finger.",
        metricLabel: "Reduce energy usage",
        metricValue: "up to 32%",
        color: "secondary",
    },
    {
        icon: Cpu,
        title: "Future-Proof Hardware",
        description:
            "Modular components and rolling firmware updates mean your setup keeps improving long after installation.",
        metricLabel: "Firmware support",
        metricValue: "10 Years",
        color: "accent",
    },
];

const COLOR_STYLES = {
    accent: {
        text: "text-accent",
        iconBg: "border-accent/25 bg-accent/10",
        ring: "border-accent/30",
        glow: "bg-accent/10",
        shadow: "shadow-accent/20",
    },
    secondary: {
        text: "text-secondary",
        iconBg: "border-secondary/25 bg-secondary/10",
        ring: "border-secondary/30",
        glow: "bg-secondary/10",
        shadow: "shadow-secondary/20",
    },
} as const;

const ConceptVisual = ({ reason }: { reason: Reason }) => {
    const reduceMotion = useReducedMotion();
    const styles = COLOR_STYLES[reason.color];

    return (
        <div className="relative mx-auto aspect-4/3 w-full max-w-md">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-4xl border border-text/10 bg-card/50 backdrop-blur-2xl">
                {/* Ambient glow */}
                <motion.div
                    aria-hidden
                    animate={
                        reduceMotion
                            ? { opacity: 0.25 }
                            : {
                                  opacity: [0.15, 0.35, 0.15],
                                  scale: [1, 1.12, 1],
                              }
                    }
                    transition={
                        reduceMotion
                            ? { duration: 0 }
                            : {
                                  duration: 3.6,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                              }
                    }
                    style={{ willChange: "transform, opacity" }}
                    className={`pointer-events-none absolute h-64 w-64 rounded-full blur-3xl ${styles.glow}`}
                />

                {/* Radar rings — masked so they dissolve at the edges instead of hard-clipping */}
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                    {[0, 1, 2].map((i) => (
                        <motion.span
                            key={i}
                            initial={{ scale: 0.55, opacity: 0 }}
                            animate={
                                reduceMotion
                                    ? { scale: 0.85, opacity: 0.12 }
                                    : {
                                          scale: [0.55, 1.05, 1.6],
                                          opacity: [0, 0.45, 0],
                                      }
                            }
                            transition={
                                reduceMotion
                                    ? { duration: 0 }
                                    : {
                                          duration: 3.6,
                                          repeat: Infinity,
                                          ease: [0.4, 0, 0.2, 1],
                                          delay: i * 1.2,
                                      }
                            }
                            style={{ willChange: "transform, opacity" }}
                            className={`absolute h-28 w-28 rounded-full border ${styles.ring}`}
                        />
                    ))}
                </div>

                {/* Central icon */}
                <motion.div
                    animate={
                        reduceMotion ? undefined : { scale: [1, 1.045, 1] }
                    }
                    transition={
                        reduceMotion
                            ? { duration: 0 }
                            : {
                                  duration: 3.6,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                              }
                    }
                    style={{ willChange: "transform" }}
                    className={`relative flex h-20 w-20 items-center justify-center rounded-3xl border shadow-xl ${styles.iconBg} ${styles.shadow}`}
                >
                    <reason.icon
                        className={`h-8 w-8 ${styles.text}`}
                        strokeWidth={1.5}
                    />
                </motion.div>
            </div>

            {/* Floating metric badge */}
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="absolute -bottom-5 left-6 rounded-2xl border border-text/10 bg-card/90 px-4 py-3 shadow-xl backdrop-blur-xl"
            >
                <p className="font-mono text-[10px] uppercase tracking-wider text-text/40">
                    {reason.metricLabel}
                </p>
                <p className={`text-lg font-semibold ${styles.text}`}>
                    {reason.metricValue}
                </p>
            </motion.div>
        </div>
    );
};

const WhyChooseUs = () => {
    return (
        <section className="overflow-x-hidden px-4 py-24 overflow-y:visible sm:py-28">
            <div className="mx-auto max-w-6xl">
                <Heading title="Why Choose Domosist" />
                <p className="mx-auto mt-3 max-w-md text-center text-sm text-text/50">
                    Five reasons homeowners, architects, and tech enthusiasts
                    trust Domosist to run their homes.
                </p>

                <div className="mt-16 flex flex-col gap-24 sm:mt-20 sm:gap-28">
                    {REASONS.map((reason, i) => {
                        const reversed = i % 2 === 1;
                        return (
                            <div
                                key={reason.title}
                                className={`flex flex-col items-center gap-10 lg:gap-16 ${
                                    reversed
                                        ? "lg:flex-row-reverse"
                                        : "lg:flex-row"
                                }`}
                            >
                                <motion.div
                                    initial={{
                                        opacity: 0,
                                        x: reversed ? 40 : -40,
                                    }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{
                                        duration: 0.7,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="w-full lg:w-1/2"
                                >
                                    <ConceptVisual reason={reason} />
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.4 }}
                                    transition={{
                                        duration: 0.6,
                                        delay: 0.1,
                                        ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="w-full text-center lg:w-1/2 lg:text-left"
                                >
                                    <span className="font-mono text-xs uppercase tracking-widest text-text/40">
                                        0{i + 1}
                                    </span>
                                    <h3 className="mt-2 font-heading text-2xl font-semibold text-text sm:text-3xl">
                                        {reason.title}
                                    </h3>
                                    <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-text/60 lg:mx-0 sm:text-base">
                                        {reason.description}
                                    </p>
                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;