import React from "react";
import { motion } from "framer-motion";

/**
 * AmbientOrbs
 *
 * Provides extremely subtle, high-end cinematic backlighting.
 * Background colors are set to 15-20% of their previous visibility,
 * and the blur is increased to 160px-200px to eliminate any "blob" or "smoky" appearance,
 * blending them into a smooth, quiet, near-pure black luxury gradient backdrop.
 */
const AmbientOrbs: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Orb 1 – Very faint crimson radial gradient in top-left (near hero) */}
      <motion.div
        animate={{
          x: [0, 20, -10, 5, 0],
          y: [0, -15, 15, -5, 0],
          scale: [1, 1.02, 0.98, 1.01, 1]
        }}
        transition={{
          duration: 32,
          ease: "easeInOut",
          repeat: Infinity
        }}
        className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(122,28,28,0.012) 0%, rgba(192,132,87,0.002) 55%, transparent 80%)",
          filter: "blur(160px)",
          opacity: 0.03,
        }}
      />

      {/* Orb 2 – Ultra subtle copper warmth near featured projects (mid-right) */}
      <motion.div
        animate={{
          x: [0, -15, 20, -8, 0],
          y: [0, 20, -15, 8, 0],
          scale: [1, 0.99, 1.02, 0.99, 1]
        }}
        transition={{
          duration: 38,
          ease: "easeInOut",
          repeat: Infinity
        }}
        className="absolute top-[30%] right-[-10%] w-[900px] h-[900px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(214,160,103,0.007) 0%, rgba(183,110,121,0.002) 55%, transparent 80%)",
          filter: "blur(180px)",
          opacity: 0.02,
        }}
      />

      {/* Orb 3 – Faint rose-gold softness / vignette depth in bottom-left */}
      <motion.div
        animate={{
          x: [0, 15, -15, 8, 0],
          y: [0, -15, 15, -8, 0]
        }}
        transition={{
          duration: 44,
          ease: "easeInOut",
          repeat: Infinity
        }}
        className="absolute bottom-[-10%] left-[-5%] w-[950px] h-[950px] rounded-full"
        style={{
          background: "radial-gradient(circle at center, rgba(183,110,121,0.006) 0%, rgba(122,28,28,0.002) 55%, transparent 80%)",
          filter: "blur(200px)",
          opacity: 0.03,
        }}
      />
    </div>
  );
};

export default AmbientOrbs;
