"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Copy, Check, ArrowUpRight, FileText } from "lucide-react";
import TerminalWindow from "../ui/TerminalWindow";
import SectionHeading from "../ui/SectionHeading";
import { profile, contactChannels } from "@/lib/data";
import { cardIn, revealStagger, viewportOnce } from "@/lib/motion";

type HistoryEntry = { type: "input" | "response"; text: string };

/* ---------------- command registry ---------------- */

const COMMANDS: Record<string, { hint: string; run: () => string }> = {
    help: {
        hint: "list every command",
        run: () =>
            "available: about · email · phone · github · linkedin · resume · status · stack · copy <email|phone|github|linkedin> · clear",
    },
    about: {
        hint: "one-line intro",
        run: () => `${profile.name} — ${profile.role}. ${profile.education.institution}.`,
    },
    email: { hint: "show email", run: () => `${profile.email} — type 'copy email' to copy.` },
    phone: { hint: "show phone", run: () => `${profile.phone} — type 'copy phone' to copy.` },
    github: { hint: "show GitHub", run: () => `${profile.social.github} — type 'copy github' to copy.` },
    linkedin: {
        hint: "show LinkedIn",
        run: () => `${profile.social.linkedin} — type 'copy linkedin' to copy.`,
    },
    resume: {
        hint: "download resume",
        run: () => {
            window.open(profile.resumeUrl, "_blank");
            return "opening resume.pdf …";
        },
    },
    status: {
        hint: "availability",
        run: () => `● ${profile.availability.status} — response time: usually within a day.`,
    },
    stack: {
        hint: "current stack",
        run: () => "TypeScript · Next.js · Python · MongoDB · Three.js · and whatever the problem needs.",
    },
    whoami: { hint: "who are you?", run: () => "guest — but hopefully not for long." },
};

const COPY_TARGETS: Record<string, string> = {
    email: profile.email,
    phone: profile.phone,
    github: profile.social.github,
    linkedin: profile.social.linkedin,
};

function runCommand(raw: string): string | "CLEAR" {
    const cmd = raw.trim().toLowerCase();
    if (cmd === "clear") return "CLEAR";

    if (cmd.startsWith("copy ")) {
        const target = cmd.slice(5).trim();
        const value = COPY_TARGETS[target];
        if (value) {
            navigator.clipboard.writeText(value);
            return `${target} copied to clipboard ✓`;
        }
        return `nothing to copy for '${target}' — try copy email | phone | github | linkedin`;
    }

    if (cmd in COMMANDS) return COMMANDS[cmd].run();
    if (/^(hi|hello|hey)\b/.test(cmd)) return "hey! type 'help' to see what I can do.";
    if (/hire|work|intern/.test(cmd)) return `let's talk — ${profile.email} or type 'linkedin'.`;
    return `command not found: ${cmd} — type 'help'.`;
}

/** First registered command starting with the current input (for ghost hint). */
function suggestionFor(input: string): string | null {
    const cmd = input.trim().toLowerCase();
    if (!cmd) return null;
    const match = Object.keys(COMMANDS).find((c) => c.startsWith(cmd) && c !== cmd);
    return match ?? null;
}

/* ---------------- channel card ---------------- */

function ChannelCard({ channel }: { channel: (typeof contactChannels)[number] }) {
    const [copied, setCopied] = useState(false);

    const copy = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        navigator.clipboard.writeText(channel.value);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
    };

    return (
        <a
            href={channel.href}
            target={channel.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="glass glass-hover group flex items-center justify-between rounded-2xl p-5"
        >
            <div className="min-w-0">
                <p className="mb-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-mute">
                    {channel.label}
                </p>
                <p className="truncate text-sm text-ink-dim transition-colors group-hover:text-ink">
                    {channel.value}
                </p>
            </div>
            <div className="flex shrink-0 items-center gap-1.5 pl-3">
                <button
                    onClick={copy}
                    aria-label={`Copy ${channel.label}`}
                    className="rounded-lg border border-glass-border p-2 text-ink-mute transition-colors hover:bg-white/10 hover:text-ink"
                >
                    {copied ? <Check className="h-3.5 w-3.5 text-terminal-green" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <ArrowUpRight className="h-4 w-4 text-ink-mute transition-all group-hover:translate-x-0.5 group-hover:text-accent-bright" />
            </div>
        </a>
    );
}

/* ---------------- section ---------------- */

const QUICK_ACTIONS = ["help", "status", "email", "resume"] as const;

export default function Contact() {
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<HistoryEntry[]>([]);
    const [commandLog, setCommandLog] = useState<string[]>([]);
    const [logIndex, setLogIndex] = useState(-1);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
    }, [history]);

    const execute = useCallback((raw: string) => {
        if (!raw.trim()) return;
        const result = runCommand(raw);
        if (result === "CLEAR") {
            setHistory([]);
        } else {
            setHistory((prev) => [
                ...prev,
                { type: "input", text: raw },
                { type: "response", text: result },
            ]);
        }
        setCommandLog((prev) => [...prev, raw]);
        setLogIndex(-1);
        setInput("");
    }, []);

    const suggestion = suggestionFor(input);

    const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Tab" && suggestion) {
            e.preventDefault();
            setInput(suggestion);
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            const next = logIndex < 0 ? commandLog.length - 1 : Math.max(logIndex - 1, 0);
            if (commandLog[next]) {
                setInput(commandLog[next]);
                setLogIndex(next);
            }
        } else if (e.key === "ArrowDown") {
            e.preventDefault();
            if (logIndex >= 0 && logIndex < commandLog.length - 1) {
                setInput(commandLog[logIndex + 1]);
                setLogIndex(logIndex + 1);
            } else {
                setInput("");
                setLogIndex(-1);
            }
        }
    };

    return (
        <section id="contact" className="mx-auto max-w-6xl px-6 py-16 md:py-32 md:px-10">
            <SectionHeading
                index="07"
                id="contact"
                title="Let's build something."
                lede="In a hurry? Everything a recruiter needs is on the left. Curious? The terminal on the right knows more."
            />

            <motion.div
                variants={revealStagger(0.1)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
                className="grid gap-6 lg:grid-cols-[minmax(300px,2fr)_3fr]"
            >
                {/* Frictionless channel panel */}
                <motion.div variants={cardIn} className="flex flex-col gap-3">
                    <div className="glass mb-1 flex items-center gap-3 rounded-2xl p-5">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="h-2.5 w-2.5 rounded-full bg-terminal-green animate-pulse-dot" />
                        </span>
                        <div>
                            <p className="text-sm font-medium text-ink">{profile.availability.status}</p>
                            <p className="font-mono text-xs text-ink-mute">{profile.location} · replies within a day</p>
                        </div>
                    </div>

                    {contactChannels.map((channel) => (
                        <ChannelCard key={channel.id} channel={channel} />
                    ))}

                    <a
                        href={profile.resumeUrl}
                        download
                        className="group mt-1 flex items-center justify-center gap-2 rounded-2xl bg-ink px-6 py-4 font-medium text-black transition-transform hover:scale-[1.02]"
                    >
                        <FileText className="h-4 w-4" />
                        Download resume
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                </motion.div>

                {/* Interactive terminal */}
                <motion.div variants={cardIn}>
                    <TerminalWindow title={`vedant@portfolio:~/contact`} className="h-full">
                        <div
                            ref={scrollRef}
                            onClick={() => inputRef.current?.focus()}
                            className="flex h-[420px] flex-col overflow-y-auto p-1 text-sm scrollbar-hide md:text-base"
                            data-lenis-prevent
                        >
                            <p className="mb-4 text-terminal-green/80">
                                interactive shell — type &apos;help&apos;, hit Tab to autocomplete, ↑ for history.
                            </p>

                            <div className="space-y-3">
                                {history.map((item, i) =>
                                    item.type === "input" ? (
                                        <div key={i} className="flex gap-2 text-ink">
                                            <span className="text-terminal-green">➜</span>
                                            <span className="text-accent-bright">~/guest</span>
                                            <span>{item.text}</span>
                                        </div>
                                    ) : (
                                        <div key={i} className="flex gap-2 pl-1 text-ink-dim">
                                            <span className="text-accent-indigo">◈</span>
                                            <p className="break-words">{item.text}</p>
                                        </div>
                                    ),
                                )}
                            </div>

                            {/* Prompt */}
                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    execute(input);
                                }}
                                className="mt-3 flex items-center gap-2"
                            >
                                <span className="text-terminal-green">➜</span>
                                <span className="text-accent-bright">~/guest</span>
                                <div className="relative flex-1">
                                    {/* Ghost autocomplete hint */}
                                    {suggestion && (
                                        <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-ink-faint">
                                            {suggestion}
                                        </span>
                                    )}
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        onKeyDown={onKeyDown}
                                        aria-label="Terminal command input"
                                        autoComplete="off"
                                        spellCheck={false}
                                        className="relative w-full border-none bg-transparent text-ink caret-accent-bright outline-none"
                                    />
                                </div>
                            </form>

                            {/* Quick actions */}
                            <div className="mt-auto flex flex-wrap gap-2 pt-6">
                                {QUICK_ACTIONS.map((action) => (
                                    <button
                                        key={action}
                                        type="button"
                                        onClick={() => execute(action)}
                                        className="rounded-full border border-glass-border px-3 py-1 font-mono text-xs text-ink-mute transition-colors hover:border-accent/40 hover:text-accent-bright"
                                    >
                                        $ {action}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </TerminalWindow>
                </motion.div>
            </motion.div>
        </section>
    );
}
