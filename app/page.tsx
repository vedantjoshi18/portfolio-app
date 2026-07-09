"use client";

import { useState, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Achievements from "@/components/sections/Achievements";
import OpenSource from "@/components/sections/OpenSource";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import LoadingScreen from "@/components/ui/LoadingScreen";

const BOOT_KEY = "portfolio-booted";
const bootListeners = new Set<() => void>();

// The boot ritual runs once per session — returning visitors go straight in.
// useSyncExternalStore keeps the sessionStorage read SSR-safe.
function useBooted() {
  return useSyncExternalStore(
    (onChange) => {
      bootListeners.add(onChange);
      return () => bootListeners.delete(onChange);
    },
    () => sessionStorage.getItem(BOOT_KEY) === "1",
    () => false,
  );
}

export default function Home() {
  const booted = useBooted();
  const [skipped, setSkipped] = useState(false);
  const isLoading = !booted && !skipped;

  const finishBoot = () => {
    sessionStorage.setItem(BOOT_KEY, "1");
    bootListeners.forEach((notify) => notify());
    setSkipped(true);
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <LoadingScreen key="loading" onComplete={finishBoot} />
      ) : (
        <motion.main
          key="main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="min-h-screen"
        >
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Achievements />
          <OpenSource />
          <Contact />
          <Footer />
        </motion.main>
      )}
    </AnimatePresence>
  );
}
