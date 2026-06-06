"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Profile } from "@/sanity/lib/types";
import { ACTS, type ActIndex, MobileDots } from "./about/AboutSubComponents";

export function AboutPreview({ profile: _profile }: { profile: Profile | null }) {
  const [act, setAct] = useState<ActIndex>(0);
  const [triggerKey, setTriggerKey] = useState(0);

  const sectionRef = useRef<HTMLDivElement>(null);
  const actRef = useRef(0);
  const isInsideRef = useRef(false);
  const isChangingRef = useRef(false);
  const bufferRef = useRef(0);

  // Sync actRef
  useEffect(() => {
    actRef.current = act;
  }, [act]);

  const setCurrentAct = (next: number | ((prev: number) => number)) => {
    setAct((prev) => {
      const computed = typeof next === "function" ? next(prev) : next;
      const clamped = Math.max(0, Math.min(2, computed)) as ActIndex;
      if (clamped !== prev) {
        setTriggerKey((k) => k + 1);
      }
      return clamped;
    });
  };

  // Track mouse enter/leave on section ONLY
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const onEnter = () => { isInsideRef.current = true; };
    const onLeave = () => { 
      isInsideRef.current = false;
      bufferRef.current = 0;
    };

    section.addEventListener('mouseenter', onEnter);
    section.addEventListener('mouseleave', onLeave);

    return () => {
      section.removeEventListener('mouseenter', onEnter);
      section.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  // Wheel handler
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!isInsideRef.current) return;
      const currentActIndex = actRef.current;
      if (e.deltaY < 0 && currentActIndex === 0) return;
      if (e.deltaY > 0 && currentActIndex === 2) return;

      e.preventDefault();
      if (isChangingRef.current) return;

      bufferRef.current += e.deltaY;

      if (Math.abs(bufferRef.current) >= 120) {
        isChangingRef.current = true;
        const delta = bufferRef.current;
        bufferRef.current = 0;

        if (delta > 0) {
          setCurrentAct((prev) => prev + 1);
        } else {
          setCurrentAct((prev) => prev - 1);
        }

        setTimeout(() => {
          isChangingRef.current = false;
        }, 1000);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  const currentActData = ACTS[act];

  // Animations
  const photoAnim = {
    clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
    transition: { duration: 0.7, ease: "easeOut" as const },
  };

  return (
    <>
      <MobileDots current={act} onGoto={setCurrentAct as any} />

      <section
        id="about"
        ref={sectionRef}
        className="relative w-screen h-screen bg-black overflow-hidden flex flex-col justify-between select-none"
      >
        {/* Giant Background Word */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bg-${triggerKey}`}
            initial={{ scale: 1.06, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
            style={{
              fontSize: "clamp(60px, 14vw, 160px)",
              fontWeight: 900,
              textTransform: "uppercase",
              color: "#ffffff",
              whiteSpace: "nowrap",
            }}
          >
            {currentActData.bgWord}
          </motion.div>
        </AnimatePresence>

        {/* TOP BAR */}
        <header className="relative z-10 flex items-center justify-between h-10 px-5 border-b border-[rgba(255,255,255,0.12)] text-[10px] font-mono text-[rgba(255,255,255,0.4)] tracking-widest uppercase bg-black">
          <span className="ml-2 w-24">ACT {currentActData.numeral}</span>
          <span className="font-[family-name:var(--font-heading)] flex-1 text-center text-white/30 tracking-[0.3em]">
            SUNFI ISLAM
          </span>
          <span className="mr-2 w-24 text-right text-white/50">{currentActData.topKeyword}</span>
        </header>

        {/* MAIN CONTENT */}
        <div className="relative z-10 flex flex-col lg:flex-row flex-1 h-[calc(100vh-76px)] overflow-hidden">
          {/* LEFT COLUMN – Photo */}
          <div className="w-full lg:w-[52%] relative flex items-center justify-center h-[40vh] lg:h-full p-6 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={`photo-${triggerKey}`}
                animate={photoAnim}
                className="relative w-full h-full max-w-[400px] max-h-[600px] bg-black"
                style={{ borderRadius: 0 }}
              >
                <Image
                  src={currentActData.image}
                  alt={`Sunfi – Act ${act + 1}`}
                  fill
                  className="object-cover object-top"
                  priority={act === 0}
                  style={{ borderRadius: 0 }}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN – Text */}
          <div className="w-full lg:w-[48%] flex flex-col justify-center p-8 lg:p-[48px_52px] gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${triggerKey}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-6 relative z-10"
              >
                <div>
                  <p className="text-[#e8003d] text-[10px] uppercase tracking-[0.2em] font-medium mb-3">
                    {currentActData.rightLabel}
                  </p>
                  <h1 className="font-bold text-white text-[clamp(28px,3.2vw,46px)] leading-[1.05] uppercase" style={{ lineHeight: 1.05 }}>
                    {currentActData.rightHeadline}
                  </h1>
                </div>

                <div className="flex flex-col gap-4">
                  <p className="text-white text-[14px] font-medium tracking-wide">
                    {currentActData.rightSubtext}
                  </p>
                  <p className="text-[rgba(255,255,255,0.45)] text-[14px] leading-[1.8] max-w-[480px] whitespace-pre-wrap">
                    {currentActData.leftText}
                  </p>
                </div>

                {currentActData.ctaHref && (
                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.14, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-4"
                  >
                    <Link
                      href={currentActData.ctaHref}
                      className="text-white text-[10px] tracking-widest uppercase underline underline-offset-4 hover:text-[#e8003d] transition-colors"
                    >
                      {currentActData.ctaLabel}
                    </Link>
                  </motion.div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <footer className="relative z-10 flex items-center justify-between h-9 px-5 border-t border-[rgba(255,255,255,0.12)] text-[10px] font-mono text-[rgba(255,255,255,0.4)] uppercase tracking-widest bg-black">
          <span className="ml-2 hidden lg:inline-block">SCROLL TO NAVIGATE</span>
          <span className="ml-2 lg:hidden">SWIPE TO NAVIGATE</span>
          <span className="mr-2">0{act + 1} / 03</span>
        </footer>
      </section>
    </>
  );
}
