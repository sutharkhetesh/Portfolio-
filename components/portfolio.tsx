"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, MotionConfig } from "framer-motion";
import { AmbientEffects } from "@/components/ambient-effects";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { CommandPalette } from "@/components/command-palette";

export function Portfolio() {
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const openResume = () => {
    window.location.assign("/khetesh-suthar-resume.pdf");
  };

  // Global keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--lime)] selection:text-white">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <AmbientEffects />
        {/* Subtle Ambient Background Mesh & Lighting */}
        <div className="ambient-canvas" aria-hidden="true" />

        {/* Scroll Progress Indicator Bar at top */}
        <motion.div
          className="no-print fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[var(--lime)] via-[var(--sky)] to-[var(--lime)] z-50 origin-left"
          style={{ scaleX }}
        />

        {/* Navigation Bar */}
        <Navbar 
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onOpenResume={openResume}
        />

        {/* Main Content Sections */}
        <main id="main-content" className="relative z-10">
          <Hero onOpenResume={openResume} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>

        {/* Footer */}
        <Footer 
          onOpenResume={openResume}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Global Modals */}
        <CommandPalette 
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          onOpenResume={openResume}
        />
      </div>
    </MotionConfig>
  );
}
