"use client";

import { useEffect, useState } from "react";
import { ReadingProgress } from "./ReadingProgress";
import { TableOfContents } from "./TableOfContents";
import { MobileTOCDrawer } from "./MobileTOCDrawer";

interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

interface BlogPageClientProps {
  headings: HeadingItem[];
  readTime?: string;
  children: React.ReactNode;
}

export function BlogPageClient({ headings, readTime, children }: BlogPageClientProps) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (headings.length === 0) return;

    // Grab elements from the DOM
    const headingElements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        // Filter elements that are intersecting
        const visibleEntries = entries.filter((entry) => entry.isIntersecting);
        
        if (visibleEntries.length > 0) {
          // Sort by their position from top of viewport
          const sorted = visibleEntries.sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
          
          // Select the one closest to the top of viewport trigger line
          setActiveId(sorted[0].target.id);
        }
      },
      {
        rootMargin: "-100px 0px -60% 0px", // focus area: top 100px to middle of screen
        threshold: 0.1,
      }
    );

    headingElements.forEach((el) => observer.observe(el));

    // Fallback: If scrolled close to top, highlight first heading
    const handleScrollFallback = () => {
      if (window.scrollY < 200 && headings.length > 0) {
        setActiveId(headings[0].id);
      }
    };
    window.addEventListener("scroll", handleScrollFallback, { passive: true });

    return () => {
      headingElements.forEach((el) => observer.unobserve(el));
      window.removeEventListener("scroll", handleScrollFallback);
    };
  }, [headings]);

  return (
    <>
      {/* 1. Progress Bar */}
      <ReadingProgress />

      {/* 2. Main Page Layout (Split Panel) */}
      <div className="container mx-auto px-4 max-w-7xl py-12 md:py-16 relative">
        <div className="flex flex-col lg:flex-row gap-12 items-start justify-center">
          
          {/* Left Panel: Table of Contents Sidebar */}
          <aside className="hidden lg:block w-[260px] shrink-0 sticky top-28 max-h-[calc(100vh-160px)] overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-gray-800 scrollbar-track-transparent">
            <TableOfContents
              headings={headings}
              activeId={activeId}
              readTime={readTime}
            />
          </aside>

          {/* Right Panel: Content Area */}
          <main className="flex-1 max-w-[720px] w-full min-w-0">
            {children}
          </main>

        </div>
      </div>

      {/* 3. Floating Mobile Contents Button / Drawer */}
      <MobileTOCDrawer
        headings={headings}
        activeId={activeId}
        readTime={readTime}
      />
    </>
  );
}
