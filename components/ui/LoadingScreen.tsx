"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import TerminalWindow from "./TerminalWindow";

interface LoadingScreenProps {
    onComplete: () => void;
}

const bootSequence = [
    "mounting neural field …",
    "hydrating interface …",
    "verifying security protocols …",
    "access granted.",
];

/** Quick boot ritual — under 1.5s, and page.tsx skips it after the first visit per session. */
export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
    const [logs, setLogs] = useState<string[]>([]);

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < bootSequence.length) {
                setLogs((prev) => [...prev, bootSequence[currentIndex]]);
                currentIndex++;
            } else {
                clearInterval(interval);
                setTimeout(onComplete, 350);
            }
        }, 260);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030309]"
        >
            <div className="w-full max-w-md px-4">
                <TerminalWindow title="boot.sh" className="border-accent/20 shadow-[0_0_40px_rgba(79,142,247,0.12)]">
                    <div className="space-y-2 font-mono text-sm">
                        {logs.map((log, index) =>
                            log ? (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={index === bootSequence.length - 1 ? "text-terminal-green" : "text-accent-bright"}
                                >
                                    <span className="mr-2 text-accent">➜</span>
                                    {log}
                                </motion.div>
                            ) : null,
                        )}
                        <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-accent/10">
                            <motion.div
                                className="h-full bg-gradient-to-r from-accent to-accent-indigo"
                                animate={{ width: `${Math.min((logs.length / bootSequence.length) * 100, 100)}%` }}
                                transition={{ ease: "easeOut" }}
                            />
                        </div>
                    </div>
                </TerminalWindow>
            </div>
        </motion.div>
    );
}
