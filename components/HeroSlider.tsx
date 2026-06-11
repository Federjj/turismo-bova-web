"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

const SLIDES = [
  { src: "/slider/bg1.png", alt: "Flota de Turismo Bova" },
  { src: "/slider/bg2.png", alt: "Bus de Turismo Bova en la costa" },
  { src: "/slider/bg3.png", alt: "Bus de Turismo Bova de noche" },
];

const INTERVAL = 6500;

export function HeroSlider() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((v) => (v + 1) % SLIDES.length), INTERVAL);
    return () => clearInterval(id);
  }, [reduce]);

  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden bg-[var(--color-brand-950)]">
      {/* Slide layer */}
      <AnimatePresence mode="sync">
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{
            opacity: { duration: 1.4, ease: [0.23, 1, 0.32, 1] },
            scale: { duration: 7, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <Image
            src={SLIDES[i].src}
            alt={SLIDES[i].alt}
            fill
            priority={i === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Blue tint cover — strong overlay to unify photos */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, oklch(14% 0.04 240 / 0.78) 0%, oklch(22% 0.08 240 / 0.65) 50%, oklch(14% 0.04 240 / 0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-color"
        style={{
          background:
            "linear-gradient(180deg, oklch(33% 0.10 238) 0%, oklch(22% 0.08 240) 100%)",
        }}
      />

      {/* Atmospheric orbs over the tinted photo */}
      <div className="absolute -top-32 -right-32 w-[680px] h-[680px] hero-orb-1 hero-glow blur-3xl rounded-full opacity-90" />
      <div
        className="absolute bottom-0 -left-32 w-[520px] h-[520px] hero-orb-2 hero-glow blur-3xl rounded-full opacity-80"
        style={{ animationDelay: "-3s" }}
      />

      {/* Grain texture */}
      <div className="absolute inset-0 bg-grain opacity-[0.06] mix-blend-overlay" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 100% at 50% 50%, transparent 40%, oklch(10% 0.04 240 / 0.5) 100%)",
        }}
      />

      {/* Slide indicators */}
      <div className="absolute bottom-5 right-5 flex gap-1.5 z-10">
        {SLIDES.map((_, idx) => (
          <span
            key={idx}
            className={`block h-1 rounded-full transition-all duration-500 ${
              idx === i ? "w-8 bg-white/80" : "w-1.5 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
