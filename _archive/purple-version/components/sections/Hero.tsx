"use client";

import { useEffect, useRef } from "react";
import type { VaraConstructor } from "vara";
import HeroGridTrail from "./HeroGridTrail";

// Served from public/ so the hero doesn't depend on a third-party URL.
const VARA_FONT_URL = "/fonts/SatisfySL.json";
let varaInstanceCount = 0;

function VaraText({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cancelled = false;
    let target: HTMLDivElement | null = null;
    let timer = 0;

    // Vara draws once and can't rewind, so each loop draws a fresh copy.
    // Vara looks up its target by selector and loads the font asynchronously;
    // each run gets its own child element so a stale instance (e.g. from
    // StrictMode's double effect) draws into a detached node, not the page.
    const draw = (Vara: VaraConstructor) => {
      if (cancelled) return;
      target = document.createElement("div");
      target.className = "vara-text";
      target.id = `vara-text-${++varaInstanceCount}`;
      container.appendChild(target);

      // Size the handwriting to the space available so the whole line fits
      // without splitting words (about 9px of width per 1px of font size).
      const fontSize = Math.max(28, Math.min(60, Math.floor(container.clientWidth / 9)));

      const vara = new Vara(
        `#${target.id}`,
        VARA_FONT_URL,
        [
          {
            text,
            fontSize,
            strokeWidth: 1,
            color: "#ffd89b",
            duration: prefersReducedMotion ? 1 : 6000,
          },
        ],
        { textAlign: "center", breakWord: false }
      );

      // Keep it on screen for a moment, fade it out, then write it again.
      // With reduced motion it's drawn once and left in place.
      if (prefersReducedMotion) return;
      const current = target;
      vara.animationEnd(() => {
        if (cancelled) return;
        timer = window.setTimeout(() => {
          // Hold the height so the layout doesn't jump between loops.
          container.style.minHeight = `${container.offsetHeight}px`;
          current.classList.add("fading");
          timer = window.setTimeout(() => {
            current.remove();
            draw(Vara);
          }, 600);
        }, 2500);
      });
    };

    // Vara touches `window`, so it is only loaded in the browser.
    import("vara").then(({ default: Vara }) => draw(Vara));

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (target) target.remove();
    };
  }, [text]);

  return (
    <div
      ref={containerRef}
      className="vara-container"
      role="img"
      aria-label={text}
    />
  );
}

const Hero = () => {
  return (
    <div className="hero-section">
      <HeroGridTrail />
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="highlight">Meetraj Parmar</span>
          </h1>
          <p className="hero-subtitle">Full Stack Developer</p>
          <p className="hero-value-prop">
            I build full-stack web apps and IT solutions
          </p>
          <p className="hero-description">
            I turn ideas into production-ready products using React, Node.js, and modern web technologies.
            I build scalable web, Android, and desktop applications with seamless user experiences.
          </p>
        </div>
        <div className="hero-image">
          <div className="vara-wrapper-right">
            <VaraText text="Discover your best." />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
