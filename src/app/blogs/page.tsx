// src/app/blogs/page.tsx
import { BlogList } from "@/components/blogs/BlogList";
import { fetchAllBlogs } from "@/sanity/lib/fetchers";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Writings & Insights | Khondoker Sazzad Sunfi",
  description:
    "Articles, postmortems, and notes on backend engineering, distributed systems, and platform work.",
};

export default async function BlogsPage() {
  const blogs = await fetchAllBlogs();

  return (
    <section className="bg-[#000000] text-[#ffffff] min-h-screen py-12">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        {/* Breadcrumb */}
        <nav className="text-[#444444] text-sm mb-2" aria-label="breadcrumb">
          <ol className="flex space-x-1">
            <li>HOME</li>
            <li>/</li>
            <li>WRITING</li>
          </ol>
        </nav>
        {/* Label */}
        <p className="text-[#ffffff] uppercase tracking-widest text-xs mb-1">
          // FIELD NOTES
        </p>
        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-4">
          Writing
        </h1>
        {/* Subtitle */}
        <p className="text-[#a0a0a0] text-lg max-w-2xl mb-8">
          Articles, postmortems, and notes on backend engineering, distributed systems, and platform work.
        </p>
        <BlogList blogs={blogs} />
      </div>
    </section>
  );
}
