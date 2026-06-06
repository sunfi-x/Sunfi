import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Clock, Pin, ChevronLeft, ChevronRight } from "lucide-react";
import { format } from "date-fns";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { fetchBlogBySlug, fetchAllBlogSlugs, fetchAllBlogs, fetchProfile } from "@/sanity/lib/fetchers";
import { urlFor } from "@/sanity/lib/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BlogPageClient } from "@/components/blogs/BlogPageClient";
import { PreBlock } from "@/components/blogs/PreBlock";
import { BlogShare } from "@/components/blogs/BlogShare";

export const revalidate = 60;

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const slugs = await fetchAllBlogSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | Sunfi Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      ...(post.mainImage
        ? { images: [{ url: urlFor(post.mainImage).width(1200).url() }] }
        : {}),
    },
  };
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function slugify(text: string): string {
  if (!text) return "heading";
  
  // Try clean ASCII slug first
  let slug = text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // remove non-word/space/dash
    .replace(/[\s_-]+/g, "-")  // collapse spaces/dashes
    .replace(/^-+|-+$/g, ""); // trim dashes
    
  // If slug is empty or contains non-ASCII characters, generate a hash-based slug
  if (!slug || /[^\x00-\x7F]/.test(text)) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      hash = (hash << 5) - hash + text.charCodeAt(i);
      hash |= 0;
    }
    const hashStr = Math.abs(hash).toString(36);
    slug = slug ? `${slug}-${hashStr}` : `u-${hashStr}`;
  }
  
  return slug;
}

function extractText(node: any): string {
  if (!node) return "";
  if (typeof node === "string") return node;
  if (typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (typeof node === "object") {
    if (node.props?.children) return extractText(node.props.children);
    if (node.text) return node.text;
    if (node.props?.text) return node.props.text;
  }
  return "";
}

// ─── Portable Text components (redesigned split-panel ready) ───────────────────

const ptComponents: PortableTextComponents = {
  types: {
    code: ({ value }) => (
      <PreBlock
        code={value.code}
        language={value.language}
        filename={value.filename}
      />
    ),
    image: ({ value }) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="my-10 rounded-xl overflow-hidden border border-[#1a1a1a]">
          <Image
            src={urlFor(value).width(900).url()}
            alt={value.alt || "Blog image"}
            width={900}
            height={500}
            className="w-full h-auto border-b border-[#1a1a1a]"
          />
          {value.caption && (
            <figcaption className="text-sm text-gray-500 text-center py-3 italic bg-[#0b0b0b]">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => {
      const text = extractText(children);
      const id = slugify(text);
      return (
        <h2
          id={id}
          className="text-3xl font-bold mt-12 mb-6 text-white border-l-[3px] border-[#FF003C] pl-4 scroll-mt-28"
        >
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const text = extractText(children);
      const id = slugify(text);
      return (
        <h3
          id={id}
          className="text-2xl font-bold mt-10 mb-4 text-white border-l-[2px] border-[#FF003C]/40 pl-3 scroll-mt-28"
        >
          {children}
        </h3>
      );
    },
    normal: ({ children }) => (
      <p className="text-gray-300 leading-relaxed mb-6 text-[16px] md:text-[17px]">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-[3px] border-[#FF003C] pl-6 py-4 my-8 italic text-gray-400 bg-[#111111]/40 border-r border-t border-b border-[#1a1a1a]/50 rounded-r-lg">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-none pl-5 my-6 space-y-3">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-5 my-6 space-y-3 text-gray-300 text-[16px] md:text-[17px]">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="relative text-gray-300 text-[16px] md:text-[17px] pl-5 before:content-['•'] before:absolute before:left-0 before:text-[#FF003C] before:font-bold">
        {children}
      </li>
    ),
    number: ({ children }) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-white">{children}</strong>
    ),
    em: ({ children }) => <em className="italic text-gray-200">{children}</em>,
    code: ({ children }) => (
      <code className="bg-[#1a0008] text-[#ff6b8a] px-1.5 py-0.5 rounded font-mono text-[14px] border border-[#ff6b8a]/10">
        {children}
      </code>
    ),
    link: ({ value, children }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#FF003C] hover:underline underline-offset-4 transition-colors duration-200"
      >
        {children}
      </a>
    ),
  },
};

// ─── Main Component ───────────────────────────────────────────────────────────

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);

  if (!post) notFound();

  // Fetch all blogs to calculate previous/next navigation
  const allBlogs = await fetchAllBlogs();
  const currentIndex = allBlogs.findIndex((b) => b.slug === slug);
  const prevPost = currentIndex !== -1 && currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;

  // Fetch profile to render the author card
  const profile = await fetchProfile();

  // Parse headings server-side for the TOC
  const headings: { id: string; text: string; level: 2 | 3 }[] = [];
  if (post.body && Array.isArray(post.body)) {
    post.body.forEach((block: any) => {
      if (block._type === "block" && (block.style === "h2" || block.style === "h3")) {
        const text = block.children?.map((c: any) => c.text).join("") || "";
        if (text.trim()) {
          headings.push({
            id: slugify(text),
            text,
            level: block.style === "h2" ? 2 : 3,
          });
        }
      }
    });
  }

  // Deterministic view count generator
  const charCodeSum = post.title.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const mockViews = (charCodeSum % 140) + 60; // yields 60-200 views

  const isPinned = (post as any).isPinned || post.tags?.includes("pinned") || false;

  return (
    <BlogPageClient headings={headings} readTime={post.readTime}>
      {/* Article Header */}
      <header className="mb-8 font-sans">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#555555] mb-6 select-none">
          <Link href="/" className="hover:text-white transition-colors duration-200">
            Home
          </Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-white transition-colors duration-200">
            Writing
          </Link>
          <span>/</span>
          <span className="text-white truncate max-w-[200px] md:max-w-[300px]">
            {post.title}
          </span>
        </div>

        {/* Tags Row */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-[#111111] rounded-full text-xs text-[#a0a0a0] font-medium border border-[#1a1a1a] hover:border-[#FF003C]/40 hover:text-white transition-all duration-200 select-none"
              >
                {tag}
              </span>
            ))}
            
            {/* Pinned Badge */}
            {isPinned && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-green-500/10 border border-green-500/20 text-green-500 rounded-full text-xs font-semibold select-none">
                <Pin className="w-3.5 h-3.5 fill-current" />
                Pinned
              </span>
            )}
          </div>
        )}

        {/* Date + Views Counter */}
        <div className="flex items-center gap-3 text-xs text-[#555555] font-semibold tracking-wider uppercase mb-6 select-none">
          {post.publishedAt && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{format(new Date(post.publishedAt), "MMM d, yyyy")}</span>
            </div>
          )}
          <span>•</span>
          <div>
            <span>{mockViews} views</span>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-4">
          {post.title}
        </h1>

        {/* Excerpt */}
        {post.excerpt && (
          <p className="text-lg md:text-xl text-gray-400 leading-relaxed font-medium mb-6">
            {post.excerpt}
          </p>
        )}

        {/* Divider */}
        <div className="border-t border-[#1a1a1a] my-8" />
      </header>

      {/* Main Cover Image */}
      {post.mainImage?.asset?._ref && (
        <div className="w-full rounded-xl overflow-hidden relative border border-[#1a1a1a] mb-12 select-none">
          <Image
            src={urlFor(post.mainImage).width(900).height(450).fit("crop").url()}
            alt={post.mainImage.alt || post.title}
            width={900}
            height={450}
            className="w-full h-auto object-cover"
            priority
          />
        </div>
      )}

      {/* Body Content */}
      <article className="prose prose-invert max-w-none prose-lg">
        {post.body && post.body.length > 0 ? (
          <PortableText value={post.body} components={ptComponents} />
        ) : (
          <p className="text-gray-400 text-lg text-center py-12 italic">
            Content coming soon.
          </p>
        )}
      </article>

      {/* Article Footer */}
      <footer className="mt-12 pt-8 border-t border-[#1a1a1a]">
        
        {/* Share buttons */}
        <div className="mb-8">
          <BlogShare title={post.title} />
        </div>

        {/* Tagged with */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 mb-8 select-none">
            <span className="text-xs font-semibold text-[#555555] uppercase tracking-wider">
              Tagged with:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-[#111111] rounded-lg text-xs text-[#a0a0a0] font-medium border border-[#1a1a1a]"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Author Card */}
        {profile && (
          <div className="bg-[#111111] border border-[#1a1a1a] rounded-xl p-6 flex items-center md:items-start gap-4 mb-12 select-none">
            {profile.avatar && (
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-[#1a1a1a]">
                <Image
                  src={urlFor(profile.avatar).width(96).height(96).url()}
                  alt={profile.name}
                  width={48}
                  height={48}
                  className="object-cover w-full h-full"
                />
              </div>
            )}
            <div>
              <h4 className="text-[15px] font-bold text-white leading-snug">{profile.name}</h4>
              <p className="text-[13px] text-gray-400 mt-1 leading-normal">
                {profile.bio || "Software Engineer & AI Researcher"}
              </p>
              
              {profile.socialLinks && (
                <div className="flex gap-3 mt-3.5">
                  {profile.socialLinks.map((social) => {
                    const platform = social.platform.toLowerCase();
                    const url = social.url;
                    return (
                      <a
                        key={social._key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-500 hover:text-white transition-colors duration-200"
                        title={social.platform}
                      >
                        {platform === "github" ? (
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                        ) : platform === "twitter" || platform === "x" ? (
                          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Previous / Next Article Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          {prevPost ? (
            <Link
              href={`/blogs/${prevPost.slug}`}
              className="flex flex-col p-5 bg-[#111111] border border-[#1a1a1a] rounded-xl hover:border-[#FF003C]/40 hover:shadow-[0_0_20px_rgba(255,0,60,0.08)] transition-all duration-200 group text-left"
            >
              <span className="text-[11px] font-bold text-[#555555] group-hover:text-[#FF003C] transition-colors uppercase tracking-wider flex items-center gap-1">
                <ChevronLeft className="w-3.5 h-3.5" /> Previous
              </span>
              <span className="text-white font-semibold mt-2 line-clamp-1 text-sm md:text-base">
                {prevPost.title}
              </span>
              {prevPost.publishedAt && (
                <span className="text-xs text-[#555555] font-medium mt-1">
                  {format(new Date(prevPost.publishedAt), "MMM d, yyyy")}
                </span>
              )}
            </Link>
          ) : (
            <div className="hidden md:block border border-[#1a1a1a]/30 rounded-xl p-5 border-dashed" />
          )}

          {nextPost ? (
            <Link
              href={`/blogs/${nextPost.slug}`}
              className="flex flex-col p-5 bg-[#111111] border border-[#1a1a1a] rounded-xl hover:border-[#FF003C]/40 hover:shadow-[0_0_20px_rgba(255,0,60,0.08)] transition-all duration-200 group text-right items-end"
            >
              <span className="text-[11px] font-bold text-[#555555] group-hover:text-[#FF003C] transition-colors uppercase tracking-wider flex items-center gap-1">
                Next <ChevronRight className="w-3.5 h-3.5" />
              </span>
              <span className="text-white font-semibold mt-2 line-clamp-1 text-sm md:text-base">
                {nextPost.title}
              </span>
              {nextPost.publishedAt && (
                <span className="text-xs text-[#555555] font-medium mt-1">
                  {format(new Date(nextPost.publishedAt), "MMM d, yyyy")}
                </span>
              )}
            </Link>
          ) : (
            <div className="hidden md:block border border-[#1a1a1a]/30 rounded-xl p-5 border-dashed" />
          )}
        </div>
      </footer>
    </BlogPageClient>
  );
}
