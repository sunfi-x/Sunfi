"use client";

import { useState, useMemo, useEffect, useRef, Suspense } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpRight, Search, SlidersHorizontal, Layers, Check } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import AmbientOrbs from "./AmbientOrbs";

// Project Type matching the schema and static data
interface Project {
  id: number;
  slug: string;
  title: string;
  category: "AI Systems" | "Web Apps" | "Research" | "Visualization" | "Data Engineering";
  description: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  impactScore: number;
  date: string;
}

// 8 Specific Projects Data
const projectsData: Project[] = [
  {
    id: 1,
    slug: "neurolens",
    title: "NeuroLens",
    category: "AI Systems",
    description: "Deep learning system for clinical brain MRI analysis — achieving 97% sensitivity on validation sets.",
    techStack: ["Python", "PyTorch", "OpenCV", "FastAPI"],
    githubUrl: "https://github.com/sunfi/neurolens",
    liveUrl: "https://neurolens.demo",
    featured: true,
    impactScore: 97,
    date: "2026-05-10"
  },
  {
    id: 2,
    slug: "datavista-dashboard",
    title: "DataVista Dashboard",
    category: "Web Apps",
    description: "High-throughput BI analytics dashboard processing 2M+ rows with sub-second aggregate query response times.",
    techStack: ["Next.js", "TypeScript", "Tailwind", "D3.js"],
    githubUrl: "https://github.com/sunfi/datavista",
    liveUrl: "https://datavista.demo",
    featured: false,
    impactScore: 88,
    date: "2026-04-15"
  },
  {
    id: 3,
    slug: "graph-neural-explorer",
    title: "Graph Neural Explorer",
    category: "Research",
    description: "Interactive topological GNN visualization tool for complex node classification models — published IEEE 2024.",
    techStack: ["Python", "DGL", "NetworkX", "Plotly"],
    githubUrl: "https://github.com/sunfi/gnn-explorer",
    liveUrl: "https://gnn-explorer.demo",
    featured: true,
    impactScore: 93,
    date: "2026-05-01"
  },
  {
    id: 4,
    slug: "audiomind-ai",
    title: "AudioMind AI",
    category: "AI Systems",
    description: "Spatio-temporal audio emotion classification model achieving a 91% F1 score across major vocal categories.",
    techStack: ["Python", "Librosa", "PyTorch", "FastAPI"],
    githubUrl: "https://github.com/sunfi/audiomind",
    liveUrl: "https://audiomind.demo",
    featured: false,
    impactScore: 86,
    date: "2026-02-28"
  },
  {
    id: 5,
    slug: "etl-pipeline-pro",
    title: "ETL Pipeline Pro",
    category: "Data Engineering",
    description: "Fault-tolerant multi-source streaming pipeline into a unified warehouse — reducing query latency by 70%.",
    techStack: ["Airflow", "dbt", "BigQuery", "Terraform"],
    githubUrl: "https://github.com/sunfi/etl-pipeline",
    liveUrl: "https://etl-pipeline.demo",
    featured: true,
    impactScore: 95,
    date: "2026-05-15"
  },
  {
    id: 6,
    slug: "llm-churn-predictor",
    title: "LLM Churn Predictor",
    category: "AI Systems",
    description: "Attention-based sequence models and gradient boosted ensembles predicting enterprise customer churn.",
    techStack: ["HuggingFace", "XGBoost", "FastAPI", "Postgres"],
    githubUrl: "https://github.com/sunfi/llm-churn",
    liveUrl: "https://llm-churn.demo",
    featured: true,
    impactScore: 96,
    date: "2026-03-20"
  },
  {
    id: 7,
    slug: "crop-disease-vision",
    title: "Crop Disease Vision",
    category: "Research",
    description: "Edge computer vision model trained on 80K agricultural samples for real-time crop disease detection.",
    techStack: ["TensorFlow", "OpenCV", "Next.js", "PWA"],
    githubUrl: "https://github.com/sunfi/crop-vision",
    liveUrl: "https://crop-vision.demo",
    featured: false,
    impactScore: 91,
    date: "2026-01-10"
  },
  {
    id: 8,
    slug: "stock-lstm-forecaster",
    title: "Stock LSTM Forecaster",
    category: "Visualization",
    description: "Recurrent LSTM model with attention mechanics for multi-variate financial time-series forecasting.",
    techStack: ["Keras", "Pandas", "NumPy", "Streamlit"],
    githubUrl: "https://github.com/sunfi/stock-lstm",
    liveUrl: "https://stock-lstm.demo",
    featured: false,
    impactScore: 89,
    date: "2026-04-05"
  }
];

// Vector UI Mockups to replace emojis and provide a unified, premium visual representation
// Vector UI Mockups to replace emojis and provide a unified, premium visual representation
function ProjectMockup({ slug }: { slug: string }) {
  switch (slug) {
    case "neurolens":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#7A1C1C_1px,transparent_1px)] [background-size:16px_16px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,28,28,0.08)_0%,transparent_60%)] pointer-events-none" />
          <svg className="w-4/5 h-4/5 text-[#7A1C1C]/45" viewBox="0 0 100 100" fill="none">
            {/* Brain/Neural Scanner Visual - Denser/Cinematic */}
            <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
            <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" />
            <path d="M 50 10 L 50 90 M 10 50 L 90 50" stroke="currentColor" strokeWidth="0.25" opacity="0.5" />
            <path d="M 30 40 Q 40 25 50 25 Q 60 25 70 40 Q 60 55 50 55 Q 40 55 30 40 Z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M 35 60 Q 45 45 50 45 Q 55 45 65 60 Q 55 75 50 75 Q 45 75 35 60 Z" stroke="currentColor" strokeWidth="1" opacity="0.7" />
            <circle cx="50" cy="40" r="2.5" fill="#C08457" />
            <circle cx="42" cy="35" r="1.5" fill="#7A1C1C" opacity="0.8" />
            <circle cx="58" cy="35" r="1.5" fill="#7A1C1C" opacity="0.8" />
            {/* Scanning Sweep */}
            <line x1="50" y1="50" x2="80" y2="30" stroke="#C08457" strokeWidth="1.2" strokeLinecap="round">
              <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="8s" repeatCount="indefinite" />
            </line>
          </svg>
          <div className="absolute bottom-4 left-4 font-mono text-[9px] text-[#C08457]/70 uppercase tracking-widest flex flex-col gap-0.5 select-none">
            <span>Scan Mode: Active</span>
            <span>Sensitivity: 97.0%</span>
          </div>
        </div>
      );

    case "datavista-dashboard":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden">
          {/* Subtle grid line backdrop - Quiet/Spacious */}
          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] [background-size:24px_24px]" />
          <svg className="w-5/6 h-2/3 text-[#C08457]/30" viewBox="0 0 100 40" fill="none">
            <path d="M0,30 Q25,12 50,22 T100,8" stroke="currentColor" strokeWidth="1" />
            <circle cx="50" cy="22" r="1.5" fill="#C08457" />
          </svg>
        </div>
      );

    case "graph-neural-explorer":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#B76E79_1px,transparent_1px)] [background-size:20px_20px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(183,110,121,0.06)_0%,transparent_60%)] pointer-events-none" />
          <svg className="w-full h-full text-[#B76E79]/45" viewBox="0 0 100 100" fill="none">
            {/* Graph Network Nodes & Edges - Denser/Cinematic */}
            <line x1="30" y1="30" x2="50" y2="50" stroke="currentColor" strokeWidth="0.75" />
            <line x1="70" y1="30" x2="50" y2="50" stroke="currentColor" strokeWidth="0.75" />
            <line x1="50" y1="50" x2="50" y2="80" stroke="currentColor" strokeWidth="0.75" />
            <line x1="30" y1="30" x2="70" y2="30" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2,2" />
            <line x1="30" y1="30" x2="20" y2="60" stroke="currentColor" strokeWidth="0.5" />
            <line x1="50" y1="50" x2="20" y2="60" stroke="currentColor" strokeWidth="0.75" />
            <line x1="50" y1="80" x2="80" y2="70" stroke="currentColor" strokeWidth="0.5" />
            <line x1="70" y1="30" x2="80" y2="70" stroke="currentColor" strokeWidth="0.75" />

            <circle cx="50" cy="50" r="5" fill="#7A1C1C" stroke="#B76E79" strokeWidth="1" />
            <circle cx="30" cy="30" r="4" fill="#B76E79" opacity="0.8" />
            <circle cx="70" cy="30" r="4" fill="#B76E79" opacity="0.8" />
            <circle cx="50" cy="80" r="4" fill="#B76E79" opacity="0.8" />
            <circle cx="20" cy="60" r="3" fill="#111" stroke="#B76E79" strokeWidth="1" />
            <circle cx="80" cy="70" r="3" fill="#111" stroke="#B76E79" strokeWidth="1" />
          </svg>
          <div className="absolute top-4 right-4 font-mono text-[8px] text-[#B76E79]/80 select-none">
            <span>h_v^(k) = σ(W h_u)</span>
          </div>
        </div>
      );

    case "audiomind-ai":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden">
          {/* Subtle audio ripple - Quiet/Spacious */}
          <svg className="w-5/6 h-1/3 text-[#B76E79]/45" viewBox="0 0 100 20" fill="none">
            <line x1="0" y1="10" x2="100" y2="10" stroke="currentColor" strokeWidth="0.25" opacity="0.3" />
            <path d="M10,10 Q25,10 30,5 T40,15 T50,2 T60,18 T70,10 L90,10" stroke="currentColor" strokeWidth="0.75" strokeLinecap="round" />
          </svg>
        </div>
      );

    case "etl-pipeline-pro":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-6 overflow-hidden">
          <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(#7A1C1C_1px,transparent_1px)] [background-size:12px_12px]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(122,28,28,0.06)_0%,transparent_50%)] pointer-events-none" />
          <svg className="w-full h-3/4 text-[#7A1C1C]/45" viewBox="0 0 120 80" fill="none">
            {/* Pipelines Flow - Denser/Cinematic */}
            <rect x="10" y="10" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="0.75" />
            <rect x="10" y="34" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="0.75" />
            <rect x="10" y="58" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="0.75" />

            <path d="M 30 16 L 60 16 L 60 40 M 30 40 L 60 40 M 30 64 L 60 64 L 60 40" stroke="currentColor" strokeWidth="0.75" />
            <line x1="60" y1="40" x2="90" y2="40" stroke="currentColor" strokeWidth="1.2" />

            <rect x="90" y="28" width="20" height="24" rx="2" fill="#7A1C1C" stroke="#C08457" strokeWidth="0.75" />

            {/* Labels inside SVGs */}
            <text x="13" y="18" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace">API</text>
            <text x="13" y="42" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace">SQL</text>
            <text x="13" y="66" fill="rgba(255,255,255,0.4)" fontSize="6" fontFamily="monospace">LOG</text>
            <text x="94" y="42" fill="#fff" fontSize="6" fontFamily="monospace" fontWeight="bold">LAKE</text>
          </svg>
          <div className="absolute bottom-3 right-4 font-mono text-[8px] text-[#C08457]/70 select-none">
            <span>Lag: -70%</span>
          </div>
        </div>
      );

    case "llm-churn-predictor":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex flex-col justify-between p-5 overflow-hidden">
          <div className="w-full flex items-center justify-between border-b border-zinc-900 pb-2">
            <span className="font-mono text-[8px] text-[#C08457]/70 select-none">ATTENTION_WEIGHT_MATRIX</span>
          </div>
          {/* Attention Grid Visualization - Denser/Cinematic */}
          <div className="flex-1 w-full grid grid-cols-6 grid-rows-4 gap-1 py-3">
            {Array.from({ length: 24 }).map((_, i) => {
              const opacities = [0.1, 0.4, 0.7, 0.2, 0.8, 0.3, 0.15, 0.6, 0.9, 0.2, 0.5, 0.1, 0.75, 0.3, 0.1, 0.85, 0.4, 0.2, 0.6, 0.1, 0.5, 0.9, 0.3, 0.2];
              const op = opacities[i] || 0.2;
              return (
                <div
                  key={i}
                  className="rounded-sm transition-colors duration-500"
                  style={{
                    backgroundColor: i % 2 === 0 ? `rgba(122, 28, 28, ${op * 0.9})` : `rgba(192, 132, 87, ${op * 0.7})`,
                    border: `1px solid ${i % 2 === 0 ? `rgba(122, 28, 28, ${op * 0.2})` : `rgba(192, 132, 87, ${op * 0.2})`}`
                  }}
                />
              );
            })}
          </div>
          <div className="w-full flex justify-between font-mono text-[8px] text-zinc-500 select-none">
            <span>Class: Churn [94%]</span>
            <span>XGB+Transformer</span>
          </div>
        </div>
      );

    case "crop-disease-vision":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden">
          {/* Minimal Leaf Outline - Quiet/Spacious */}
          <svg className="w-3/5 h-3/5 text-[#D6A067]/30" viewBox="0 0 100 100" fill="none">
            <path d="M50,20 Q70,40 60,70 Q50,85 50,85 Q50,85 40,70 Q30,40 50,20 Z" stroke="currentColor" strokeWidth="0.75" />
            <circle cx="50" cy="50" r="2.5" fill="#D6A067" />
            <path d="M 40 50 L 60 50 M 50 40 L 50 60" stroke="#D6A067" strokeWidth="0.25" opacity="0.5" />
          </svg>
        </div>
      );

    case "stock-lstm-forecaster":
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden">
          {/* Clean upward trend - Quiet/Spacious */}
          <svg className="w-5/6 h-2/3 text-[#C08457]/40" viewBox="0 0 100 40" fill="none">
            <path d="M0,35 L20,30 L40,32 L60,20 L80,24 L100,5" stroke="currentColor" strokeWidth="0.75" />
            <path d="M80,24 Q90,14 100,5" stroke="#C08457" strokeWidth="1" strokeDasharray="1.5,1.5" />
            <circle cx="100" cy="5" r="1.5" fill="#C08457" />
          </svg>
        </div>
      );

    default:
      return (
        <div className="absolute inset-0 w-full h-full bg-[#0a0a0a] flex items-center justify-center p-6">
          <div className="w-12 h-12 rounded-full border border-zinc-800" />
        </div>
      );
  }
}

// FloatingOrb component deleted to avoid double-stacking background glow layers. All backdrop lights are managed by AmbientOrbs.

// Translucent floating filters and input controls
interface FilterBarProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: "Newest" | "Featured" | "Impact";
  setSortBy: (sort: "Newest" | "Featured" | "Impact") => void;
}

function FilterBar({
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy
}: FilterBarProps) {
  const categories = ["All", "AI Systems", "Web Apps", "Research", "Visualization", "Data Engineering"];

  return (
    <div className="w-full flex flex-col gap-4 md:flex-row md:items-center md:justify-between pb-2 px-1 border-b border-stone-900/60 z-20 relative overflow-x-hidden">
      {/* Category Pills */}
      <div
        className="flex flex-nowrap gap-3 overflow-x-auto scrollbar-none whitespace-nowrap pb-1 pr-2 md:flex-wrap md:overflow-visible"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-all duration-500 cursor-pointer ${
                isActive
                  ? "text-white font-medium bg-gradient-to-r from-[#7A1C1C]/40 to-[#C08457]/25 border border-[#C08457]/35 shadow-[0_0_15px_rgba(192,132,87,0.08)]"
                  : "text-stone-400 hover:text-white bg-[#141414]/40 hover:bg-[#181818]/60 border border-stone-900/40"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Search + Sort */}
      <div className="flex items-center gap-3 w-full md:w-auto">
        {/* Search */}
        <div className="relative flex-1 min-w-0 md:w-[260px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-500" />
          <input
            type="text"
            placeholder="Search work..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-[#141414]/50 border border-stone-800/40 rounded-full text-xs text-white placeholder-stone-500 focus:outline-none focus:border-[#C08457]/45 focus:bg-[#181818]/70 transition-all duration-500"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative shrink-0 w-[110px]">
          <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-stone-500 pointer-events-none" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="w-full pl-8 pr-8 py-2 bg-[#141414]/50 border border-stone-800/40 rounded-full text-xs text-stone-400 focus:outline-none focus:border-[#C08457]/45 focus:text-white cursor-pointer appearance-none transition-all duration-500"
          >
            <option value="Newest">Newest first</option>
            <option value="Featured">Featured first</option>
            <option value="Impact">Performance index</option>
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-stone-500 w-0 h-0" />
        </div>
      </div>
    </div>
  );
}

// Matte surfaced Bento Grid Card with cursor-reactive spotlights and slow transitions
interface BentoCardProps {
  project: Project;
  colSpan: string;
  aspectRatio: string;
  index: number;
}

function BentoCard({ project, colSpan, aspectRatio, index }: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for tracking cursor pixel position and normalized position (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  // Custom high-inertia springs for soft cinematic movement and weighted lag-behind catch-up
  const springConfig = { damping: 45, stiffness: 120, mass: 1.2 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const smoothNormX = useSpring(normX, springConfig);
  const smoothNormY = useSpring(normY, springConfig);

  // Background parallax translation: mockup shifts slightly (up to ±8px)
  const bgX = useTransform(smoothNormX, [-0.5, 0.5], [-8, 8]);
  const bgY = useTransform(smoothNormY, [-0.5, 0.5], [-8, 8]);

  // Foreground parallax translation: text shifts extremely subtly (up to ±3px) in the opposite direction
  const fgX = useTransform(smoothNormX, [-0.5, 0.5], [3, -3]);
  const fgY = useTransform(smoothNormY, [-0.5, 0.5], [3, -3]);

  // GPU-accelerated cursor spotlight gradient templating
  const spotlightBg = useMotionTemplate`radial-gradient(350px circle at ${smoothX}px ${smoothY}px, rgba(214, 140, 100, 0.07) 0%, rgba(150, 40, 40, 0.03) 50%, transparent 100%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    mouseX.set(x);
    mouseY.set(y);
    normX.set((x / rect.width) - 0.5);
    normY.set((y / rect.height) - 0.5);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Smoothly return the parallax alignment to dead-center
    normX.set(0);
    normY.set(0);
  };

  // Determine visual variation
  const isEven = index % 2 === 0;
  const variationClass = project.featured
    ? "bg-[#121212]"
    : isEven
    ? "bg-[#0d0d0d]"
    : "bg-[#101010]";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden ${variationClass} backdrop-blur-xl border border-stone-900/80 rounded-3xl flex flex-col justify-between shadow-[0_5px_15px_rgba(0,0,0,0.5),_inset_0_1px_0_0_rgba(255,255,255,0.05)] transition-all duration-700 hover:-translate-y-1 hover:scale-[1.03] hover:border-[#C08457]/35 hover:shadow-[0_20px_45px_rgba(0,0,0,0.8),_inset_0_1px_0_0_rgba(255,255,255,0.06)] ${colSpan} ${aspectRatio}`}
      style={{
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
      }}
    >
      {/* Dynamic Cursor Spotlight Layer - Crimson/Amber Glow with smooth ease-in bloom */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        style={{ background: spotlightBg }}
      />

      {/* Visual Header / Showcase */}
      <div className="relative w-full h-[52%] overflow-hidden border-b border-stone-950">
        <motion.div
          className="absolute inset-0"
          style={{ x: bgX, y: bgY }}
          animate={{ scale: isHovered ? 1.03 : 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProjectMockup slug={project.slug} />
        </motion.div>
        {/* Soft Vignette Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-black/10 pointer-events-none" />
        {/* Soft Warm Overlay Gradient with reduced opacity on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#C08457]/4 to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none mix-blend-overlay" />
      </div>

      {/* Info Body */}
      <motion.div
        className="p-6 flex flex-col justify-between flex-grow z-20"
        style={{ x: fgX, y: fgY }}
      >
        <div>
          {/* Metadata & Tag */}
          <div className="flex items-center gap-2 mb-2.5">
            <span className="text-[10px] uppercase tracking-[0.15em] text-[#C08457] font-semibold">
              {project.category}
            </span>
            {project.featured && (
              <>
                <span className="w-1.5 h-1.5 rounded-full bg-stone-800" />
                <span className="text-[9px] uppercase tracking-wider text-stone-500">
                  Featured
                </span>
              </>
            )}
          </div>

          {/* Title */}
          <h3 className="text-white text-lg font-medium tracking-tight mb-2 group-hover:text-white transition-colors duration-500">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-stone-400 text-xs leading-relaxed font-light mb-4">
            {project.description}
          </p>
        </div>

        {/* Card Footer controls */}
        <div>
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 bg-stone-900/40 border border-stone-800/30 rounded-md text-[9px] text-stone-400 font-mono tracking-wide"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-stone-900/45 pt-3 text-[11px] font-mono">
            {/* Github Link */}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-stone-500 hover:text-[#C08457] transition-colors duration-500 cursor-pointer"
            >
              <FaGithub className="w-3.5 h-3.5" />
              <span>Source</span>
            </a>

            {/* Direct Details Action */}
            <Link
              href={`/projects/${project.slug}`}
              className="flex items-center gap-1 text-stone-300 hover:text-[#C08457] font-medium group/link transition-colors duration-500"
            >
              <span>Explore</span>
              <ArrowUpRight className="w-3 h-3 transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Quiet Space Bento Block to bring whitespace as a luxury element in the editorial layout
function QuietSpaceBlock() {
  return (
    <div className="md:col-span-4 rounded-3xl border border-stone-900/80 bg-gradient-to-br from-[#101010]/35 to-[#070707]/15 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.03)] flex flex-col justify-center p-8 min-h-[300px] select-none">
      <p className="text-stone-300 text-sm leading-relaxed font-light tracking-wide italic border-l-2 border-[#C08457]/45 pl-4">
        "Built slowly. Designed with restraint. Every interface tells a story of intention."
      </p>
      <span className="text-[10px] text-stone-500 uppercase tracking-widest mt-4 pl-4">
        Sunfi Design Manifesto
      </span>
    </div>
  );
}

// Main page rendering wrapper
function ProjectsPageContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Load state from URL Query Parameters
  const activeCategory = searchParams.get("category") || "All";
  const searchQuery = searchParams.get("search") || "";
  const sortBy = (searchParams.get("sortBy") as "Newest" | "Featured" | "Impact") || "Newest";

  const setActiveCategory = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category && category !== "All") {
      params.set("category", category);
    } else {
      params.delete("category");
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const setSearchQuery = (query: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (query) {
      params.set("search", query);
    } else {
      params.delete("search");
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const setSortBy = (sort: "Newest" | "Featured" | "Impact") => {
    const params = new URLSearchParams(searchParams.toString());
    if (sort && sort !== "Newest") {
      params.set("sortBy", sort);
    } else {
      params.delete("sortBy");
    }
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Filter & Sort computation
  const filteredProjects = useMemo(() => {
    return projectsData
      .filter((project) => {
        const matchesCategory = activeCategory === "All" || project.category === activeCategory;
        const matchesSearch =
          project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          project.techStack.some((tech) => tech.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "Newest") {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
        if (sortBy === "Featured") {
          return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
        }
        if (sortBy === "Impact") {
          return b.impactScore - a.impactScore;
        }
        return 0;
      });
  }, [activeCategory, searchQuery, sortBy]);

  // Determine grid span class based on project featured state & position in All lists
  // This allows an art-directed bento layout with mixed widths
  const getBentoLayoutClasses = (project: Project, index: number, total: number) => {
    // If list is filtered or searched, we simplify grid spans slightly to maintain layout consistency
    if (activeCategory !== "All" || searchQuery !== "") {
      if (project.featured) {
        return { colSpan: "md:col-span-8", aspectRatio: "aspect-square md:aspect-[16/10]" };
      }
      return { colSpan: "md:col-span-4", aspectRatio: "aspect-[4/5]" };
    }

    // Index-specific layout mapping for the "All" view to compose an outstanding editorial balance
    // Row 1: Index 0 (featured, span 8) + Index 1 (regular, span 4) = 12
    if (index === 0) {
      return { colSpan: "md:col-span-8", aspectRatio: "aspect-square md:aspect-[16/10]" };
    }
    if (index === 1) {
      return { colSpan: "md:col-span-4", aspectRatio: "aspect-[4/5]" };
    }
    // Row 2: Index 2 (regular, span 4) + Index 3 (regular, span 4) + Index 4 (featured, span 4) = 12
    if (index === 2 || index === 3 || index === 4) {
      return { colSpan: "md:col-span-4", aspectRatio: "aspect-[4/5]" };
    }
    // Row 3: Index 5 (featured, span 8) + Index 6 (regular, span 4) = 12
    if (index === 5) {
      return { colSpan: "md:col-span-8", aspectRatio: "aspect-square md:aspect-[16/10]" };
    }
    if (index === 6) {
      return { colSpan: "md:col-span-4", aspectRatio: "aspect-[4/5]" };
    }
    // Row 4: Index 7 (featured, span 8) + [Quiet Space, span 4] = 12
    if (index === 7) {
      return { colSpan: "md:col-span-8", aspectRatio: "aspect-square md:aspect-[16/10]" };
    }
    return { colSpan: "md:col-span-4", aspectRatio: "aspect-[4/5]" };
  };

  return (
    <div className="projects-page-container bg-[#000000] min-h-screen text-[#F5F5F5] selection:bg-[#7A1C1C]/40 selection:text-white pb-32 pt-0 mt-[-6rem] relative overflow-x-hidden max-w-full">
      
      {/* Google fonts style rules for Quicksand */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @import url('https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&display=swap');
        `
      }} />

      {/* Barely visible grain texture overlay using inline SVG fractal noise */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-[0.012] mix-blend-overlay">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      {/* Subtle ambient orbs for cinematic backlighting */}
      <AmbientOrbs />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-36 relative z-10 flex flex-col gap-24">
        
        {/* ==========================================
            HERO SECTION
            ========================================== */}
        <section className="flex flex-col items-start text-left max-w-4xl pt-6 md:pt-10 select-none relative">
          {/* Subtle hero glow overlay */}
          <div
            className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-[radial-gradient(circle,rgba(122,28,28,0.012)_0%,rgba(192,132,87,0.003)_50%,transparent_80%)] filter blur-2xl pointer-events-none -z-10"
            style={{ opacity: 0.03 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1
              className="text-4xl md:text-6xl font-bold tracking-tight text-[#F5F5F5] leading-[1.05] mb-8"
              style={{ fontFamily: "'Quicksand', sans-serif" }}
            >
              Projects
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-stone-400 text-lg sm:text-xl font-light leading-relaxed max-w-2xl">
              Not just code. Systems that think, pipelines that breathe, and visuals that speak.
            </p>
          </motion.div>
        </section>

        {/* ==========================================
            FILTER & SEARCH CONTROLS
            ========================================== */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-6"
        >
          <FilterBar
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </motion.section>

        {/* ==========================================
            EDITORIAL BENTO GRID
            ========================================== */}
        <section className="relative w-full">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => {
                const layout = getBentoLayoutClasses(project, idx, filteredProjects.length);
                const isFeatured = project.featured;
                const initialY = isFeatured ? 40 : 25;
                const duration = isFeatured ? 1.4 : 1.0;
                const delay = (idx % 3) * 0.08 + (isFeatured ? 0.05 : 0);

                const cardVariants = {
                  hidden: {
                    opacity: 0,
                    y: initialY,
                    filter: "blur(6px)"
                  },
                  visible: {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                    transition: {
                      duration: duration,
                      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                      delay: delay
                    }
                  },
                  exit: {
                    opacity: 0,
                    scale: 0.95,
                    y: 10,
                    filter: "blur(2px)",
                    transition: {
                      duration: 0.4,
                      ease: [0.16, 1, 0.3, 1] as [number, number, number, number]
                    }
                  }
                };

                return (
                  <motion.div
                    key={project.id}
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    exit="exit"
                    viewport={{ once: true, amount: 0.35, margin: "-120px" }}
                    className={`${layout.colSpan}`}
                  >
                    <BentoCard
                        project={project}
                        colSpan="w-full"
                        aspectRatio={layout.aspectRatio}
                        index={idx}
                      />
                  </motion.div>
                );
              })}

              {/* Append the quiet manifesto block to the bento list when displaying the default state */}
              {activeCategory === "All" && searchQuery === "" && filteredProjects.length > 0 && (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 25, filter: "blur(6px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.35, margin: "-120px" }}
                  transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  className="md:col-span-4"
                >
                  <QuietSpaceBlock />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Empty Search Result state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full py-32 text-center rounded-3xl border border-stone-900 bg-[#141414]/30 backdrop-blur-md flex flex-col items-center justify-center"
            >
              <Layers className="w-8 h-8 text-stone-600 mb-4" />
              <p className="text-stone-500 text-sm font-light tracking-wider">No matching projects found</p>
            </motion.div>
          )}
        </section>

        {/* ==========================================
            EMOTIONAL CTA SECTION
            ========================================== */}
        <section className="w-full py-16 border-t border-stone-900/60 mt-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-12 select-none">
          <div className="flex flex-col gap-2 max-w-xl">
            <h4 className="text-stone-400 text-lg font-light tracking-wide italic">
              "Selected work crafted with obsession and intention."
            </h4>
            <p className="text-stone-500 text-xs font-mono uppercase tracking-widest">
              Every interface tells a story
            </p>
          </div>

          <div className="relative group">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-3.5 bg-transparent border border-stone-800 rounded-full text-sm font-medium tracking-wide text-stone-300 hover:text-white hover:border-[#C08457] hover:bg-[#C08457]/5 transition-all duration-700 ease-out cursor-pointer shadow-lg hover:shadow-[0_0_30px_rgba(192,132,87,0.1)]"
            >
              <span>Initiate collaboration</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#C08457] group-hover:scale-125 transition-transform duration-700" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
}

// Export default with Suspense wrapper to prevent de-opt issues in build stage
export default function ProjectsContainer() {
  return (
    <Suspense fallback={
      <div className="bg-[#050505] min-h-screen flex items-center justify-center">
        <div className="w-5 h-5 rounded-full border border-zinc-800 border-t-[#7A1C1C] animate-spin" />
      </div>
    }>
      <ProjectsPageContent />
    </Suspense>
  );
}
