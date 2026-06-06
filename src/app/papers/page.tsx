import { Book, ExternalLink, Calendar, Library } from "lucide-react";
import { fetchAllPapers } from "@/sanity/lib/fetchers";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Academic Publications | Khondoker Sazzad Sunfi",
  description:
    "Peer-reviewed research papers, journal articles, and conference proceedings focusing on applied machine learning and data infrastructure.",
};

export default async function PapersPage() {
  const papers = await fetchAllPapers();

  return (
    <div className="container mx-auto px-4 max-w-5xl py-12">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight flex items-center gap-4">
          <Book className="w-10 h-10 text-[#D90429]" />
          Academic <span className="text-[#D90429]">Publications</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-3xl">
          A collection of my peer-reviewed research papers, journal articles,
          and conference proceedings focusing on applied machine learning and
          data infrastructure.
        </p>
      </div>

      {papers.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No publications yet. Check back soon.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {papers.map((paper, index) => (
            <div key={paper._id} className="relative pl-8 md:pl-0">
              {/* Timeline line — mobile */}
              <div className="absolute left-0 top-2 bottom-0 w-[2px] bg-gray-800 md:hidden" />
              <div className="absolute left-[-5px] top-2 w-3 h-3 rounded-full bg-[#D90429] shadow-[0_0_10px_rgba(255,0,60,0.5)] md:hidden" />

              <div className="flex flex-col md:flex-row gap-6 md:gap-12">
                {/* Year column — desktop */}
                <div className="hidden md:flex flex-col items-end w-32 shrink-0 pt-2 relative">
                  <span className="text-2xl font-bold text-white">
                    {paper.year}
                  </span>
                  <div className="absolute right-[-24px] top-4 w-3 h-3 rounded-full bg-[#D90429] shadow-[0_0_10px_rgba(255,0,60,0.5)] z-10" />
                </div>

                {/* Central timeline line — desktop */}
                {index < papers.length - 1 && (
                  <div className="hidden md:block absolute left-[128px] top-0 bottom-[-48px] w-[2px] bg-gray-800" />
                )}

                {/* Content */}
                <div className="glass p-8 rounded-2xl flex-1 hover:border-[rgba(255,0,60,0.3)] hover:shadow-[0_0_30px_rgba(255,0,60,0.1)] transition-all">
                  <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 leading-tight">
                    {paper.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 font-medium mb-6">
                    {paper.conference && (
                      <div className="flex items-center gap-2 text-[#D90429]">
                        <Library className="w-4 h-4" />
                        {paper.conference}
                      </div>
                    )}
                    {paper.year && (
                      <div className="md:hidden flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {paper.year}
                      </div>
                    )}
                  </div>

                  {paper.abstract && (
                    <div className="mb-8">
                      <h3 className="text-sm font-bold text-gray-300 uppercase tracking-widest mb-2 border-b border-gray-800 pb-2 inline-block">
                        Abstract
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {paper.abstract}
                      </p>
                    </div>
                  )}

                  {paper.doiLink && (
                    <a
                      href={paper.doiLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/5 border border-white/10 text-white text-sm font-medium rounded-lg hover:bg-[#D90429] hover:border-[#D90429] transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View DOI / Paper
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
