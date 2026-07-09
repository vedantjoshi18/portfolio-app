"use client";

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
    return <DepthFieldNetwork />;
}
