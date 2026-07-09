"use client";

import { motion } from "framer-motion";
import { reveal, revealStagger, viewportOnce } from "@/lib/motion";

interface SectionHeadingProps {
    index: string; // "01"
    id: string; // "about" — rendered as the telemetry path
    title: string;
    lede?: string;
    align?: "left" | "center";
}

/**
 * The signature structural device: every section opens with a mono
 * telemetry eyebrow `[ 01 · ~/about ]` and an editorial display title.
 */
export default function SectionHeading({ index, id, title, lede, align = "left" }: SectionHeadingProps) {
    const alignCls = align === "center" ? "text-center items-center" : "text-left items-start";

    return (
        <motion.div
            variants={revealStagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className={`mb-14 flex flex-col ${alignCls}`}
        >
            <motion.p variants={reveal} className="eyebrow mb-4">
                [ {index} · ~/{id} ]
            </motion.p>
            <motion.h2 variants={reveal} className="display display-section text-ink">
                {title}
            </motion.h2>
            {lede && (
                <motion.p
                    variants={reveal}
                    className={`mt-5 max-w-2xl text-lg leading-relaxed text-ink-dim ${align === "center" ? "mx-auto" : ""}`}
                >
                    {lede}
                </motion.p>
            )}
        </motion.div>
    );
}
