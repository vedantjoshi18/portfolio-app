"use client";

import { ArrowUp } from "lucide-react";
import { profile, sections } from "@/lib/data";

export default function Footer() {
    return (
        <footer className="border-t border-glass-border px-6 pb-12 pt-16 md:px-10">
            <div className="mx-auto max-w-6xl">
                <div className="mb-12 flex flex-col justify-between gap-10 md:flex-row">
                    <div>
                        <p className="display mb-3 text-2xl text-ink">{profile.name}</p>
                        <p className="mb-4 max-w-xs text-sm leading-relaxed text-ink-mute">
                            {profile.tagline}
                        </p>
                        <p className="flex items-center gap-2 font-mono text-xs text-ink-mute">
                            <span className="h-1.5 w-1.5 rounded-full bg-terminal-green animate-pulse-dot" />
                            SYSTEM_STATUS: <span className="text-terminal-green">OPERATIONAL</span>
                        </p>
                    </div>

                    <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-2">
                        {sections.map((section) => (
                            <a
                                key={section.id}
                                href={`#${section.id}`}
                                className="font-mono text-xs text-ink-mute transition-colors hover:text-accent-bright"
                            >
                                ~/{section.id}
                            </a>
                        ))}
                    </nav>

                    <div className="flex flex-col gap-2">
                        <a href={`mailto:${profile.email}`} className="text-sm text-ink-dim transition-colors hover:text-ink">
                            {profile.email}
                        </a>
                        <a href={profile.social.github} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-mute transition-colors hover:text-ink">
                            GitHub ↗
                        </a>
                        <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-mute transition-colors hover:text-ink">
                            LinkedIn ↗
                        </a>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-glass-border pt-6">
                    <p className="font-mono text-xs text-ink-mute">
                        © {new Date().getFullYear()} {profile.name} · Next.js · Three.js · shipped with intent
                    </p>
                    <button
                        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                        aria-label="Back to top"
                        className="glass glass-hover flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-ink-dim"
                    >
                        <ArrowUp className="h-3.5 w-3.5" /> top
                    </button>
                </div>
            </div>
        </footer>
    );
}
