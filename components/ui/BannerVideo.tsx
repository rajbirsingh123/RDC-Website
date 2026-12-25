"use client";

import { useRef } from "react";
import { useHeroVideoAutoplay } from "@/hooks/useHeroVideoAutoplay";

/** Decorative video behind a .page-hero banner. Files live in public/assets/banners. */
export function BannerVideo({ name }: { name: "document-review" | "team-planning" | "client-meeting" | "boardroom" }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useHeroVideoAutoplay(videoRef);
  const src = `/assets/banners/${name}`;

  return (
    <div className="banner-video" aria-hidden="true">
      <video ref={videoRef} poster={`${src}.jpg`} autoPlay muted loop playsInline preload="metadata" tabIndex={-1}>
        <source src={`${src}-sm.mp4`} type="video/mp4" media="(max-width: 767px)" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
