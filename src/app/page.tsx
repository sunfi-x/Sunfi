import { HeroSection } from "@/components/home/HeroSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedProjectsWrapper } from "@/components/home/FeaturedProjectsWrapper";
import { BlogsPreview } from "@/components/home/BlogsPreview";
import { GitHubActivity } from "@/components/home/GitHubActivity";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { ContactCTA } from "@/components/home/ContactCTA";
import {
  fetchProfile,
  fetchFeaturedProjects,
  fetchRecentBlogs,
  fetchAllGallery,
  fetchContactInfo,
  fetchAllSkills,
} from "@/sanity/lib/fetchers";

export const revalidate = 60;

import { PageWrapper } from "@/components/home/PageWrapper";

export default async function Home() {
  const [profile, featuredProjects, recentBlogs, galleryImages, contactInfo, skills] =
    await Promise.all([
      fetchProfile(),
      fetchFeaturedProjects(),
      fetchRecentBlogs(),
      fetchAllGallery(),
      fetchContactInfo(),
      fetchAllSkills(),
    ]);

  const projectNames = featuredProjects.map((p) => p.title);

  return (
    <PageWrapper>
      <div className="flex flex-col gap-16 overflow-hidden">
        {/* 1. Self Intro — Hero */}
        <HeroSection profile={profile} />

        {/* 2. Skills & Expertise */}
        <SkillsSection skills={skills} />

        {/* 3. About Me */}
        <AboutPreview profile={profile} />

        {/* 4. Featured Work */}
        <FeaturedProjectsWrapper projectNames={projectNames} />

        {/* 5. Recent Articles */}
        <BlogsPreview blogs={recentBlogs} />

        {/* 6. GitHub Contributions */}
        <GitHubActivity />

        {/* 7. Me — Moments, Portraits & Memories */}
        <GalleryPreview images={galleryImages} />

        {/* 8. Get In Touch */}
        <ContactCTA contactInfo={contactInfo} profile={profile} />
      </div>
    </PageWrapper>
  );
}

