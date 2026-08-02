"use client";

import Heading from "@/components/Heading";
import {
    AudioLines,
    BatteryFull,
    Car,
    Cloudy,
    Shield,
    Spotlight,
    type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

type Device = {
    title: string;
    description: string;
    stat: string;
    icon: LucideIcon;
    size: "lg" | "sm";
};

const devices: Device[] = [
    {
        title: "Smart Lighting",
        description:
            "Adjust brightness and color across every room, individually or all at once.",
        stat: "18 lights connected",
        icon: Spotlight,
        size: "lg",
    },
    {
        title: "Security",
        description: "Live monitoring with instant motion alerts.",
        stat: "Armed",
        icon: Shield,
        size: "sm",
    },
    {
        title: "Climate",
        description: "Auto-balances temperature room by room.",
        stat: "70°F Avg",
        icon: Cloudy,
        size: "sm",
    },
    {
        title: "Audio",
        description: "Whole-home sound, synced across every speaker.",
        stat: "3 zones playing",
        icon: AudioLines,
        size: "sm",
    },
    {
        title: "Garage",
        description: "Remote access with real-time entry status.",
        stat: "Closed",
        icon: Car,
        size: "sm",
    },
    {
        title: "Energy",
        description:
            "Track consumption and savings across your whole home in real time.",
        stat: "-18% this month",
        icon: BatteryFull,
        size: "lg",
    },
];

const EQ_BARS = [40, 90, 60, 100, 55, 75, 45];
const ENERGY_BARS = [55, 70, 45, 85, 60, 95, 50, 65, 80, 40];
const LIGHT_DOTS = [
    0.9, 0.35, 0.7, 1, 0.25, 0.55, 0.8, 0.4, 0.95, 0.3, 0.65, 1, 0.45, 0.85,
    0.35, 0.6, 0.9, 0.5,
];

const SmartDevices = () => {
    const reduceMotion = useReducedMotion();

    const container: Variants = {
        hidden: {},
        show: {
            transition: { staggerChildren: 0.1, delayChildren: 0.05 },
        },
    };

    const card: Variants = {
        hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
        },
    };

    return (
        <section id="products" className="px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-6xl">
                <Heading title="Smart Devices" />

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
                >
                    {devices.map((device) => (
                        <motion.div
                            key={device.title}
                            variants={card}
                            whileHover={{ y: -6 }}
                            transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 24,
                            }}
                            className={`group relative overflow-hidden rounded-3xl border border-accent/15 bg-card p-6 transition-colors duration-300 hover:border-accent/40 ${
                                device.size === "lg"
                                    ? "sm:col-span-2 lg:row-span-2 lg:min-h-76"
                                    : "lg:min-h-36"
                            }`}
                        >
                            {/* Ambient hover glow */}
                            <div
                                aria-hidden
                                className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-colors duration-500 group-hover:bg-accent/15"
                            />

                            <div className="relative flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-background transition-transform duration-300 group-hover:scale-110 group-hover:border-accent/50">
                                    <device.icon
                                        className="size-5 text-accent"
                                        strokeWidth={1.75}
                                    />
                                </div>
                                <div>
                                    <p className="font-heading text-lg font-semibold text-text">
                                        {device.title}
                                    </p>
                                    <p className="text-xs text-text/50">
                                        {device.stat}
                                    </p>
                                </div>
                            </div>

                            <p className="relative mt-4 text-sm leading-relaxed text-text/60">
                                {device.description}
                            </p>

                            {/* Signature visual per card */}
                            {device.title === "Smart Lighting" && (
                                <div className="relative mt-8 flex flex-wrap gap-2">
                                    {LIGHT_DOTS.map((o, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{
                                                opacity: reduceMotion ? o : 0.1,
                                            }}
                                            whileInView={{ opacity: o }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: i * 0.03,
                                                duration: 0.6,
                                            }}
                                            className="h-4 w-4 rounded-md bg-accent"
                                        />
                                    ))}
                                </div>
                            )}

                            {device.title === "Audio" && (
                                <div className="relative mt-6 flex h-8 items-end gap-1">
                                    {EQ_BARS.map((h, i) => (
                                        <motion.span
                                            key={i}
                                            animate={
                                                reduceMotion
                                                    ? { scaleY: 1 }
                                                    : { scaleY: [0.3, 1, 0.3] }
                                            }
                                            transition={{
                                                duration: 1.1 + (i % 3) * 0.2,
                                                repeat: reduceMotion
                                                    ? 0
                                                    : Infinity,
                                                ease: "easeInOut",
                                                delay: i * 0.08,
                                            }}
                                            style={{ height: `${h}%` }}
                                            className="w-1.5 origin-bottom rounded-sm bg-accent/70"
                                        />
                                    ))}
                                </div>
                            )}

                            {device.title === "Energy" && (
                                <div className="relative mt-8 flex h-24 items-end gap-1.5">
                                    {ENERGY_BARS.map((h, i) => (
                                        <motion.span
                                            key={i}
                                            initial={{
                                                scaleY: reduceMotion ? 1 : 0,
                                            }}
                                            whileInView={{ scaleY: 1 }}
                                            viewport={{ once: true }}
                                            transition={{
                                                delay: i * 0.06,
                                                duration: 0.5,
                                                ease: [0.16, 1, 0.3, 1],
                                            }}
                                            style={{ height: `${h}%` }}
                                            className="w-full origin-bottom rounded-sm bg-linear-to-t from-accent/40 to-accent"
                                        />
                                    ))}
                                </div>
                            )}

                            {device.title === "Security" && (
                                <span className="relative mt-6 inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-background px-2.5 py-1 text-[10px] font-medium text-accent">
                                    <span className="relative flex h-1.5 w-1.5">
                                        {!reduceMotion && (
                                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                                        )}
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                                    </span>
                                    Monitoring
                                </span>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default SmartDevices;
