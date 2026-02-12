"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import VideoCard from "./VideoCard";
import NoodleLoader from "./NoodleLoader";
import HeroSection from "./HeroSection";
import type { Video } from "@/lib/types";

// Oriental dark palette: black-red to deep black with gold/red accents
const PALETTES = [
  { bg: "#1a0a0a" },
  { bg: "#0d0a05" },
  { bg: "#1a0f08" },
  { bg: "#120805" },
  { bg: "#1a0a0a" },
  { bg: "#0f0a08" },
  { bg: "#150a05" },
  { bg: "#100a0a" },
];

export default function Feed() {
  const [videos, setVideos] = useState<Video[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const initialLoadDone = useRef(false);

  // Random seed per session
  const seed = useMemo(() => Math.floor(Math.random() * 100000), []);

  const fetchVideos = useCallback(async (pageNum: number, perPage: number = 10) => {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/videos?page=${pageNum}&seed=${seed}&per_page=${perPage}`);
      const data = await res.json();
      if (data.videos.length === 0) {
        setHasMore(false);
      } else {
        setVideos((prev) => [...prev, ...data.videos]);
        setPage(pageNum + 1);
      }
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    } finally {
      setLoading(false);
    }
  }, [loading, seed]);

  // Initial load — fetch small batch first for fast display
  useEffect(() => {
    if (!initialLoadDone.current) {
      initialLoadDone.current = true;
      fetchVideos(1, 3);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Infinite scroll
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore && !loading) {
          fetchVideos(page);
        }
      },
      { rootMargin: "600px" }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [page, hasMore, loading, fetchVideos]);

  return (
    <div>
      {/* Hero at the very top — seamless scroll into video feed */}
      <HeroSection />

      {/* Video feed */}
      {videos.map((video, i) => {
        const nextBg = PALETTES[(i + 1) % PALETTES.length].bg;
        return (
          <VideoCard
            key={video.id}
            video={video}
            index={i}
            nextBg={nextBg}
            priority={i < 2}
          />
        );
      })}

      {/* Inline noodle loader for loading */}
      {loading && <NoodleLoader variant="inline" />}

      {/* Sentinel for infinite scroll */}
      <div ref={sentinelRef} className="h-px" />
    </div>
  );
}
