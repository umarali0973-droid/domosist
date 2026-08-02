"use client";

import { useEffect, useRef, useState } from "react";
import Heading from "@/components/Heading";
import { ChevronLeft, ChevronRight, Home as HomeIcon, Quote } from "lucide-react";
import { motion } from "framer-motion";

type Testimonial = {
    name: string;
    occupation: string;
    homeType: string;
    quote: string;
    initials: string;
};

const TESTIMONIALS: Testimonial[] = [
    {
        name: "Sarah Johnson",
        occupation: "Architect",
        homeType: "Modern Villa",
        quote: "Every system I speced into this house finally talks to the others. I stopped juggling five apps the first week.",
        initials: "SJ",
    },
    {
        name: "James Okafor",
        occupation: "Software Engineer",
        homeType: "Downtown Loft",
        quote: "Everything runs locally by default. I could actually audit what my home was doing, which sold me instantly.",
        initials: "JO",
    },
    {
        name: "Elena Ruiz",
        occupation: "Interior Designer",
        homeType: "Family Home",
        quote: "Clients notice the dashboard before they notice the furniture. It's the first smart home setup that looks as good as it works.",
        initials: "ER",
    },
];

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
};

const item = {
    hidden: { opacity: 0, y: 24 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
};

const Testimonials = () => {
    const trackRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [activeIndex, setActiveIndex] = useState(0);
    const suppressScrollSync = useRef(false);
    const suppressTimeout = useRef<ReturnType<typeof setTimeout>>();

    useEffect(() => {
        const track = trackRef.current;
        if (!track) return;

        let frame: number;

        const handleScroll = () => {
            // Ignore scroll-driven recalculation while a click just set the
            // index directly — otherwise an edge card that can't scroll far
            // enough to be perfectly centered gets overwritten back to
            // whichever card the viewport center actually lands closest to.
            if (suppressScrollSync.current) return;

            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const center = track.scrollLeft + track.clientWidth / 2;
                let closest = 0;
                let minDistance = Infinity;

                cardRefs.current.forEach((el, i) => {
                    if (!el) return;
                    const cardCenter = el.offsetLeft + el.offsetWidth / 2;
                    const distance = Math.abs(cardCenter - center);
                    if (distance < minDistance) {
                        minDistance = distance;
                        closest = i;
                    }
                });

                setActiveIndex(closest);
            });
        };

        track.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => {
            track.removeEventListener("scroll", handleScroll);
            cancelAnimationFrame(frame);
            clearTimeout(suppressTimeout.current);
        };
    }, []);

    const scrollToIndex = (i: number) => {
        const clamped = Math.max(0, Math.min(TESTIMONIALS.length - 1, i));

        // The click is the source of truth: set the index immediately so
        // dots/arrows respond right away, and hold the scroll listener off
        // until the smooth scroll settles so it can't second-guess us.
        suppressScrollSync.current = true;
        setActiveIndex(clamped);

        cardRefs.current[clamped]?.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
        });

        clearTimeout(suppressTimeout.current);
        suppressTimeout.current = setTimeout(() => {
            suppressScrollSync.current = false;
        }, 600);
    };

    return (
        <section id="reviews" className="overflow-x-hidden px-4 py-24 overflow-y:visible sm:py-28">
            <div className="mx-auto w-full max-w-6xl">
                <Heading title="Loved by homeowners" />
                <p className="mx-auto mt-3 max-w-md text-center text-sm text-text/50">
                    A few words from the people already living with Domosist.
                </p>

                <div className="relative mt-14">
                    {/* Prev / next arrows — carousel breakpoints only */}
                    <button
                        onClick={() => scrollToIndex(activeIndex - 1)}
                        disabled={activeIndex === 0}
                        aria-label="Previous testimonial"
                        className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-text/10 bg-card/80 text-text/70 shadow-lg backdrop-blur-xl transition-opacity duration-200 hover:text-accent disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:hidden"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => scrollToIndex(activeIndex + 1)}
                        disabled={activeIndex === TESTIMONIALS.length - 1}
                        aria-label="Next testimonial"
                        className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-text/10 bg-card/80 text-text/70 shadow-lg backdrop-blur-xl transition-opacity duration-200 hover:text-accent disabled:pointer-events-none disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary lg:hidden"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </button>

                    <motion.div
                        ref={trackRef}
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto overflow-y-visible scroll-smooth scroll-px-10 px-10 pb-2 [-webkit-overflow-scrolling:touch] [-ms-overflow-style:none] scrollbar-width:none [&::-webkit-scrollbar]:hidden lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0"
                    >
                        {TESTIMONIALS.map((t, i) => (
                            <motion.div
                                key={t.name}
                                ref={(el) => {
                                    cardRefs.current[i] = el;
                                }}
                                variants={item}
                                transition={{
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 24,
                                }}
                                className="group relative w-[82%] shrink-0 snap-center sm:w-[60%] md:w-[42%] lg:w-auto"
                            >
                                {/* Hover glow */}
                                <div
                                    aria-hidden
                                    className="pointer-events-none absolute -inset-2 -z-10 rounded-4xl bg-accent/0 blur-2xl transition-colors duration-500 group-hover:bg-accent/10"
                                />

                                <div className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-text/10 bg-card/60 p-6 backdrop-blur-xl transition-colors duration-300 group-hover:border-accent/30 sm:p-7">
                                    <Quote
                                        aria-hidden
                                        className="pointer-events-none absolute right-5 top-5 h-10 w-10 text-text/6"
                                        strokeWidth={1}
                                        fill="currentColor"
                                    />

                                    <div className="relative flex items-center gap-3">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-text/10 bg-linear-to-br from-accent/25 to-secondary/25 text-sm font-semibold text-text">
                                            {t.initials}
                                        </div>
                                        <div>
                                            <p className="font-heading text-sm font-semibold text-text">
                                                {t.name}
                                            </p>
                                            <p className="text-xs text-text/50">
                                                {t.occupation}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="relative mt-5 flex-1 text-sm leading-relaxed text-text/70 sm:text-[15px]">
                                        &ldquo;{t.quote}&rdquo;
                                    </p>

                                    <div className="relative mt-6 flex items-center gap-2 border-t border-text/10 pt-4">
                                        <HomeIcon
                                            className="h-3.5 w-3.5 text-accent"
                                            strokeWidth={1.75}
                                        />
                                        <span className="text-xs text-text/50">
                                            {t.homeType}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Dot navigation — generous tap targets, carousel breakpoints only */}
                <div className="mt-4 flex items-center justify-center gap-1 lg:hidden">
                    {TESTIMONIALS.map((t, i) => (
                        <button
                            key={t.name}
                            onClick={() => scrollToIndex(i)}
                            aria-label={`Show testimonial from ${t.name}`}
                            aria-current={i === activeIndex}
                            className="flex h-10 w-10 items-center justify-center"
                        >
                            <span
                                className={`block h-2 rounded-full transition-all duration-300 ${
                                    i === activeIndex
                                        ? "w-6 bg-accent"
                                        : "w-2 bg-text/20"
                                }`}
                            />
                        </button>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;