"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

/**
 * Client-side loader for the WebGL background. Keeps three.js out of the
 * initial bundle and off the server — the page paints first, the field
 * fades in behind it.
 */
const DepthFieldNetwork = dynamic(() => import("./DepthFieldNetwork"), {
    ssr: false,
});

export default function SceneBackground() {
    const [enabled, setEnabled] = useState(false);
    useEffect(() => {
        const query = matchMedia("(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
        const update = () => setEnabled(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);
    return enabled ? <DepthFieldNetwork /> : null;
}
