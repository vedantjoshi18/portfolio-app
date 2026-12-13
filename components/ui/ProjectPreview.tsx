"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/data";

function DispatchDemo() {
    const [available, setAvailable] = useState(false);
    return (
        <div className="rounded-xl border border-glass-border bg-black/30 p-4 text-sm">
            <h4 className="font-semibold">Try the dispatch simulation</h4>
            <p className="my-2 text-ink-dim">Fictional data. This simplified example selects the closest site with a free bed.</p>
            <button type="button" aria-pressed={available} onClick={() => setAvailable(!available)}
                className="my-2 rounded-lg border border-accent/50 px-4 py-3 text-accent-bright">
                {available ? "Mark North as full" : "Free a bed at North"}
            </button>
            <div aria-live="polite">
                <p className="mt-3">North · 4 km · {available ? "1 bed" : "Full"}</p>
                <p>South · 7 km · 2 beds</p>
                <p className="mt-3 font-mono text-accent-bright">Selected site → {available ? "North" : "South"}</p>
            </div>
        </div>
    );
}

export default function ProjectPreview({ project }: { project: Project }) {
    const [index, setIndex] = useState(0);
    if (!project.image) return null;

    const images = [
        { src: project.image, label: project.id === "eventhub" ? "Campus event directory" : "Overview" },
        ...(project.screenshots ?? []),
    ];
    const current = images[index] ?? images[0];
    const isDispatch = project.id === "ergrid";
    const caption = project.title + " · " + current.label;
    const move = (step: number) => setIndex(i => (i + step + images.length) % images.length);

    return (
        <div className="space-y-5">
            <figure aria-label={project.title + " screenshots"} className="space-y-3">
                {images.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                        {images.map(({ src, label }, i) => (
                            <button key={src} type="button" aria-pressed={i === index}
                                onClick={() => setIndex(i)}
                                className="rounded-lg border border-glass-border px-3 py-2.5 text-sm text-ink-dim hover:text-ink aria-pressed:border-accent/60 aria-pressed:bg-accent/10 aria-pressed:text-accent-bright">
                                {label}
                            </button>
                        ))}
                    </div>
                )}
                <a href={current.src} target="_blank" rel="noopener noreferrer" className="block"
                    aria-label={"View " + caption + " full size in a new tab"}>
                    <Image key={current.src} src={current.src} width={1440} height={960}
                        sizes="(max-width: 900px) 100vw, 850px" alt={caption}
                        className="w-full rounded-xl border border-glass-border" />
                </a>
                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm text-ink-dim">
                    <span aria-live="polite" aria-atomic="true">
                        {images.length > 1 && (index + 1) + " / " + images.length + " · "}{current.label}
                    </span>
                    <a href={current.src} target="_blank" rel="noopener noreferrer" className="text-accent-bright">View full size ↗</a>
                    {images.length > 1 && (
                        <div className="flex gap-2">
                            <button type="button" aria-label="Previous screenshot" onClick={() => move(-1)}
                                className="size-11 rounded-full border border-glass-border text-xl hover:bg-white/10">←</button>
                            <button type="button" aria-label="Next screenshot" onClick={() => move(1)}
                                className="size-11 rounded-full border border-glass-border text-xl hover:bg-white/10">→</button>
                        </div>
                    )}
                </figcaption>
                {isDispatch && <p className="text-xs text-ink-mute">Dashboard previews from ERGrid’s interactive product tour.</p>}
                {project.id === "sentinelai" && <p className="text-xs text-ink-mute">Guest session with demo data.</p>}
            </figure>
            {isDispatch && <DispatchDemo />}
        </div>
    );
}
