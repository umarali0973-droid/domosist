"use client";

import Link from "next/link";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";

const NAV_LINKS = [
    { href: "#products", label: "Products" },
    { href: "#reviews", label: "Reviews" },
    { href: "#preferences", label: "Preferences" },
    { href: "#contactus", label: "Contact Us" },
];

// Height of the fixed pill nav (plus breathing room) so scrolled-to
// sections don't end up hidden underneath it.
const SCROLL_OFFSET = 96;

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const reduceMotion = useReducedMotion();

    const scrollToSection = (
        e: React.MouseEvent<HTMLAnchorElement>,
        href: string
    ) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (!target) return;

        const top =
            target.getBoundingClientRect().top + window.scrollY - SCROLL_OFFSET;

        window.scrollTo({
            top,
            behavior: reduceMotion ? "auto" : "smooth",
        });
        setIsOpen(false);
    };

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-4 pt-6">
            <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-text/10 bg-card/40 px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                {/* Logo */}
                <Link href="#" className="relative shrink-0">
                    <span className="font-heading text-2xl font-semibold tracking-tight text-text">
                        Domosist
                    </span>
                    <span
                        aria-hidden
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-px w-full bg-linear-to-r from-transparent via-secondary via-40% to-accent"
                    />
                    <span
                        aria-hidden
                        className="pointer-events-none absolute -bottom-1.5 left-0 h-px w-full bg-linear-to-r from-transparent via-secondary/60 via-40% to-accent/60 blur-[3px]"
                    />
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-8 text-sm md:flex">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className="text-text/70 transition-colors duration-200 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop CTA */}
                <Link
                    href="#book"
                    className="hidden shrink-0 rounded-full bg-accent px-5 py-2 text-sm font-medium text-background transition-all duration-200 hover:shadow-[0_0_24px_rgba(94,234,212,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary md:inline-block"
                >
                    Book Demo
                </Link>

                {/* Mobile toggle */}
                <button
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    className="group relative flex h-4 w-7 flex-col justify-between md:hidden"
                >
                    <span
                        className={`block h-px w-full origin-center bg-text transition-all duration-300 ${
                            isOpen ? "translate-y-1.75 rotate-45" : ""
                        }`}
                    />
                    <span
                        className={`block h-px w-full bg-text transition-opacity duration-300 ${
                            isOpen ? "opacity-0" : ""
                        }`}
                    />
                    <span
                        className={`block h-px origin-center bg-text transition-all duration-300 ${
                            isOpen
                                ? "-translate-y-1.75 -rotate-45 w-full"
                                : "w-3/5 group-hover:w-full"
                        }`}
                    />
                </button>
            </nav>

            {/* Mobile menu */}
            <div
                id="mobile-menu"
                className={`mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border bg-card/60 backdrop-blur-xl transition-all duration-300 ease-out md:hidden ${
                    isOpen
                        ? "max-h-80 border-text/10 opacity-100"
                        : "max-h-0 border-transparent opacity-0"
                }`}
            >
                <ul className="flex flex-col gap-1 px-6 py-4">
                    {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                            <a
                                href={link.href}
                                onClick={(e) => scrollToSection(e, link.href)}
                                className="block py-2 text-sm text-text/70 transition-colors duration-200 hover:text-accent"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                    <li className="pt-2">
                        <Link
                            href="#book"
                            onClick={() => setIsOpen(false)}
                            className="block rounded-full bg-accent px-5 py-2.5 text-center text-sm font-medium text-background"
                        >
                            Book Demo
                        </Link>
                    </li>
                </ul>
            </div>
        </header>
    );
};

export default Navbar;