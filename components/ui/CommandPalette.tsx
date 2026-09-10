"use client";

import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Compass,
    FileText,
    Mail,
    Phone,
    Github,
    Linkedin,
    Check,
    CornerDownLeft,
    Layers,
    Shield,
    Activity,
    Code2,
    Wrench,
    Radio,
    Terminal,
    type LucideIcon,
} from "lucide-react";
import { profile, projects } from "@/lib/data";

interface CommandItem {
    id: string;
    category: "Projects" | "Navigation" | "Actions";
    title: string;
    subtitle?: string;
    keywords?: string[];
    icon: LucideIcon;
    badge?: string;
    action: () => void;
}

export default function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const showToast = useCallback((msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 2400);
    }, []);

    const scrollToSection = useCallback((sectionId: string) => {
        setIsOpen(false);
        setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
        }, 150);
    }, []);

    const copyToClipboard = useCallback((text: string, label: string) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text);
            showToast(`${label} copied to clipboard`);
        }
    }, [showToast]);

    // Build the master command list
    const items: CommandItem[] = useMemo(() => {
        const projectItems: CommandItem[] = projects.map((p) => {
            let IconComp = Layers;
            if (p.id === "sentinelai") IconComp = Shield;
            else if (p.id === "ergrid") IconComp = Activity;
            else if (p.id === "proposition-calculator") IconComp = Code2;
            else if (p.id === "prosthetic-arm") IconComp = Wrench;
            else if (p.id === "smart-shelter") IconComp = Radio;

            return {
                id: `project-${p.id}`,
                category: "Projects",
                title: `${p.index} · ${p.title}`,
                subtitle: p.tagline || p.summary,
                keywords: [p.title, p.category, ...p.stack, ...(p.tags || [])],
                icon: IconComp,
                badge: p.flagship ? "Flagship" : p.category.split("·")[0].trim(),
                action: () => scrollToSection("projects"),
            };
        });

        const navItems: CommandItem[] = [
            {
                id: "nav-home",
                category: "Navigation",
                title: "Home",
                subtitle: "Top of portfolio & telemetry headline",
                keywords: ["hero", "landing", "start"],
                icon: Compass,
                action: () => scrollToSection("home"),
            },
            {
                id: "nav-about",
                category: "Navigation",
                title: "About",
                subtitle: "Background, story & engineering philosophy",
                keywords: ["bio", "story", "education", "whoami"],
                icon: Terminal,
                action: () => scrollToSection("about"),
            },
            {
                id: "nav-projects",
                category: "Navigation",
                title: "Selected Work",
                subtitle: "Flagship systems & engineering builds",
                keywords: ["projects", "case study", "ergrid", "sentinelai", "portfolio"],
                icon: Layers,
                action: () => scrollToSection("projects"),
            },
            {
                id: "nav-skills",
                category: "Navigation",
                title: "Skills & Ecosystem",
                subtitle: "Languages, frameworks, databases & systems matrix",
                keywords: ["tech", "languages", "tools", "proficiency", "stack"],
                icon: Code2,
                action: () => scrollToSection("skills"),
            },
            {
                id: "nav-experience",
                category: "Navigation",
                title: "Experience & Leadership",
                subtitle: "Internships, IEEE Execom & campus initiatives",
                keywords: ["jobs", "internship", "nevark", "ieee", "roles"],
                icon: FileText,
                action: () => scrollToSection("experience"),
            },
            {
                id: "nav-achievements",
                category: "Navigation",
                title: "Achievements",
                subtitle: "Technical, leadership and community recognition",
                keywords: ["awards", "honors", "certificates"],
                icon: Compass,
                action: () => scrollToSection("achievements"),
            },
            {
                id: "nav-contact",
                category: "Navigation",
                title: "Contact",
                subtitle: "Email, phone and direct channels",
                keywords: ["message", "reach out", "hire", "email", "phone"],
                icon: Mail,
                action: () => scrollToSection("contact"),
            },
        ];

        const actionItems: CommandItem[] = [
            {
                id: "action-copy-email",
                category: "Actions",
                title: "Copy Email Address",
                subtitle: profile.email,
                keywords: ["email", "copy", "contact", "gmail", "address"],
                icon: Mail,
                badge: "Copy",
                action: () => copyToClipboard(profile.email, "Email address"),
            },
            {
                id: "action-view-resume",
                category: "Actions",
                title: "View Official Resume",
                subtitle: "Open PDF in new tab",
                keywords: ["cv", "resume", "pdf", "download", "documents"],
                icon: FileText,
                badge: "PDF",
                action: () => {
                    setIsOpen(false);
                    window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
                },
            },
            {
                id: "action-github",
                category: "Actions",
                title: "GitHub Profile",
                subtitle: profile.social.github,
                keywords: ["git", "github", "source", "code", "repositories"],
                icon: Github,
                badge: "External",
                action: () => {
                    setIsOpen(false);
                    window.open(profile.social.github, "_blank", "noopener,noreferrer");
                },
            },
            {
                id: "action-linkedin",
                category: "Actions",
                title: "LinkedIn Profile",
                subtitle: profile.social.linkedin,
                keywords: ["linkedin", "network", "connect", "profile"],
                icon: Linkedin,
                badge: "External",
                action: () => {
                    setIsOpen(false);
                    window.open(profile.social.linkedin, "_blank", "noopener,noreferrer");
                },
            },
            {
                id: "action-call",
                category: "Actions",
                title: "Call / Phone",
                subtitle: profile.phone,
                keywords: ["phone", "call", "mobile", "tel"],
                icon: Phone,
                badge: "Tel",
                action: () => {
                    setIsOpen(false);
                    window.location.href = `tel:${profile.phone.replace(/\s/g, "")}`;
                },
            },
        ];

        return [...actionItems, ...projectItems, ...navItems];
    }, [copyToClipboard, scrollToSection]);

    // Filter items based on query
    const filteredItems = useMemo(() => {
        if (!query.trim()) return items;
        const q = query.toLowerCase().trim();
        return items.filter((item) => {
            if (item.title.toLowerCase().includes(q)) return true;
            if (item.subtitle && item.subtitle.toLowerCase().includes(q)) return true;
            if (item.category.toLowerCase().includes(q)) return true;
            if (item.keywords && item.keywords.some((k) => k.toLowerCase().includes(q))) return true;
            return false;
        });
    }, [items, query]);

    // Keep selectedIndex in bounds
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    // Group filtered items by category
    const groupedItems = useMemo(() => {
        const groups: { [key: string]: CommandItem[] } = {};
        filteredItems.forEach((item) => {
            if (!groups[item.category]) groups[item.category] = [];
            groups[item.category].push(item);
        });
        return groups;
    }, [filteredItems]);

    // Flat list of filtered items for keyboard navigation index matching
    const flatFiltered = useMemo(() => {
        return Object.values(groupedItems).flat();
    }, [groupedItems]);

    // Keyboard navigation listener (global shortcuts)
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Open on Cmd+K, Ctrl+K, or Slash (when not in an input)
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
                return;
            }

            if (e.key === "/" && !isOpen) {
                const target = e.target as HTMLElement;
                const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
                if (!isInput) {
                    e.preventDefault();
                    setIsOpen(true);
                    return;
                }
            }

            if (!isOpen) return;

            if (e.key === "Escape") {
                e.preventDefault();
                setIsOpen(false);
                return;
            }

            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % (flatFiltered.length || 1));
                return;
            }

            if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + flatFiltered.length) % (flatFiltered.length || 1));
                return;
            }

            if (e.key === "Enter") {
                e.preventDefault();
                const selected = flatFiltered[selectedIndex];
                if (selected) {
                    selected.action();
                }
            }
        };

        const handleCustomOpen = () => {
            setIsOpen(true);
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("open-command-palette", handleCustomOpen);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("open-command-palette", handleCustomOpen);
        };
    }, [isOpen, flatFiltered, selectedIndex]);

    // Focus input on open
    useEffect(() => {
        if (isOpen) {
            setQuery("");
            setSelectedIndex(0);
            setTimeout(() => inputRef.current?.focus(), 50);
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    // Scroll active item into view
    useEffect(() => {
        if (!listRef.current) return;
        const activeElement = listRef.current.querySelector("[data-active='true']");
        if (activeElement) {
            activeElement.scrollIntoView({ block: "nearest" });
        }
    }, [selectedIndex]);

    let currentIndexCounter = 0;

    return (
        <>
            {/* Toast Notification (No emojis, technical styling) */}
            <AnimatePresence>
                {toastMessage && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -16, scale: 0.96 }}
                        transition={{ duration: 0.22 }}
                        className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-glass-border bg-[#07070f]/95 shadow-2xl backdrop-blur-md"
                    >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/20 text-accent-bright">
                            <Check size={12} strokeWidth={2.5} />
                        </span>
                        <span className="font-mono text-xs text-ink">{toastMessage}</span>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Modal Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 z-[100] flex items-start justify-center p-4 pt-[12vh] md:pt-[15vh] bg-black/75 backdrop-blur-md"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.96, y: -10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: -10 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-glass-border bg-[#07070f] shadow-2xl shadow-black/80"
                        >
                            {/* Search Header */}
                            <div className="relative flex items-center border-b border-glass-border px-4 py-3.5">
                                <Search className="h-4 w-4 text-accent shrink-0 mr-3" />
                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(e) => setQuery(e.target.value)}
                                    placeholder="Search commands, projects, links..."
                                    className="w-full bg-transparent text-sm text-ink placeholder:text-ink-mute focus:outline-none"
                                />
                                <div className="flex items-center gap-1.5 shrink-0 ml-2">
                                    <kbd className="rounded border border-glass-border bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-ink-mute">
                                        ESC
                                    </kbd>
                                </div>
                            </div>

                            {/* Command Results List */}
                            <div
                                ref={listRef}
                                className="max-h-[360px] overflow-y-auto p-2 scrollbar-hide"
                            >
                                {flatFiltered.length === 0 ? (
                                    <div className="py-10 text-center text-xs text-ink-mute font-mono">
                                        No matching commands or projects found for &quot;{query}&quot;
                                    </div>
                                ) : (
                                    Object.entries(groupedItems).map(([category, catItems]) => (
                                        <div key={category} className="mb-2 last:mb-0">
                                            <div className="px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-mute font-semibold">
                                                {category}
                                            </div>
                                            <div className="space-y-0.5">
                                                {catItems.map((item) => {
                                                    const itemIndex = currentIndexCounter++;
                                                    const isSelected = itemIndex === selectedIndex;
                                                    const Icon = item.icon;

                                                    return (
                                                        <div
                                                            key={item.id}
                                                            data-active={isSelected}
                                                            onClick={() => item.action()}
                                                            onMouseEnter={() => setSelectedIndex(itemIndex)}
                                                            className={`group flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors cursor-pointer ${
                                                                isSelected
                                                                    ? "bg-accent/15 border border-accent/40 text-ink"
                                                                    : "border border-transparent text-ink-dim hover:bg-white/5 hover:text-ink"
                                                            }`}
                                                        >
                                                            <div className="flex items-center gap-3 min-w-0 pr-2">
                                                                <div
                                                                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                                                                        isSelected
                                                                            ? "border-accent/50 bg-accent/20 text-accent-bright"
                                                                            : "border-glass-border bg-white/5 text-ink-mute group-hover:text-ink"
                                                                    }`}
                                                                >
                                                                    <Icon size={14} />
                                                                </div>
                                                                <div className="min-w-0">
                                                                    <div className="font-medium text-xs text-ink truncate">
                                                                        {item.title}
                                                                    </div>
                                                                    {item.subtitle && (
                                                                        <div className="text-[11px] text-ink-mute truncate">
                                                                            {item.subtitle}
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="flex items-center gap-2 shrink-0">
                                                                {item.badge && (
                                                                    <span className="rounded border border-glass-border bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-ink-mute">
                                                                        {item.badge}
                                                                    </span>
                                                                )}
                                                                {isSelected && (
                                                                    <CornerDownLeft
                                                                        size={12}
                                                                        className="text-accent-bright"
                                                                    />
                                                                )}
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Footer Status Bar */}
                            <div className="flex items-center justify-between border-t border-glass-border px-4 py-2 bg-white/[0.02]">
                                <div className="flex items-center gap-3 font-mono text-[10px] text-ink-mute">
                                    <span className="flex items-center gap-1">
                                        <kbd className="rounded border border-glass-border bg-white/5 px-1 py-0.5">↑↓</kbd>
                                        navigate
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <kbd className="rounded border border-glass-border bg-white/5 px-1 py-0.5">↵</kbd>
                                        select
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <kbd className="rounded border border-glass-border bg-white/5 px-1 py-0.5">esc</kbd>
                                        close
                                    </span>
                                </div>
                                <div className="font-mono text-[10px] text-accent-bright/70">
                                    Quick Search
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
