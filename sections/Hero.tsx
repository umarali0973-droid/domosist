"use client";

import { ChevronDown, Lightbulb, Sun, Video, Zap } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const USAGE_BARS = [40, 65, 50, 80, 60, 90, 45];

const Hero = () => {
    const reduceMotion = useReducedMotion();

    const container: Variants = {
        hidden: {},
        show: {
            transition: { staggerChildren: 0.12, delayChildren: 0.1 },
        },
    };

    const item: Variants = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
    };

    const grid: Variants = {
        hidden: {},
        show: {
            transition: { staggerChildren: 0.08, delayChildren: 0.5 },
        },
    };

    const tile: Variants = {
        hidden: { opacity: 0, scale: reduceMotion ? 1 : 0.92 },
        show: {
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: EASE },
        },
    };

    return (
        <section
            id="home"
            className="relative overflow-hidden px-4 pt-36 pb-24 sm:pt-40 lg:pb-32"
        >
            {/* Ambient glow */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10"
            >
                <div className="absolute left-1/2 top-0 h-128 w-lg -translate-x-1/2 rounded-full bg-secondary/20 blur-[120px]" />
                <div className="absolute right-0 top-52 h-96 w-96 rounded-full bg-accent/10 blur-[110px]" />
            </div>

            <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2 lg:gap-12">
                {/* Left column */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="flex flex-col items-center gap-8 text-center lg:items-start lg:text-left"
                >
                    <motion.div
                        variants={item}
                        className="inline-flex items-center gap-2 rounded-full border border-text/10 bg-card/60 px-3 py-1.5 font-mono text-[11px] uppercase tracking-widest text-text/60 backdrop-blur"
                    >
                        <span className="relative flex h-1.5 w-1.5">
                            {!reduceMotion && (
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                            )}
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                        </span>
                        System Online · 12 Devices
                    </motion.div>

                    <motion.h1
                        variants={item}
                        className="font-heading text-5xl font-semibold leading-[1.05] text-text sm:text-6xl"
                    >
                        <span className="block">Your Home.</span>
                        <span className="block text-accent">
                            One Intelligent System.
                        </span>
                    </motion.h1>

                    <motion.p
                        variants={item}
                        className="max-w-md text-balance text-base text-text/60 sm:text-lg"
                    >
                        Thermostat, lighting, cameras, and energy — synced into
                        a single dashboard that learns your rhythm and runs your
                        home quietly in the background.
                    </motion.p>

                    <motion.div
                        variants={item}
                        className="flex flex-col gap-4 sm:flex-row"
                    >
                        <button className="rounded-full bg-accent px-6 py-3 font-heading text-sm font-medium text-background transition-all duration-200 hover:shadow-[0_0_28px_rgba(94,234,212,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                            Explore Products
                        </button>
                        <button className="rounded-full border border-accent/40 px-6 py-3 font-heading text-sm font-medium text-accent transition-colors duration-200 hover:border-accent hover:bg-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background">
                            Book Demo
                        </button>
                    </motion.div>
                </motion.div>

                {/* Right column — floating dashboard */}
                <div className="relative mx-auto w-full max-w-md pt-6 lg:max-w-none lg:pt-0">
                    <motion.div
                        initial={{ opacity: 0, y: reduceMotion ? 0 : 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
                        className="relative"
                    >
                        {/* Floating camera card */}
                        <motion.div
                            drag
                            dragConstraints={{
                                top: 0,
                                bottom: 0,
                                left: 0,
                                right: 0,
                            }}
                            initial={{ opacity: 0, x: 16, y: -16, rotate: 8 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                rotate: -3,
                                y: reduceMotion ? 0 : [0, -20, 0],
                            }}
                            transition={{
                                opacity: { duration: 0.6, delay: 0.9 },
                                x: { duration: 0.6, delay: 0.9 },
                                rotate: { duration: 0.6, delay: 0.9 },
                                y: reduceMotion
                                    ? { duration: 0 }
                                    : {
                                          duration: 4,
                                          repeat: Infinity,
                                          ease: "easeInOut",
                                          delay: 1.5,
                                      },
                            }}
                            whileHover={{ rotate: 0, scale: 1.04 }}
                            className="absolute -top-6 -right-3 z-20 w-36 rounded-2xl border border-text/10 bg-card/80 p-3 shadow-2xl backdrop-blur-xl sm:-right-8 sm:w-44"
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-[10px] uppercase tracking-wider text-text/50">
                                    Front Door
                                </span>
                                <span className="flex items-center gap-1 text-[10px] font-medium text-red-400">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-400" />
                                    REC
                                </span>
                            </div>
                            <div className="mt-2 flex h-16 items-center justify-center rounded-lg bg-linear-to-br from-secondary/30 to-background sm:h-20">
                                <Video
                                    className="h-6 w-6 text-text/30"
                                    strokeWidth={1.5}
                                />
                            </div>
                        </motion.div>

                        {/* Main dashboard panel */}
                        <div className="relative overflow-hidden rounded-4xl border border-text/10 bg-card/50 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-7">
                            <div className="flex items-center justify-between border-b border-text/10 pb-4">
                                <div>
                                    <p className="font-heading text-sm font-medium text-text">
                                        Living Room
                                    </p>
                                    <p className="text-xs text-text/50">
                                        Updated just now
                                    </p>
                                </div>
                                <span className="h-2 w-2 rounded-full bg-accent" />
                            </div>

                            <motion.div
                                variants={grid}
                                initial="hidden"
                                animate="show"
                                className="mt-5 grid grid-cols-2 gap-3"
                            >
                                {/* Thermostat */}
                                <motion.div
                                    variants={tile}
                                    whileHover={{ y: -3 }}
                                    className="rounded-2xl border border-text/5 bg-background/40 p-4"
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="relative h-14 w-14 shrink-0 rounded-full"
                                            style={{
                                                background:
                                                    "conic-gradient(var(--color-accent) 0% 72%, rgba(248,250,252,0.1) 72% 100%)",
                                            }}
                                        >
                                            <div className="absolute inset-1 flex items-center justify-center rounded-full bg-card">
                                                <span className="text-sm font-semibold text-text">
                                                    72°
                                                </span>
                                            </div>
                                        </div>

                                        <div>
                                            <p className="text-xs text-text/50">
                                                Thermostat
                                            </p>
                                            <p className="text-sm font-medium text-text">
                                                Comfort
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>

                                {/* Lights */}
                                <motion.div
                                    variants={tile}
                                    whileHover={{ y: -3 }}
                                    className="rounded-2xl border border-text/5 bg-background/40 p-4"
                                >
                                    <Lightbulb
                                        className="h-5 w-5 text-accent"
                                        strokeWidth={1.5}
                                    />
                                    <p className="mt-3 text-sm font-medium text-text">
                                        8 / 10 On
                                    </p>
                                    <p className="text-xs text-text/50">
                                        Smart Lights
                                    </p>
                                </motion.div>

                                {/* Weather */}
                                <motion.div
                                    variants={tile}
                                    whileHover={{ y: -3 }}
                                    className="rounded-2xl border border-text/5 bg-background/40 p-4"
                                >
                                    <Sun
                                        className="h-5 w-5 text-accent"
                                        strokeWidth={1.5}
                                    />
                                    <p className="mt-3 text-sm font-medium text-text">
                                        72°F Clear
                                    </p>
                                    <p className="text-xs text-text/50">
                                        Austin, TX
                                    </p>
                                </motion.div>

                                {/* Electricity usage */}
                                <motion.div
                                    variants={tile}
                                    whileHover={{ y: -3 }}
                                    className="rounded-2xl border border-text/5 bg-background/40 p-4"
                                >
                                    <div className="flex items-center justify-between">
                                        <Zap
                                            className="h-5 w-5 text-accent"
                                            strokeWidth={1.5}
                                        />
                                        <span className="text-[10px] font-medium text-accent">
                                            -12%
                                        </span>
                                    </div>
                                    <div className="mt-3 flex h-6 items-end gap-1">
                                        {USAGE_BARS.map((h, i) => (
                                            <motion.span
                                                key={i}
                                                initial={{
                                                    scaleY: reduceMotion
                                                        ? 1
                                                        : 0,
                                                }}
                                                animate={{ scaleY: 1 }}
                                                transition={{
                                                    delay: 0.8 + i * 0.05,
                                                    duration: 0.4,
                                                }}
                                                style={{ height: `${h}%` }}
                                                className="w-1.5 origin-bottom rounded-sm bg-accent/60"
                                            />
                                        ))}
                                    </div>
                                    <p className="mt-2 text-xs text-text/50">
                                        2.4 kWh Today
                                    </p>
                                </motion.div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll cue */}
            <motion.a
                href="#destinations"
                aria-label="Scroll to explore"
                animate={reduceMotion ? {} : { y: [0, 8, 0] }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full border border-text/10 bg-card/40 p-2 text-text/50 backdrop-blur transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary sm:flex"
            >
                <ChevronDown className="h-4 w-4" />
            </motion.a>
        </section>
    );
};

export default Hero;
