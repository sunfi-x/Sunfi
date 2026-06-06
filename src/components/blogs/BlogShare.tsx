"use client";

import { useState } from "react";
import { Link as LinkIcon, Check } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";

interface BlogShareProps {
  title: string;
}

export function BlogShare({ title }: BlogShareProps) {
  const [copied, setCopied] = useState(false);

  const handleShareX = () => {
    const url = encodeURIComponent(window.location.href);
    const text = encodeURIComponent(`Check out this post: ${title}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link", err);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 py-4 border-y border-[#1a1a1a]">
      <span className="text-xs font-semibold text-[#555555] uppercase tracking-wider">
        Share:
      </span>
      <button
        onClick={handleShareX}
        className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1a1a1a] border border-[#1a1a1a] hover:border-[#FF003C]/40 text-sm text-gray-300 hover:text-white transition-all duration-200 cursor-pointer"
      >
        <FaXTwitter className="w-3.5 h-3.5 text-[#FF003C]" />
        <span>Share on X</span>
      </button>
      <button
        onClick={handleCopyLink}
        className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-transparent hover:bg-[#111111] text-sm text-[#555555] hover:text-white transition-all duration-200 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-green-500" />
            <span className="text-green-500 font-medium">Copied!</span>
          </>
        ) : (
          <>
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}
