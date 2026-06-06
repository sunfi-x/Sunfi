"use client";

import Link from "next/link";
import { BookOpen, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import type { Blog } from "@/sanity/lib/types";

interface BlogsPreviewProps {
  blogs: Blog[];
}

export function BlogsPreview({ blogs }: BlogsPreviewProps) {
  return (
    <section className="py-20 bg-black/30 border-t border-[rgba(255,255,255,0.05)]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
              <BookOpen className="w-8 h-8 text-[#D90429]" />
              Latest <span className="text-[#D90429]">Insights</span>
            </h2>
            <p className="text-gray-400 max-w-xl">
              Thoughts, tutorials, and research on machine learning, system
              design, and the future of AI.
            </p>
          </div>
          <div className="flex gap-4 mt-6 md:mt-0">
            <Link
              href="/blogs"
              className="text-white hover:text-[#D90429] transition-colors text-sm font-medium"
            >
              All Blogs
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              href="/papers"
              className="text-white hover:text-[#D90429] transition-colors text-sm font-medium"
            >
              All Papers
            </Link>
          </div>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No posts yet. Check back soon.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogs.map((post) => (
              <Link
                href={`/blogs/${post.slug}`}
                key={post._id}
                className="glass p-6 rounded-xl hover:shadow-[0_0_20px_rgba(255,0,60,0.15)] transition-all group flex flex-col h-full"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2 py-1 bg-white/5 rounded text-xs text-[#D90429] font-medium border border-[#D90429]/20">
                    Blog
                  </span>
                  {post.publishedAt && (
                    <span className="text-xs text-gray-500">
                      {format(new Date(post.publishedAt), "MMM d, yyyy")}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#D90429] transition-colors">
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="text-gray-400 text-sm flex-1">{post.excerpt}</p>
                )}
                <div className="mt-6 flex items-center text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                  Read article{" "}
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
