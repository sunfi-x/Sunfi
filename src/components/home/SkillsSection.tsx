"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { Skill, SkillCategoryKey } from "@/sanity/lib/types";

// ─── Icon Configuration ───────────────────────────────────────────────────────
// slug: SimpleIcons slug (verified against cdn.simpleicons.org)
// color: overrides dark icons to white so they're visible on dark backgrounds
// brand: icon's official brand hex color (used for chip hover glow)
interface IconConfig {
  slug: string;
  colorOverride?: string; // use for dark/black brand-color icons
  brand: string;          // official brand color for chip glow
  customUrl?: string;     // override with Devicon or official multi-color SVG url
}

const ICON_MAP: Record<string, IconConfig> = {
  // AI & ML
  scikitlearn:         { slug: "scikitlearn",      brand: "#F7931A" },
  pytorch:             { slug: "pytorch",           brand: "#EE4C2C" },
  googlegemini:        { slug: "googlegemini",      brand: "#4285F4" },
  openai:              { slug: "openai",            brand: "#74AA9C" },
  spacy:               { slug: "spacy",             brand: "#09A3D5" },
  keras:               { slug: "keras",             brand: "#D00000" },
  tensorflow:          { slug: "tensorflow",        brand: "#FF6F00" },
  huggingface:         { slug: "huggingface",       brand: "#FFD21E" },
  anthropic:           { slug: "anthropic",         brand: "#D4A27F" },
  // Data Science
  python:              { slug: "python",            brand: "#3776AB", customUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg" },
  mysql:               { slug: "mysql",             brand: "#4479A1" },
  postgresql:          { slug: "postgresql",        brand: "#4169E1" },
  pandas:              { slug: "pandas",            brand: "#150458", colorOverride: "a855f7" },
  numpy:               { slug: "numpy",             brand: "#4DABCF" },
  plotly:              { slug: "plotly",            brand: "#3F4F75", colorOverride: "79B8FF" },
  streamlit:           { slug: "streamlit",         brand: "#FF4B4B" },
  chartdotjs:          { slug: "chartdotjs",        brand: "#FF6384" },
  // Full-Stack
  nextdotjs:           { slug: "nextdotjs",         brand: "#ffffff", colorOverride: "ffffff" },
  react:               { slug: "react",             brand: "#61DAFB" },
  typescript:          { slug: "typescript",        brand: "#3178C6" },
  tailwindcss:         { slug: "tailwindcss",       brand: "#06B6D4" },
  framer:              { slug: "framer",            brand: "#0055FF" },
  vite:                { slug: "vite",              brand: "#646CFF" },
  javascript:          { slug: "javascript",        brand: "#F7DF1E", customUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" },
  // Backend
  fastapi:             { slug: "fastapi",           brand: "#009688" },
  pydantic:            { slug: "pydantic",          brand: "#E92063" },
  sqlalchemy:          { slug: "sqlalchemy",        brand: "#D71F00" },
  swagger:             { slug: "swagger",           brand: "#85EA2D" },
  n8n:                 { slug: "n8n",               brand: "#EA5A47" },
  go:                  { slug: "go",                brand: "#00ADD8", customUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" },
  // Cloud & MLOps
  git:                 { slug: "git",               brand: "#F05032" },
  github:              { slug: "github",            brand: "#ffffff", colorOverride: "ffffff" },
  docker:              { slug: "docker",            brand: "#2496ED" },
  sanity:              { slug: "sanity",            brand: "#F03E2F" },
  supabase:            { slug: "supabase",          brand: "#3ECF8E" },
  vercel:              { slug: "vercel",            brand: "#ffffff", colorOverride: "ffffff" },
};

function getIconUrl(slug: string): string {
  const config = ICON_MAP[slug];
  if (!config) return `https://cdn.simpleicons.org/${slug}`;
  if (config.customUrl) return config.customUrl;
  if (config.colorOverride) {
    return `https://cdn.simpleicons.org/${config.slug}/${config.colorOverride}`;
  }
  return `https://cdn.simpleicons.org/${config.slug}`;
}

function getBrand(slug?: string, hexColor?: string): string {
  if (hexColor) return hexColor;
  if (slug && ICON_MAP[slug]) return ICON_MAP[slug].brand;
  if (slug === "seaborn") return "#4C72B0";
  return "#6366f1";
}

// ─── Custom SVG Icons (for tools not in SimpleIcons or needing gradients) ──
const CUSTOM_SVGS: Record<string, React.ReactNode> = {
  seaborn: (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <rect x="2" y="14" width="4" height="8" rx="1" fill="#4C72B0" opacity="0.9"/>
      <rect x="7" y="9"  width="4" height="13" rx="1" fill="#4C72B0"/>
      <rect x="12" y="5" width="4" height="17" rx="1" fill="#4C72B0" opacity="0.8"/>
      <rect x="17" y="10" width="4" height="12" rx="1" fill="#4C72B0" opacity="0.7"/>
      <line x1="2" y1="3" x2="22" y2="3" stroke="#4C72B0" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  sanity: (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5">
      <defs>
        <linearGradient id="sanity-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="20%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f03e2f" />
        </linearGradient>
      </defs>
      <path fill="url(#sanity-grad)" d="M16.59 13.91c-.02-.15-.05-.3-.08-.46-1.57-5.06-8.32-6.52-10.82-6.52-4.04 0-7.8 1.4-8.85 4.54l3.1 1.05c.87-1.12 3.12-1.8 4.75-1.8 2.05 0 3.3.4 3.4 1.34v.05c.02.16-.62.53-2.1.88l-3.23.82c-4.1.95-6.62 3-6.62 6.64 0 4.12 3.7 6.3 8.35 6.3 5.4 0 9.85-2.26 10.7-6.2.02-.15.05-.3.08-.45 1.57-5.07 8.32-6.52 10.82-6.52 4.04 0 7.8-1.4 8.85-4.54l-3.1-1.05c-.87 1.12-3.12 1.8-4.75 1.8-2.05 0-3.3-.4-3.4-1.34v-.05c-.02-.16.62-.53 2.1-.88l3.23-.82c4.1-.95 6.62-3 6.62-6.64 0-4.12-3.7-6.3-8.35-6.3-5.4 0-9.85 2.26-10.7 6.2Z"/>
    </svg>
  ),
};

// ─── Category Metadata ────────────────────────────────────────────────────────
const CATEGORIES: {
  key: SkillCategoryKey;
  label: string;
  emoji: string;
  accent: string;
}[] = [
  { key: "ai_ml",        label: "AI & Machine Learning",    emoji: "🤖", accent: "#7c3aed" },
  { key: "data_science", label: "Data Science & Analytics", emoji: "📊", accent: "#2563eb" },
  { key: "fullstack",    label: "Full-Stack Development",   emoji: "🌐", accent: "#0891b2" },
  { key: "backend",      label: "Backend & Engineering",    emoji: "⚙️",  accent: "#16a34a" },
  { key: "devops",       label: "Cloud & MLOps",            emoji: "☁️",  accent: "#ea580c" },
];

// ─── Static Skills (all verified slugs) ──────────────────────────────────────
const STATIC_SKILLS: Skill[] = [
  // AI & ML
  { _id: "s1",  title: "Machine Learning",     category: "ai_ml",        percentage: 88, iconSlug: "scikitlearn"  },
  { _id: "s2",  title: "Deep Learning",        category: "ai_ml",        percentage: 82, iconSlug: "pytorch"      },
  { _id: "s3",  title: "Gemini AI",            category: "ai_ml",        percentage: 80, iconSlug: "googlegemini" },
  { _id: "s4",  title: "LLMs",                 category: "ai_ml",        percentage: 78, iconSlug: "openai"       },
  { _id: "s5",  title: "NLP",                  category: "ai_ml",        percentage: 75, iconSlug: "spacy"        },
  { _id: "s6",  title: "Time Series Analysis", category: "ai_ml",        percentage: 76, iconSlug: "keras"        },
  { _id: "s7",  title: "AI Engineering",       category: "ai_ml",        percentage: 83, iconSlug: "anthropic"    },
  // Data Science
  { _id: "s8",  title: "Python",               category: "data_science",  percentage: 95, iconSlug: "python"       },
  { _id: "s33", title: "SQL / MySQL",          category: "data_science",  percentage: 90, iconSlug: "mysql"        },
  { _id: "s34", title: "PostgreSQL",           category: "data_science",  percentage: 82, iconSlug: "postgresql"   },
  { _id: "s10", title: "Pandas",               category: "data_science",  percentage: 92, iconSlug: "pandas"       },
  { _id: "s11", title: "NumPy",                category: "data_science",  percentage: 88, iconSlug: "numpy"        },
  { _id: "s35", title: "Seaborn",              category: "data_science",  percentage: 85, iconSlug: "seaborn"      },
  { _id: "s12", title: "Plotly",               category: "data_science",  percentage: 80, iconSlug: "plotly"       },
  { _id: "s13", title: "Streamlit",            category: "data_science",  percentage: 82, iconSlug: "streamlit"    },
  { _id: "s14", title: "Data Visualization",   category: "data_science",  percentage: 85, iconSlug: "chartdotjs"   },
  { _id: "s36", title: "Web Scraping",         category: "data_science",  percentage: 83, iconSlug: "python"       },
  // Full-Stack
  { _id: "s15", title: "Next.js 15",           category: "fullstack",     percentage: 88, iconSlug: "nextdotjs"    },
  { _id: "s16", title: "React",                category: "fullstack",     percentage: 90, iconSlug: "react"        },
  { _id: "s9",  title: "JavaScript",           category: "fullstack",     percentage: 80, iconSlug: "javascript"   },
  { _id: "s17", title: "TypeScript",           category: "fullstack",     percentage: 82, iconSlug: "typescript"   },
  { _id: "s18", title: "Tailwind CSS",         category: "fullstack",     percentage: 93, iconSlug: "tailwindcss"  },
  { _id: "s19", title: "Framer Motion",        category: "fullstack",     percentage: 78, iconSlug: "framer"       },
  { _id: "s20", title: "Vite",                 category: "fullstack",     percentage: 75, iconSlug: "vite"         },
  // Backend
  { _id: "s21", title: "FastAPI",              category: "backend",       percentage: 88, iconSlug: "fastapi"      },
  { _id: "s37", title: "Fiber",                category: "backend",       percentage: 76, iconSlug: "go"           },
  { _id: "s22", title: "Pydantic",             category: "backend",       percentage: 82, iconSlug: "pydantic"     },
  { _id: "s23", title: "SQLAlchemy",           category: "backend",       percentage: 80, iconSlug: "sqlalchemy"   },
  { _id: "s24", title: "REST API",             category: "backend",       percentage: 88, iconSlug: "swagger"      },
  { _id: "s25", title: "Uvicorn",              category: "backend",       percentage: 75, iconSlug: undefined       },
  { _id: "s26", title: "Automation (n8n)",     category: "backend",       percentage: 78, iconSlug: "n8n"          },
  // Cloud & MLOps
  { _id: "s27", title: "Git",                  category: "devops",        percentage: 93, iconSlug: "git"          },
  { _id: "s28", title: "GitHub",               category: "devops",        percentage: 92, iconSlug: "github"       },
  { _id: "s29", title: "Docker",               category: "devops",        percentage: 78, iconSlug: "docker"       },
  { _id: "s30", title: "Sanity.io",            category: "devops",        percentage: 85, iconSlug: "sanity"       },
  { _id: "s31", title: "Supabase",             category: "devops",        percentage: 80, iconSlug: "supabase"     },
  { _id: "s32", title: "Vercel",               category: "devops",        percentage: 90, iconSlug: "vercel"       },
];

// ─── Skill Orb ───────────────────────────────────────────────────────────────
function SkillOrb({ skill, category }: { skill: Skill; category: (typeof CATEGORIES)[0] }) {
  const [hovered, setHovered] = useState(false);
  const [iconErrored, setIconErrored] = useState(false);
  const brand = getBrand(skill.iconSlug, skill.hexColor);
  const initials = skill.title.split(/[\s/().]+/).map(w => w[0]).join("").toUpperCase().slice(0, 2);

  const customSvg = skill.iconSlug ? CUSTOM_SVGS[skill.iconSlug] : null;
  const showCustom = !!customSvg;
  const showInitials = !skill.iconSlug || (iconErrored && !showCustom);

  return (
    <div
      className="flex flex-col items-center gap-1.5 cursor-pointer select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Orb Container */}
      <div className="relative w-[76px] h-[76px] flex items-center justify-center">
        {/* SVG Progress Ring */}
        <svg
          className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
          viewBox="0 0 100 100"
        >
          <circle
            cx="50"
            cy="50"
            r="42"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth="3.5"
            fill="transparent"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            stroke={category.accent}
            strokeWidth="3.5"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray="263.89"
            initial={{ strokeDashoffset: 263.89 }}
            animate={{ strokeDashoffset: hovered ? 263.89 * (1 - skill.percentage / 100) : 263.89 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{
              filter: hovered ? `drop-shadow(0 0 6px ${category.accent})` : "none",
            }}
          />
        </svg>

        {/* Inner Orb */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-[62px] h-[62px] rounded-full flex items-center justify-center relative overflow-hidden transition-all duration-500"
          style={{
            background: hovered
              ? `radial-gradient(circle at center, ${category.accent}15 0%, rgba(5,5,8,0.85) 100%)`
              : "radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, rgba(5,5,8,0.4) 100%)",
            border: `1px solid ${hovered ? `${category.accent}50` : "rgba(255,255,255,0.08)"}`,
            boxShadow: hovered
              ? `0 0 20px ${category.accent}20, inset 0 0 10px ${category.accent}15`
              : "none",
          }}
        >
          <div className="relative w-full h-full rounded-full flex items-center justify-center">
            <AnimatePresence mode="wait">
              {!hovered ? (
                <motion.div
                  key="icon"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-8 h-8 flex items-center justify-center flex-shrink-0"
                >
                  {showCustom ? (
                    customSvg
                  ) : showInitials ? (
                    <span className="text-[11px] font-bold tracking-wider" style={{ color: brand }}>
                      {initials}
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={getIconUrl(skill.iconSlug!)}
                      alt={skill.title}
                      className="w-8 h-8 object-contain"
                      loading="lazy"
                      onError={() => setIconErrored(true)}
                    />
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="percentage"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-black/65 rounded-full z-10"
                >
                  <span className="text-[13px] md:text-sm font-extrabold text-white font-mono">
                    {skill.percentage}%
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      {/* Skill Title */}
      <span
        className="text-[10px] md:text-[11px] font-medium tracking-wide text-center max-w-[84px] md:max-w-[92px] transition-colors duration-300"
        style={{ color: hovered ? "#ffffff" : "rgba(255,255,255,0.45)" }}
      >
        {skill.title}
      </span>
    </div>
  );
}

// ─── Category Row ─────────────────────────────────────────────────────────────
function CategoryRow({
  category,
  skills,
  rowIndex,
}: {
  category: (typeof CATEGORIES)[0];
  skills: Skill[];
  rowIndex: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: rowIndex * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col gap-1"
    >
      {/* Category header */}
      <div className="flex items-center gap-2">
        <div
          className="w-5 h-5 rounded-md flex items-center justify-center text-[11px] flex-shrink-0"
          style={{ background: `${category.accent}15`, border: `1px solid ${category.accent}25` }}
        >
          {category.emoji}
        </div>
        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45">
          {category.label}
        </span>
        <div className="flex-1 h-[1px]" style={{ background: `linear-gradient(90deg, ${category.accent}25, transparent)` }} />
        <span className="text-[9px] text-white/25 tabular-nums">{skills.length}</span>
      </div>

      {/* Orb container */}
      <div className="flex flex-wrap gap-x-4 gap-y-3 justify-center mt-1.5">
        {skills.map((skill) => (
          <SkillOrb key={skill._id} skill={skill} category={category} />
        ))}
        {skills.length === 0 && (
          <span className="text-xs text-white/20 italic w-full text-center">No skills yet.</span>
        )}
      </div>
    </motion.div>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
interface SkillsSectionProps {
  skills?: Skill[];
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  const displaySkills = skills && skills.length > 0 ? skills : STATIC_SKILLS;
  const total = displaySkills.length;

  const grouped = CATEGORIES.reduce(
    (acc, cat) => {
      acc[cat.key] = displaySkills.filter((s) => s.category === cat.key);
      return acc;
    },
    {} as Record<SkillCategoryKey, Skill[]>,
  );

  return (
    <section id="skills" className="relative py-7 md:py-9 bg-[#000000] overflow-hidden">
      <div className="container mx-auto px-2 md:px-4 max-w-7xl relative z-10">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <div className="flex items-center gap-3 mb-1">
            <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              ⚡ Skills &amp; Expertise
            </h2>
            <span className="text-xs text-white/30 font-medium">{total}+ technologies</span>
          </div>
          <p className="text-xs text-gray-500 max-w-lg">
            A blend of skills powering my work in AI, data, and development.
          </p>
          {/* Bottom divider */}
          <div className="mt-4 h-[1px] w-full bg-white/5" />
        </motion.div>

        {/* Category Rows */}
        <div className="flex flex-col gap-3">
          {CATEGORIES.map((cat, i) => (
            <CategoryRow
              key={cat.key}
              category={cat}
              skills={grouped[cat.key] ?? []}
              rowIndex={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
