"use client";

import {
    motion,
    useScroll,
    useMotionValueEvent,
    useMotionValue,
    useSpring,
    useTransform,
    MotionValue,
} from "framer-motion";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
    Home, User, Briefcase, Code, Linkedin, Github,
    MessageSquare, Trophy, FileText, Command,
} from "lucide-react";
import { profile } from "@/lib/data";

const NAV_LINKS = [
    { id: "home", name: "Home", icon: Home },
    { id: "projects", name: "Projects", icon: Briefcase },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "skills", name: "Skills", icon: Code },
    { id: "about", name: "About", icon: User },
    { id: "achievements", name: "Achievements", icon: Trophy },
    { id: "contact", name: "Contact", icon: MessageSquare },
] as const;

function DockItem({
    children,
    mouseY,
    name,
    active = false,
}: {
    children: React.ReactNode;
    mouseY: MotionValue<number>;
    name: string;
    active?: boolean;
}) {
    const ref = useRef<HTMLDivElement>(null);

    const distance = useTransform(mouseY, (val: number) => {
        const bounds = ref.current?.getBoundingClientRect() ?? { y: 0, height: 0 };
        return val - bounds.y - bounds.height / 2;
    });

    const sizeSync = useTransform(distance, [-100, 0, 100], [40, 60, 40]);
    const size = useSpring(sizeSync, { mass: 0.1, stiffness: 150, damping: 12 });

    return (
        <motion.div
            ref={ref}
            style={{ height: size }}
            className="group relative flex aspect-square items-center justify-center rounded-full"
        >
            {children}
            {/* Tooltip — sits to the left of the rail */}
            <span
                role="tooltip"
                className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded border border-glass-border bg-black/80 px-2 py-1 font-mono text-[10px] text-ink-dim opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-within:opacity-100"
            >
                {name}
            </span>
            {/* Active section indicator */}
            {active && (
                <motion.span
                    layoutId="dock-active"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute -left-1.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent-bright shadow-[0_0_8px_#7db1ff]"
                />
            )}
        </motion.div>
    );
}

export default function PillNavbar() {
    const { scrollY, scrollYProgress } = useScroll();
    const [hidden, setHidden] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const mouseY = useMotionValue(Infinity);
    const progressScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        // Hide while scrolling down, reveal on any upward intent or near page ends
        const nearBottom =
            window.innerHeight + latest >= document.body.scrollHeight - 120;
        setHidden(latest > previous && latest > 150 && !nearBottom);
    });

    // Track which section owns the viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) setActiveSection(entry.target.id);
                }
            },
            { rootMargin: "-40% 0px -55% 0px" },
        );
        NAV_LINKS.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const socialLinks = [
        { name: "LinkedIn", icon: Linkedin, href: profile.social.linkedin },
        { name: "GitHub", icon: Github, href: profile.social.github },
        { name: "Resume", icon: FileText, href: profile.resumeUrl },
    ];

    return (
        <>
        <nav aria-label="Mobile" className="fixed inset-x-0 bottom-0 z-50 flex justify-evenly border-t border-glass-border bg-black/95 pb-[env(safe-area-inset-bottom)] text-xs lg:hidden">
            {NAV_LINKS.filter(({ id }) => ["home", "projects", "experience", "contact"].includes(id)).map(({ id, name }) => (
                <a key={id} href={`#${id}`} className="px-2 py-4" aria-current={activeSection === id ? "location" : undefined}>{name}</a>
            ))}
        </nav>
        <motion.nav
            aria-label="Primary"
            variants={{
                visible: { x: 0, opacity: 1 },
                hidden: { x: 100, opacity: 0 },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="pointer-events-none hidden lg:block fixed right-4 top-1/2 z-50 -translate-y-1/2 md:right-6"
        >
            <motion.div
                onMouseMove={(e) => mouseY.set(e.clientY)}
                onMouseLeave={() => mouseY.set(Infinity)}
                className="pointer-events-auto relative flex flex-col items-center gap-2 overflow-hidden rounded-2xl border border-glass-border bg-black/30 px-3 py-4 shadow-2xl backdrop-blur-[16px]"
            >
                {/* Scroll progress — thin light running down the rail's left edge */}
                <motion.div
                    aria-hidden="true"
                    style={{ scaleY: progressScale }}
                    className="absolute left-0 top-0 h-full w-[2px] origin-top bg-gradient-to-b from-accent to-accent-indigo"
                />

                {/* Command menu trigger */}
                <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                    aria-label="Open Command Menu (Cmd+K)"
                    className="text-accent-bright transition-colors hover:text-ink focus:outline-none"
                >
                    <DockItem mouseY={mouseY} name="Command Menu (Cmd+K)">
                        <Command className="h-5 w-5" />
                    </DockItem>
                </button>

                <div className="my-1 h-px w-8 bg-glass-border" />

                {NAV_LINKS.map((link) => (
                    <Link
                        key={link.id}
                        href={`#${link.id}`}
                        aria-label={`Go to ${link.name}`}
                        aria-current={activeSection === link.id ? "location" : undefined}
                        onClick={(e) => {
                            e.preventDefault();
                            document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`transition-colors ${activeSection === link.id ? "text-ink" : "text-ink-mute hover:text-ink"}`}
                    >
                        <DockItem mouseY={mouseY} name={link.name} active={activeSection === link.id}>
                            <link.icon className="h-5 w-5" />
                        </DockItem>
                    </Link>
                ))}

                <div className="my-1 h-px w-8 bg-glass-border" />

                {socialLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={link.name}
                        className="text-ink-mute transition-colors hover:text-ink"
                    >
                        <DockItem mouseY={mouseY} name={link.name}>
                            <link.icon className="h-5 w-5" />
                        </DockItem>
                    </Link>
                ))}
            </motion.div>
        </motion.nav>
        </>
    );
}
