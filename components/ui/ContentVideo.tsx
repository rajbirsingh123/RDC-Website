"use client";

import { useEffect, useRef, useState } from "react";
import { CONTENT_VIDEOS, type ContentVideoName } from "@/data/contentVideos";
import { useT } from "@/lib/i18n/T";

/** Silent video that sits beside page text. Loads and plays only while on screen, and can be paused. */
export function ContentVideo({ name }: { name: ContentVideoName }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const t = useT();
  const src = `/assets/content-videos/${name}`;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pausedByVisitor.current = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!pausedByVisitor.current) video.play().catch(() => {});
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedByVisitor.current = !video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className={CONTENT_VIDEOS[name].tall ? "content-video content-video-tall" : "content-video"}>
      <video
        ref={videoRef}
        poster={`${src}.jpg`}
        aria-label={CONTENT_VIDEOS[name].label}
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? t("cv_pause", "Pause video") : t("cv_play", "Play video")}>
        <i className={`bi ${playing ? "bi-pause-fill" : "bi-play-fill"}`} aria-hidden="true" />
      </button>
    </div>
  );
}
