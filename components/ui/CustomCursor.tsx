"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useFinePointer } from "@/lib/hooks";

const INTERACTIVE_SELECTOR = "a, button, input, textarea, select, [role='button'], .interactive";

/**
 * Custom cursor — rendered only on devices with a fine pointer.
 * Uses a single delegated mouseover/mouseout pair instead of per-element
 * listeners + MutationObserver, so dynamically added elements just work.
 */
export default function CustomCursor() {
    const enabled = useFinePointer();
    const [isHovered, setIsHovered] = useState(false);
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 700 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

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

    if (!enabled) return null;

    return (
        <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[95] h-8 w-8 rounded-full border border-white mix-blend-difference"
            style={{ x: cursorXSpring, y: cursorYSpring }}
            animate={{
                scale: isHovered ? 2.5 : 1,
                backgroundColor: isHovered ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0)",
            }}
            transition={{ type: "spring", stiffness: 500, damping: 28 }}
        />
    );
}
