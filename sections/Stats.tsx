"use client";

import {
    Activity,
    Globe,
    Home as HomeIcon,
    ShieldCheck,
    type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import CountUp from "react-countup";

type Stat = {
    icon: LucideIcon;
    value: number;
    decimals?: number;
    prefix?: string;
    suffix?: string;
    label: string;
    live?: boolean;
    showBar?: boolean;
};

const STATS: Stat[] = [
    {
        icon: HomeIcon,
        value: 50000,
        suffix: "+",
        label: "Homes",
    },
    {
        icon: Activity,
        value: 18,
        suffix: "M+",
        label: "Automations Daily",
        live: true,
    },
    {
        icon: ShieldCheck,
        value: 99.98,
        decimals: 2,
        suffix: "%",
        label: "Reliability",
        showBar: true,
    },
    {
        icon: Globe,
        value: 42,
        label: "Countries",
    },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const item = {
    hidden: { opacity: 0, y: 20 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
};

const Stats = () => {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative overflow-hidden bg-background px-4 py-24 sm:py-28">
            {/* Faint spec-sheet dot grid */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-10 bg-[radial-gradient(circle,var(--color-text)_1px,transparent_1px)] bg-size-[26px_26px]"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-0 h-80 w-160 -translate-x-1/2 opacity-50 rounded-full bg-secondary/10 blur-[130px]"
            />

            <div className="relative mx-auto max-w-6xl">
                <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-text/40">
                    By the numbers
                </p>
                <h2 className="mt-3 text-center font-heading text-3xl font-semibold text-text sm:text-4xl">
                    Trusted at scale
                </h2>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                    className="mt-16 grid grid-cols-1 divide-y divide-text/10 border-y border-text/10 sm:grid-cols-2 sm:divide-x lg:grid-cols-4"
                >
                    {STATS.map((stat) => (
                        <motion.div
                            key={stat.label}
                            variants={item}
                            className="group px-2 py-8 transition-colors duration-300 sm:px-6"
                        >
                            <div className="flex items-center justify-between">
                                <stat.icon
                                    className="h-4 w-4 text-text/30 transition-colors duration-300 group-hover:text-accent"
                                    strokeWidth={1.75}
                                />
                                {stat.live && (
                                    <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-accent/70">
                                        <span className="relative flex h-1.5 w-1.5">
                                            {!reduceMotion && (
                                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                                            )}
                                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                                        </span>
                                        Live
                                    </span>
                                )}
                            </div>

                            <p className="mt-5 font-mono text-4xl font-semibold tabular-nums text-text sm:text-5xl">
                                <CountUp
                                    end={stat.value}
                                    decimals={stat.decimals}
                                    prefix={stat.prefix}
                                    suffix={stat.suffix}
                                    duration={2}
                                    separator=","
                                    enableScrollSpy
                                    scrollSpyOnce
                                    scrollSpyDelay={reduceMotion ? 0 : 100}
                                />
                            </p>

                            <p className="mt-2 text-sm text-text/50">
                                {stat.label}
                            </p>

                            {stat.showBar && (
                                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-text/10">
                                    <motion.div
                                        initial={{ scaleX: 0 }}
                                        whileInView={{
                                            scaleX: stat.value / 100,
                                        }}
                                        viewport={{ once: true, amount: 0.3 }}
                                        transition={{
                                            duration: reduceMotion ? 0 : 1.8,
                                            ease: [0.16, 1, 0.3, 1],
                                            delay: 0.2,
                                        }}
                                        style={{ transformOrigin: "left" }}
                                        className="h-full rounded-full bg-accent"
                                    />
                                </div>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Stats;
