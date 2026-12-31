
"use client";

import { Suspense } from "react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/typography/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { workItems } from "@/content/projects";
import ExpandableWorkGrid from "@/components/work/ExpandableWorkGrid";

const localVideos = [
  { title: "Portfolio Video 1", src: "/videos/V1.mp4" },
  { title: "Portfolio Video 2", src: "/videos/V2.mp4" },
  { title: "Portfolio Video 3", src: "/videos/v3.mp4" },
  { title: "Portfolio Video 4", src: "/videos/V4.mp4" },
  { title: "Portfolio Video 5", src: "/videos/V5.mp4" },
  { title: "Portfolio Video 6", src: "/videos/V6.mp4" },
  { title: "Portfolio Video 7", src: "/videos/V7.mp4" },
];

function FeaturedWorkContent() {
  return (
    <section id="work" className="py-24 sm:py-28">
      <Section>
        <Reveal>
          <SectionHeading
            kicker="FEATURED WORK"
            title="Cinematic edits and voice-led storytelling."
            subtitle="Explore my selected multimedia projects and videos."
          />
        </Reveal>

        {/* Existing Facebook Videos */}
        <div className="mt-12">
          <ExpandableWorkGrid
            items={workItems.filter(
             (item) => !["work-3", "work-4", "reel-1"].includes(item.id)
           )}
          />
        </div>

        {/* New Uploaded MP4 Videos */}
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {localVideos.map((video) => (
            <Reveal key={video.src}>
              <div className="group relative overflow-hidden rounded-2xl border border-stroke/50 bg-surface/20 backdrop-blur-sm">
                <div className="relative aspect-[9/16] overflow-hidden bg-black">
                  <video
                    src={video.src}
                    controls
                    playsInline
                    preload="metadata"
                    aria-label={video.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="p-4">
                  <h3 className="font-display text-lg leading-tight text-foreground">
                    {video.title}
                  </h3>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </section>
  );
}

export default function FeaturedWorkSection() {
  return (
    <Suspense fallback={<FeaturedWorkSectionSkeleton />}>
      <FeaturedWorkContent />
    </Suspense>
  );
}

function FeaturedWorkSectionSkeleton() {
  return (
    <section id="work" className="py-24 sm:py-28">
      <Section>
        <div className="animate-pulse">
          <div className="h-4 w-32 rounded bg-surface/40" />
          <div className="mt-4 h-8 w-64 rounded bg-surface/40" />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 13 }, (_, i) => (
              <div
                key={i}
                className="h-48 rounded-3xl bg-surface/30"
              />
            ))}
          </div>
        </div>
      </Section>
    </section>
  );
}
