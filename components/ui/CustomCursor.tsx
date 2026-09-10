"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useLenis } from "lenis/react";
import { useFinePointer } from "@/lib/hooks";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, [role='button'], .interactive";

// Circle geometry: 32x32 container, radius 15.25 with 1.5px stroke = flush with 16px outer edge
const RADIUS = 15.25;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~95.818px

/**
 * Custom cursor — rendered only on devices with a fine pointer.
 * Enhanced with Approach 2: Flush Perimeter scroll progress ring (0px gap, direct DOM mutation).
 */
export default function CustomCursor() {
    const enabled = useFinePointer();
    const [isHovered, setIsHovered] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const progressCircleRef = useRef<SVGCircleElement>(null);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Direct DOM progress update — 0 React re-renders, 0 lag
    const applyProgress = (p: number) => {
        if (!progressCircleRef.current) return;
        const clamped = Math.min(Math.max(p, 0), 1);
        const offset = CIRCUMFERENCE * (1 - clamped);
        progressCircleRef.current.style.strokeDashoffset = `${offset}`;
        progressCircleRef.current.style.opacity = clamped <= 0.002 ? "0" : "1";
    };

    // Lenis smooth scroll ticker (runs every animation frame)
    useLenis(({ progress }) => {
        applyProgress(progress);
    });

    // Track mouse position and hover state
    useEffect(() => {
        if (!enabled) return;

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX - 16);
            cursorY.set(e.clientY - 16);
        };
        const onOver = (e: MouseEvent) => {
            if ((e.target as Element).closest?.(INTERACTIVE_SELECTOR)) setIsHovered(true);
        };
        const onOut = (e: MouseEvent) => {
            if ((e.target as Element).closest?.(INTERACTIVE_SELECTOR)) setIsHovered(false);
        };

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseover", onOver);
        document.addEventListener("mouseout", onOut);
        return () => {
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseover", onOver);
            document.removeEventListener("mouseout", onOut);
        };
    }, [enabled, cursorX, cursorY]);

    // Native scroll / resize fallback & initial calculation
    useEffect(() => {
        if (!enabled) return;

        let ticking = false;

        const calculateProgress = () => {
            const scrollY = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
            const docHeight = Math.max(
                document.documentElement.scrollHeight,
                document.body.scrollHeight,
                document.documentElement.offsetHeight,
                document.body.offsetHeight
            );
            const viewHeight = window.innerHeight || document.documentElement.clientHeight || 1;
            const maxScroll = docHeight - viewHeight;

            if (maxScroll <= 0 || scrollY <= 0) {
                applyProgress(0);
                ticking = false;
                return;
            }

            if (scrollY >= maxScroll - 1) {
                applyProgress(1);
                ticking = false;
                return;
            }

            applyProgress(scrollY / maxScroll);
            ticking = false;
        };

        const onScrollOrResize = () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(calculateProgress);
            }
        };

        // Initial compute
        calculateProgress();

        window.addEventListener("scroll", onScrollOrResize, { passive: true });
        window.addEventListener("resize", onScrollOrResize, { passive: true });

        let observer: ResizeObserver | null = null;
        if (typeof ResizeObserver !== "undefined" && document.body) {
            observer = new ResizeObserver(onScrollOrResize);
            observer.observe(document.body);
        }

        return () => {
            window.removeEventListener("scroll", onScrollOrResize);
            window.removeEventListener("resize", onScrollOrResize);
            observer?.disconnect();
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8"
            style={{ x: cursorXSpring, y: cursorYSpring }}
            animate={{
                scale: isHovered ? 2.5 : 1,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
            {/* Preserved original cursor circle with invert blend and hover fill */}
            <motion.div
                className="absolute inset-0 rounded-full border border-white mix-blend-difference"
                animate={{
                    backgroundColor: isHovered ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 28 }}
            />

            {/* Approach 2: Flush Perimeter Scroll Progress Ring (0px gap, traces the circle's exact edge) */}
            <svg
                className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
                viewBox="0 0 32 32"
            >
                {/* Faint unfilled guide track along the perimeter */}
                <circle
                    cx="16"
                    cy="16"
                    r={RADIUS}
                    fill="none"
                    stroke="rgba(125, 177, 255, 0.15)"
                    strokeWidth="1.5"
                />
                {/* Active progress stroke */}
                <circle
                    ref={progressCircleRef}
                    cx="16"
                    cy="16"
                    r={RADIUS}
                    fill="none"
                    stroke="#7db1ff"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={CIRCUMFERENCE}
                    style={{
                        opacity: 0,
                        transition: "opacity 0.12s ease",
                    }}
                />
            </svg>
        </motion.div>
    );
}
