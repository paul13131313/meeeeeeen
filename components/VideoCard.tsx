"use client";

import { useRef, useEffect, useState } from "react";
import NoodleLoader from "./NoodleLoader";
import type { Video } from "@/lib/types";

// Oriental palette: dark red-black backgrounds with gold/red accents
const PALETTES = [
  { bg: "#1a0a0a", accent: "#d4a017" },
  { bg: "#0d0a05", accent: "#c0392b" },
  { bg: "#1a0f08", accent: "#d4a017" },
  { bg: "#120805", accent: "#c0392b" },
  { bg: "#1a0a0a", accent: "#a08960" },
  { bg: "#0f0a08", accent: "#d4a017" },
  { bg: "#150a05", accent: "#c0392b" },
  { bg: "#100a0a", accent: "#d4a017" },
];

interface VideoCardProps {
  video: Video;
  index: number;
  nextBg?: string;
  priority?: boolean;
}

export default function VideoCard({ video, index, nextBg, priority = false }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const visibleRef = useRef(false);

  const palette = PALETTES[index % PALETTES.length];
  const bgColor = palette.bg;
  const bgNext = nextBg || bgColor;

  const aspectRatio = video.width && video.height
    ? video.height / video.width
    : 16 / 9;

  function tryPlay() {
    const vid = videoRef.current;
    if (!vid || !visibleRef.current) return;
    if (!vid.paused) {
      setPlaying(true);
      return;
    }
    vid.muted = true;
    vid.play().then(() => setPlaying(true)).catch(() => {});
  }

  // Intersection Observer
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting;
        const vid = videoRef.current;
        if (!vid) return;

        if (entry.isIntersecting) {
          vid.muted = true;
          vid.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          vid.pause();
          setPlaying(false);
        }
      },
      { threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Retry autoplay after user gesture
  useEffect(() => {
    const retryPlay = () => {
      const vid = videoRef.current;
      if (!vid || !visibleRef.current || !vid.paused) return;
      vid.muted = true;
      vid.play().then(() => setPlaying(true)).catch(() => {});
    };

    const events = ["click", "touchstart", "scroll"];
    events.forEach((e) => document.addEventListener(e, retryPlay, { once: true, passive: true }));

    return () => {
      events.forEach((e) => document.removeEventListener(e, retryPlay));
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full flex justify-center items-center overflow-hidden"
      style={{
        background: `linear-gradient(180deg, ${bgColor} 0%, ${bgColor} 70%, ${bgNext} 100%)`,
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${palette.accent}06 0%, transparent 70%)`,
        }}
      />

      {/* Decorative floating particles — gold/red */}
      {[0, 1, 2].map((j) => (
        <div
          key={j}
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 2 + j * 2,
            height: 2 + j * 2,
            background: palette.accent,
            opacity: 0.06 + j * 0.02,
            left: `${18 + j * 28}%`,
            top: `${25 + j * 18}%`,
            animation: `float${j} ${3 + j * 1.5}s ease-in-out infinite`,
            animationDelay: `${j * 0.3 + index * 0.15}s`,
          }}
        />
      ))}

      {/* Lantern glow — subtle gold light between videos */}
      {index % 3 === 0 && (
        <div
          className="absolute pointer-events-none lantern-glow"
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,160,23,0.08) 0%, transparent 70%)",
            right: "10%",
            top: "15%",
          }}
        />
      )}

      <div className="relative w-full max-w-[420px] mx-auto">
        <div
          className="w-full bg-black/60"
          style={{ paddingBottom: `${aspectRatio * 100}%` }}
        />

        <video
          ref={videoRef}
          src={video.url}
          poster={video.poster}
          autoPlay
          loop
          muted
          playsInline
          preload={priority ? "auto" : "metadata"}
          onCanPlay={tryPlay}
          onLoadedData={tryPlay}
          onPlaying={() => setPlaying(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Poster fades out when playing */}
        {video.poster && (
          <img
            src={video.poster}
            alt=""
            loading={priority ? "eager" : "lazy"}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
              playing ? "opacity-0" : "opacity-100"
            }`}
          />
        )}

        {!video.poster && !playing && (
          <div className="absolute inset-0 flex items-center justify-center"
            style={{ background: "linear-gradient(160deg, #1a0a0a 0%, #0d0a05 40%, #1a0a0a 100%)" }}
          >
            <NoodleLoader variant="inline" />
          </div>
        )}
      </div>
    </div>
  );
}
