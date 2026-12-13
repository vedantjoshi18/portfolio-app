"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, BookMarked, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";
import { cardIn, revealStagger, viewportOnce } from "@/lib/motion";

interface Repo {
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    pushed_at: string;
    fork: boolean;
}

interface GitHubData {
    repoCount: number;
    followers: number;
    totalStars: number;
    languages: { name: string; share: number }[];
    recentRepos: Repo[];
    live: boolean;
}

const LANGUAGE_HUES: Record<string, string> = {
    TypeScript: "#7db1ff",
    JavaScript: "#ffd48a",
    Python: "#5eead4",
    "C++": "#f0a6ff",
    C: "#8b8df9",
    Java: "#ff9e9e",
    HTML: "#ffb27d",
    CSS: "#9ecbff",
};

/** Shown if the unauthenticated API is rate-limited or offline. */
const FALLBACK: GitHubData = {
    repoCount: 10,
    followers: 5,
    totalStars: 6,
    languages: [
        { name: "TypeScript", share: 40 },
        { name: "JavaScript", share: 25 },
        { name: "Python", share: 20 },
        { name: "C++", share: 15 },
    ],
    recentRepos: [],
    live: false,
};

function useGitHub(user: string): GitHubData | null {
    const [data, setData] = useState<GitHubData | null>(null);

    useEffect(() => {
        let cancelled = false;

        (async () => {
            try {
                const [userRes, reposRes] = await Promise.all([
                    fetch(`https://api.github.com/users/${user}`),
                    fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=100`),
                ]);
                if (!userRes.ok || !reposRes.ok) throw new Error("rate limited");

                const userData = await userRes.json();
                const repos: Repo[] = await reposRes.json();
                const own = repos.filter((r) => !r.fork);

                const langCounts = new Map<string, number>();
                for (const repo of own) {
                    if (repo.language) {
                        langCounts.set(repo.language, (langCounts.get(repo.language) ?? 0) + 1);
                    }
                }
                const totalLang = [...langCounts.values()].reduce((a, b) => a + b, 0) || 1;
                const languages = [...langCounts.entries()]
                    .map(([name, count]) => ({ name, share: Math.round((count / totalLang) * 100) }))
                    .sort((a, b) => b.share - a.share)
                    .slice(0, 5);

                if (!cancelled) {
                    setData({
                        repoCount: userData.public_repos ?? own.length,
                        followers: userData.followers ?? 0,
                        totalStars: own.reduce((sum, r) => sum + r.stargazers_count, 0),
                        languages,
                        recentRepos: own.slice(0, 4),
                        live: true,
                    });
                }
            } catch {
                if (!cancelled) setData(FALLBACK);
            }
        })();

        return () => {
            cancelled = true;
        };
    }, [user]);

    return data;
}

function StatTile({ value, label }: { value: string | number; label: string }) {
    return (
        <div className="glass rounded-2xl p-6">
            <p className="display text-4xl text-ink">{value}</p>
            <p className="mt-1.5 text-sm text-ink-mute">{label}</p>
        </div>
    );
}

export default function OpenSource() {
    const data = useGitHub(profile.social.githubUser);
    const languages = useMemo(() => data?.languages ?? [], [data]);

    return (
        <section id="opensource" className="mx-auto max-w-6xl px-6 py-16 md:py-32 md:px-10">
            <SectionHeading
                index="06"
                id="opensource"
                title="Open source, live."
                lede="Pulled straight from the GitHub API — what I'm actually pushing, not what a static page claims."
            />

            <motion.div
                variants={revealStagger(0.08)}
                initial="hidden"
                whileInView="show"
                viewport={viewportOnce}
            >
                {/* Stat row */}
                <motion.div variants={cardIn} className="mb-4 grid grid-cols-2 gap-4 md:grid-cols-4">
                    <StatTile value={data ? data.repoCount : "…"} label="Public repositories" />
                    <StatTile value={data ? data.totalStars : "…"} label="Stars earned" />
                    <StatTile value={data ? data.followers : "…"} label="Followers" />
                    <a
                        href={profile.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass glass-hover group flex flex-col justify-between rounded-2xl p-6"
                    >
                        <Github className="h-6 w-6 text-ink-dim transition-colors group-hover:text-ink" />
                        <p className="flex items-center gap-1 text-sm text-ink-dim transition-colors group-hover:text-accent-bright">
                            @{profile.social.githubUser}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </p>
                    </a>
                </motion.div>

                {/* Language distribution */}
                <motion.div variants={cardIn} className="glass mb-4 rounded-2xl p-7">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-ink-mute">
                            Language distribution
                        </h3>
                        <span
                            className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider ${
                                data?.live ? "text-terminal-green" : "text-ink-mute"
                            }`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${data?.live ? "bg-terminal-green animate-pulse-dot" : "bg-ink-mute"}`}
                            />
                            {data ? (data.live ? "live" : "cached") : "loading"}
                        </span>
                    </div>
                    <div className="mb-4 flex h-2.5 w-full overflow-hidden rounded-full bg-white/5">
                        {languages.map((lang) => (
                            <motion.div
                                key={lang.name}
                                initial={{ width: 0 }}
                                whileInView={{ width: `${lang.share}%` }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                style={{ backgroundColor: LANGUAGE_HUES[lang.name] ?? "#6b7385" }}
                            />
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2">
                        {languages.map((lang) => (
                            <span key={lang.name} className="flex items-center gap-2 font-mono text-xs text-ink-dim">
                                <span
                                    className="h-2 w-2 rounded-full"
                                    style={{ backgroundColor: LANGUAGE_HUES[lang.name] ?? "#6b7385" }}
                                />
                                {lang.name} <span className="text-ink-mute">{lang.share}%</span>
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Recent repos */}
                {data && data.recentRepos.length > 0 && (
                    <motion.div variants={cardIn} className="grid gap-4 md:grid-cols-2">
                        {data.recentRepos.map((repo) => (
                            <a
                                key={repo.name}
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass glass-hover group rounded-2xl p-6"
                            >
                                <div className="mb-3 flex items-center justify-between">
                                    <span className="flex items-center gap-2 font-mono text-sm text-ink transition-colors group-hover:text-accent-bright">
                                        <BookMarked className="h-4 w-4 text-ink-mute" />
                                        {repo.name}
                                    </span>
                                    <div className="flex items-center gap-3 font-mono text-xs text-ink-mute">
                                        <span className="flex items-center gap-1">
                                            <Star className="h-3 w-3" /> {repo.stargazers_count}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <GitFork className="h-3 w-3" /> {repo.forks_count}
                                        </span>
                                    </div>
                                </div>
                                <p className="mb-3 line-clamp-2 text-sm text-ink-mute">
                                    {repo.description ?? "No description yet."}
                                </p>
                                <div className="flex items-center justify-between font-mono text-[11px] text-ink-mute">
                                    {repo.language && (
                                        <span className="flex items-center gap-1.5">
                                            <span
                                                className="h-1.5 w-1.5 rounded-full"
                                                style={{ backgroundColor: LANGUAGE_HUES[repo.language] ?? "#6b7385" }}
                                            />
                                            {repo.language}
                                        </span>
                                    )}
                                    <span>
                                        updated {new Date(repo.pushed_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </motion.div>
                )}
            </motion.div>
        </section>
    );
}
