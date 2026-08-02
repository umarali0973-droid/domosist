"use client";

import { useEffect, useRef, useState } from "react";
import Heading from "@/components/Heading";
import {
    Briefcase,
    Home as HomeIcon,
    LogOut,
    Moon,
    Pause,
    Play,
    Sun,
    type LucideIcon,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Mode = {
    id: string;
    title: string;
    time: string;
    icon: LucideIcon;
    color: "accent" | "secondary";
    description: string;
    settings: string[];
};

const MODES: Mode[] = [
    {
        id: "morning",
        title: "Morning",
        time: "6:30 AM",
        icon: Sun,
        color: "accent",
        description:
            "Wakes the house up gently, before you're even out of bed.",
        settings: [
            "Blinds Open",
            "Lights 40%",
            "Coffee Machine ON",
            "Temperature 22°C",
            "Morning Playlist",
        ],
    },
    {
        id: "leave-home",
        title: "Leave Home",
        time: "8:00 AM",
        icon: LogOut,
        color: "secondary",
        description: "One tap secures everything behind you.",
        settings: [
            "Lights OFF",
            "Doors Locked",
            "Alarm Armed",
            "Robot Vacuum Starts",
        ],
    },
    {
        id: "work-mode",
        title: "Work Mode",
        time: "9 AM – 5 PM",
        icon: Briefcase,
        color: "accent",
        description: "Keeps the home efficient and quiet while you're away.",
        settings: [
            "Thermostat Eco",
            "Cameras Active",
            "Lights OFF",
            "Do Not Disturb",
        ],
    },
    {
        id: "return-home",
        title: "Return Home",
        time: "5:30 PM",
        icon: HomeIcon,
        color: "secondary",
        description: "Welcomes you back before you even reach the door.",
        settings: [
            "Doors Unlock",
            "Lights 70%",
            "Temperature 22°C",
            "Music Resumes",
        ],
    },
    {
        id: "night",
        title: "Night",
        time: "10:30 PM",
        icon: Moon,
        color: "secondary",
        description: "Winds everything down and locks up for the night.",
        settings: [
            "Lights OFF",
            "Doors Locked",
            "Temperature 18°C",
            "Security Armed",
        ],
    },
];

const COLOR_STYLES = {
    accent: {
        icon: "text-accent",
        iconBg: "border-accent/25 bg-accent/10",
        chip: "border-accent/25 text-accent",
        chipBorder: "border-accent/20",
        button: "bg-accent text-background hover:shadow-[0_0_24px_rgba(94,234,212,0.4)]",
    },
    secondary: {
        icon: "text-secondary",
        iconBg: "border-secondary/25 bg-secondary/10",
        chip: "border-secondary/25 text-secondary",
        chipBorder: "border-secondary/20",
        button: "bg-secondary text-text hover:shadow-[0_0_24px_rgba(99,102,241,0.4)]",
    },
} as const;

const ENTER_EASE = [0.16, 1, 0.3, 1] as const;
const ENTER_MS = 650;
const HOLD_SMALL_MS = 350;
const HOLD_EXPANDED_MS = 2200;
const COMPRESS_MS = 450;

const Automation = () => {
    const reduceMotion = useReducedMotion();
    const [activeIndex, setActiveIndex] = useState(0);
    const [expanded, setExpanded] = useState(false);
    const [activatedId, setActivatedId] = useState<string>("morning");
    const [isPlaying, setIsPlaying] = useState(!reduceMotion);
    const isPlayingRef = useRef(isPlaying);

    useEffect(() => {
        isPlayingRef.current = isPlaying;
    }, [isPlaying]);

    // Drives the enter -> hold -> expand -> hold -> compress -> advance cycle
    // for whichever mode is currently active. Re-runs every time a new mode
    // becomes active (activeIndex changes), and cleans up its own timers if
    // interrupted (e.g. by a dot click) before completing.
    useEffect(() => {
        setExpanded(false);

        if (reduceMotion) {
            setExpanded(true);
            return;
        }

        const timers: number[] = [];

        const enterTimer = window.setTimeout(() => {
            if (!isPlayingRef.current) return;
            setExpanded(true);

            const expandedTimer = window.setTimeout(() => {
                if (!isPlayingRef.current) return;
                setExpanded(false);

                const compressTimer = window.setTimeout(() => {
                    if (!isPlayingRef.current) return;
                    setActiveIndex((i) => (i + 1) % MODES.length);
                }, COMPRESS_MS);
                
                timers.push(compressTimer);
            }, HOLD_EXPANDED_MS);
            
            timers.push(expandedTimer);
        }, ENTER_MS + HOLD_SMALL_MS);
        
        timers.push(enterTimer);

        return () => timers.forEach((t) => window.clearTimeout(t));
    }, [activeIndex, reduceMotion]);

    const mode = MODES[activeIndex];
    const styles = COLOR_STYLES[mode.color];
    const activatedMode = MODES.find((m) => m.id === activatedId);

    const advance = () => setActiveIndex((i) => (i + 1) % MODES.length);

    const goTo = (i: number) => setActiveIndex(i);

    const togglePlay = () => {
        if (isPlaying) {
            setIsPlaying(false);
        } else {
            setIsPlaying(true);
            advance();
        }
    };

    return (
        <section  id="preferences" className="px-4 py-20 sm:py-24 lg:py-28">
            <div className="mx-auto max-w-3xl lg:max-w-4xl xl:max-w-5xl">
                <Heading title="Automate your preferences" />
                <p className="mx-auto mt-3 max-w-md text-center text-sm text-text/50 lg:max-w-lg lg:text-base">
                    Save your favorite settings as a Mode, then bring your whole
                    home into that state with a single tap.
                </p>

                <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text/50 lg:mt-5 lg:text-sm">
                    <span className="relative flex h-1.5 w-1.5">
                        {isPlaying && !reduceMotion && (
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                        )}
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    Currently running:{" "}
                    <span className="font-medium text-text">
                        {activatedMode?.title ?? "Manual"}
                    </span>
                </div>

                <div className="relative mt-10 lg:mt-12">
                    <button
                        onClick={togglePlay}
                        aria-label={
                            isPlaying ? "Pause carousel" : "Play carousel"
                        }
                        className="absolute right-0 top-0 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-text/10 bg-card/60 text-text/50 backdrop-blur transition-colors duration-200 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:h-9 lg:w-9"
                    >
                        {isPlaying ? (
                            <Pause className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                        ) : (
                            <Play className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
                        )}
                    </button>

                    <div className="relative h-115 overflow-hidden sm:h-100 lg:h-110 xl:h-115">
                        <AnimatePresence mode="popLayout">
                            <motion.div
                                key={mode.id}
                                className="absolute inset-x-0 top-6 mx-auto w-[86%] sm:w-104 lg:w-120 xl:w-136"
                                initial={{ x: "-130%", scale: 0.8, opacity: 0 }}
                                animate={{
                                    x: "0%",
                                    scale: expanded ? 1 : 0.8,
                                    opacity: 1,
                                }}
                                transition={
                                    reduceMotion
                                        ? { duration: 0.3 }
                                        : {
                                              x: {
                                                  duration: ENTER_MS / 1000,
                                                  ease: ENTER_EASE,
                                              },
                                              opacity: {
                                                  duration: ENTER_MS / 1000,
                                                  ease: ENTER_EASE,
                                              },
                                              scale: {
                                                  type: "spring",
                                                  stiffness: 260,
                                                  damping: 22,
                                              },
                                          }
                                }
                                exit={{
                                    x: "130%",
                                    scale: 0.8,
                                    opacity: 0,
                                    transition: reduceMotion
                                        ? { duration: 0.3 }
                                        : {
                                              type: "spring",
                                              stiffness: 240,
                                              damping: 26,
                                          },
                                }}
                            >
                                <div className="relative overflow-hidden rounded-[1.75rem] border border-text/10 bg-card/70 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl sm:p-8 lg:p-10">
                                    <div
                                        aria-hidden
                                        className={`pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full blur-3xl lg:h-56 lg:w-56 ${
                                            mode.color === "accent"
                                                ? "bg-accent/10"
                                                : "bg-secondary/10"
                                        }`}
                                    />

                                    <div className="relative flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`flex h-12 w-12 items-center justify-center rounded-2xl border lg:h-14 lg:w-14 ${styles.iconBg}`}
                                            >
                                                <mode.icon
                                                    className={`h-5 w-5 lg:h-6 lg:w-6 ${styles.icon}`}
                                                    strokeWidth={1.75}
                                                />
                                            </div>
                                            <div>
                                                <p className="font-heading text-2xl font-semibold text-text lg:text-3xl">
                                                    {mode.title}
                                                </p>
                                                <p className="font-mono text-xs text-text/40 lg:text-sm">
                                                    {mode.time}
                                                </p>
                                            </div>
                                        </div>

                                        {activatedId === mode.id && (
                                            <span
                                                className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-medium lg:px-3 lg:py-1.5 lg:text-xs ${styles.chip}`}
                                            >
                                                Active
                                            </span>
                                        )}
                                    </div>

                                    <p className="relative mt-5 text-sm leading-relaxed text-text/60 lg:mt-6 lg:text-base">
                                        {mode.description}
                                    </p>

                                    <motion.div
                                        initial="hidden"
                                        animate="show"
                                        transition={{
                                            delayChildren: reduceMotion
                                                ? 0
                                                : 1.15,
                                            staggerChildren: 0.06,
                                        }}
                                        className="relative mt-6 flex flex-wrap gap-2 lg:mt-7 lg:gap-2.5"
                                    >
                                        {mode.settings.map((setting) => (
                                            <motion.span
                                                key={setting}
                                                variants={{
                                                    hidden: {
                                                        opacity: 0,
                                                        y: reduceMotion ? 0 : 8,
                                                    },
                                                    show: { opacity: 1, y: 0 },
                                                }}
                                                transition={{ duration: 0.35 }}
                                                className={`rounded-full border bg-background/50 px-3 py-1.5 font-mono text-xs text-text/70 lg:px-3.5 lg:py-2 lg:text-sm ${styles.chipBorder}`}
                                            >
                                                {setting}
                                            </motion.span>
                                        ))}
                                    </motion.div>

                                    <button
                                        onClick={() => setActivatedId(mode.id)}
                                        className={`relative mt-7 w-full rounded-full px-4 py-2.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:mt-8 lg:py-3 lg:text-base ${styles.button}`}
                                    >
                                        {activatedId === mode.id
                                            ? "Activated"
                                            : "Activate Mode"}
                                    </button>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

                <div className="mt-2 flex justify-center gap-2 lg:mt-3 lg:gap-2.5">
                    {MODES.map((m, i) => (
                        <button
                            key={m.id}
                            onClick={() => goTo(i)}
                            aria-label={`Show ${m.title} mode`}
                            aria-current={i === activeIndex}
                            className={`h-1.5 rounded-full transition-all duration-300 lg:h-2 ${
                                i === activeIndex
                                    ? "w-6 bg-accent lg:w-7"
                                    : "w-1.5 bg-text/20 hover:bg-text/40 lg:w-2"
                            }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Automation;