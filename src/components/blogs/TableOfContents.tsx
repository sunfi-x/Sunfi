"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Link as LinkIcon, Check } from "lucide-react";

interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  headings: HeadingItem[];
  activeId: string;
  readTime?: string;
}

export function TableOfContents({ headings, activeId, readTime }: TableOfContentsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 100; // Offset for sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="flex flex-col gap-6 text-sm">
      <div>
        <h3 className="text-[11px] font-bold tracking-widest text-[#555555] uppercase mb-4">
          On This Page
        </h3>
        
        {headings.length === 0 ? (
          <p className="text-[#555555] italic">No headings found.</p>
        ) : (
          <ul className="flex flex-col gap-2.5 border-l border-[#1a1a1a]">
            {headings.map((heading) => {
              const isActive = activeId === heading.id;
              return (
                <li
                  key={heading.id}
                  className={`transition-all duration-200 ease-in-out ${
                    heading.level === 3 ? "pl-4" : ""
                  }`}
                  style={{
                    marginLeft: "-1px", // overlap the border
                  }}
                >
                  <a
                    href={`#${heading.id}`}
                    onClick={(e) => handleScrollTo(e, heading.id)}
                    className={`block pl-3 py-0.5 border-l-2 text-[13px] leading-snug transition-all duration-200 ease-in-out hover:text-white ${
                      isActive
                        ? "text-[#FF003C] border-[#FF003C] font-medium"
                        : "text-[#555555] border-transparent"
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Bottom of TOC */}
      <div className="pt-5 border-t border-[#1a1a1a] flex flex-col gap-4">
        {readTime && (
          <div className="text-xs text-[#a0a0a0] font-medium flex items-center gap-2">
            <span>⏱️</span>
            <span>{readTime}</span>
          </div>
        )}
        
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-[13px] text-[#555555] hover:text-white transition-colors duration-200 text-left w-fit cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-500">Link Copied!</span>
            </>
          ) : (
            <>
              <LinkIcon className="w-3.5 h-3.5" />
              <span>Copy link</span>
            </>
          )}
        </button>

        <Link
          href="/blogs"
          className="flex items-center gap-1.5 text-[13px] text-[#555555] hover:text-[#FF003C] transition-colors duration-200 w-fit"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Writing</span>
        </Link>
      </div>
    </nav>
  );
}
