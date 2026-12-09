"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroMedia } from "@/content/hero";

type Mode = "poster" | "mobile" | "desktop";

function preferredMode(): Mode {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = Boolean(
    (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
  );
  if (reduce || saveData) return "poster";
  return window.matchMedia("(max-width: 767px)").matches ? "mobile" : "desktop";
}

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode>("poster");
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobile = window.matchMedia("(max-width: 767px)");
    const apply = () => setMode(preferredMode());
    apply();
    reduce.addEventListener("change", apply);
    mobile.addEventListener("change", apply);
    return () => {
      reduce.removeEventListener("change", apply);
      mobile.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || mode === "poster") return;
    video.muted = true;
    const pending = video.play();
    if (pending) {
      pending
        .then(() => setPaused(false))
        .catch(() => setPaused(true));
    }
  }, [mode]);

  const src = mode === "mobile" ? heroMedia.mobileSrc : heroMedia.src;

  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src={heroMedia.poster} alt="" fill priority className="object-cover" sizes="100vw" />
        {mode !== "poster" ? (
          <video
            ref={videoRef}
            key={mode}
            className="hero-video absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster={heroMedia.poster}
            preload={mode === "mobile" ? "metadata" : "auto"}
            src={src}
          />
        ) : null}
        <div className="hero-overlay absolute inset-0" />
      </div>
      {mode !== "poster" ? (
        <button
          type="button"
          className="absolute right-4 top-4 z-10 rounded-full border border-white/50 bg-ocean-900/55 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:bg-ocean-900/75"
          aria-pressed={paused}
          onClick={() => {
            const video = videoRef.current;
            if (!video) return;
            if (video.paused) {
              void video.play();
              setPaused(false);
            } else {
              video.pause();
              setPaused(true);
            }
          }}
        >
          {paused ? "Play video" : "Pause video"}
        </button>
      ) : null}
    </div>
  );
}
