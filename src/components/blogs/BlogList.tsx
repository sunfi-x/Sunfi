// src/components/blogs/BlogList.tsx
"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { format } from "date-fns";
import { Search, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Blog } from "@/sanity/lib/types";
import { urlFor } from "@/sanity/lib/image";

export function BlogList({ blogs }: { blogs: Blog[] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "pinned" | "workshops">("all");

  // Compute filtered list based on search and filter
  const filteredBlogs = useMemo(() => {
    return blogs
      .filter((blog) => {
        // filter tabs logic
        if (filter === "pinned" && !(blog.tags?.some((t) => t.toLowerCase() === "pinned"))) return false;
        if (
          filter === "workshops" &&
          !blog.tags?.some((t) => t.toLowerCase().includes("workshop"))
        )
          return false;
        return true;
      })
      .filter((blog) => {
        const q = searchQuery.toLowerCase();
        return (
          blog.title.toLowerCase().includes(q) ||
          blog.excerpt?.toLowerCase().includes(q) ||
          blog.tags?.some((tag) => tag.toLowerCase().includes(q))
        );
      });
  }, [blogs, searchQuery, filter]);

  // Counts for the filter tabs
  const counts = useMemo(() => {
    const pinned = blogs.filter((b) => b.tags?.some((t) => t.toLowerCase() === "pinned")).length;
    const workshops = blogs.filter((b) => b.tags?.some((t) => t.toLowerCase().includes("workshop"))).length;
    return { all: blogs.length, pinned, workshops };
  }, [blogs]);

  return (
    <div className="space-y-8">
      {/* Search & filter bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#444444]" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-[#141414] border border-[#1e1e1e] rounded-lg text-[#ffffff] placeholder-[#444444] focus:outline-none focus:border-[#ffffff] focus:ring-2 focus:ring-[#ffffff]/30 transition-colors"
          />
        </div>
        {/* Filter tabs */}
        <div className="flex gap-2">
          {([
            { key: "all", label: "All", count: counts.all },
            { key: "pinned", label: "Pinned", count: counts.pinned },
            { key: "workshops", label: "Workshops", count: counts.workshops },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-4 py-1 rounded-full text-sm font-medium transition-colors ${filter === tab.key ? "bg-[#ffffff] text-[#000000]" : "bg-[#0d0d0d] text-[#444444] border border-[#1e1e1e]"}`}
            >
              {tab.label} {tab.count > 0 && `(${tab.count})`}
            </button>
          ))}
        </div>
      </div>

      {/* Blog cards */}
      <AnimatePresence mode="popLayout">
        {filteredBlogs.map((blog, i) => {
          const imageUrl = blog.mainImage
            ? (typeof blog.mainImage === "string"
              ? blog.mainImage
              : urlFor(blog.mainImage).width(400).height(250).fit("crop").url())
            : null;

          return (
            <motion.div
              layout
              key={blog._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
              className="group border-b border-[#1e1e1e] pb-8"
            >
              <Link href={`/blogs/${blog.slug}`} className="flex flex-col md:flex-row md:justify-between gap-6">
                {/* Left side – text */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#555555] mb-3 select-none">
                    {blog.publishedAt && (
                      <span className="font-mono tracking-wider">{format(new Date(blog.publishedAt), "yyyy.MM.dd")}</span>
                    )}
                    {blog.readTime && (
                      <>
                        <span className="text-[#333333] select-none">•</span>
                        <span className="text-gray-400 font-medium">{blog.readTime}</span>
                      </>
                    )}
                    {blog.tags?.some((t) => t.toLowerCase() === "pinned") && (
                      <>
                        <span className="text-[#333333] select-none">•</span>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase bg-[#FF003C]/10 border border-[#FF003C]/20 text-[#FF003C] select-none">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF003C] animate-pulse" />
                          PINNED
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="text-2xl font-bold text-white group-hover:text-[#FF003C] transition-colors duration-200 mb-2">
                    {blog.title}
                  </h2>
                  {blog.excerpt && (
                    <p className="text-[#888888] text-sm md:text-base leading-relaxed line-clamp-2 mb-4 group-hover:text-gray-300 transition-colors duration-300">
                      {blog.excerpt}
                    </p>
                  )}
                  {blog.tags && blog.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {blog.tags
                        .filter((tag) => tag.toLowerCase() !== "pinned")
                        .map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-[#0a0a0a] border border-[#141414] rounded text-[11px] font-mono text-gray-500 group-hover:text-gray-400 group-hover:border-[#1a1a1a] transition-all"
                          >
                            #{tag}
                          </span>
                        ))}
                    </div>
                  )}
                  <div className="mt-2 text-xs font-bold uppercase tracking-wider text-[#888888] group-hover:text-[#FF003C] transition-colors flex items-center">
                    Read full article
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </div>
                {/* Right side – thumbnail */}
                <div className="w-full md:w-48 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-[#0d0d0d] flex items-center justify-center border border-[#161616] group-hover:border-[#FF003C]/20 transition-all duration-300 relative">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt={blog.title}
                      className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-90"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#050505] to-[#120508] flex flex-col justify-between p-4 relative overflow-hidden">
                      <div className="absolute -right-8 -bottom-8 w-20 h-20 rounded-full bg-[#FF003C]/5 blur-lg group-hover:bg-[#FF003C]/10 transition-all duration-500" />
                      <div className="flex justify-between items-start z-10">
                        <span className="text-[9px] font-mono tracking-widest text-[#FF003C]/80 uppercase font-semibold">// INSIGHT</span>
                        <svg className="w-3.5 h-3.5 text-gray-700 group-hover:text-[#FF003C]/60 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                      </div>
                      <div className="z-10 mt-auto">
                        <p className="text-[10px] font-medium text-gray-600 line-clamp-2 leading-snug group-hover:text-gray-400 transition-colors">
                          {blog.title}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </Link>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {filteredBlogs.length === 0 && (
        <p className="text-center py-12 text-[#444444] text-lg">
          {searchQuery ? `No articles found for "${searchQuery}"` : "No articles available."}
        </p>
      )}
    </div>
  );
}
