"use client";

import { useEffect, useState } from "react";

export default function HeroSection() {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";
    fetch(`${BASE_PATH}/data.json`)
      .then((r) => r.json())
      .then((data: { heroPhotos?: string[] }) => {
        if (data.heroPhotos && data.heroPhotos.length > 0) {
          const idx = Math.floor(Math.random() * data.heroPhotos.length);
          setPhotoUrl(data.heroPhotos[idx]);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch hero data:", err);
      });
  }, []);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background photo */}
      {photoUrl && (
        <img
          src={photoUrl}
          alt=""
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000"
          style={{ opacity: photoUrl ? 1 : 0 }}
        />
      )}

      {/* Fallback dark bg when photo hasn't loaded */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(160deg, #1a0a0a 0%, #0d0a05 50%, #1a0a0a 100%)",
          opacity: photoUrl ? 0 : 1,
          transition: "opacity 1s ease",
        }}
      />

      {/* Dark overlay with red tint */}
      <div
        className="absolute inset-0"
        style={{ background: "rgba(26,10,10,0.6)" }}
      />

      {/* Bottom gradient to blend into feed */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(13,10,5,0.8) 60%, #0d0a05 100%)",
        }}
      />

      {/* Bottom chopsticks icon + swipe text */}
      <div className="absolute bottom-12 z-10 flex flex-col items-center">
        <div className="arrow-bounce">
          {/* Chopsticks SVG */}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round">
            <line x1="8" y1="2" x2="14" y2="22" stroke="rgba(212,160,23,0.6)" />
            <line x1="16" y1="2" x2="10" y2="22" stroke="rgba(212,160,23,0.6)" />
          </svg>
        </div>
        <p
          className="text-[10px] tracking-wider mt-1.5 swipe-fade"
          style={{ color: "rgba(245,230,200,0.35)", fontFamily: "'Georgia', serif" }}
        >
          swipe up
        </p>
      </div>
    </section>
  );
}
