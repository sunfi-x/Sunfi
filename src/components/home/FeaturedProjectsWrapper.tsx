"use client";

import dynamic from "next/dynamic";

const FeaturedProjects = dynamic(
  () =>
    import("./FeaturedProjects").then((mod) => mod.FeaturedProjects),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[600px] glass rounded-2xl animate-pulse bg-white/5 flex items-center justify-center">
        <span className="text-gray-500 uppercase tracking-widest text-sm">
          Initializing 3D Scene...
        </span>
      </div>
    ),
  },
);

interface FeaturedProjectsWrapperProps {
  projectNames: string[];
}

export function FeaturedProjectsWrapper({
  projectNames,
}: FeaturedProjectsWrapperProps) {
  return <FeaturedProjects projectNames={projectNames} />;
}
