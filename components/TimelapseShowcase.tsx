"use client";

import { useRef, useState } from "react";
import { TIMELAPSE_POSTER, TIMELAPSE_VIDEO } from "@/lib/media";

type PlayerState = "idle" | "playing" | "ended";

type TimelapseShowcaseProps = {
  label: string;
  title: string;
  playLabel: string;
  replayLabel: string;
};

export function TimelapseShowcase({
  label,
  title,
  playLabel,
  replayLabel,
}: TimelapseShowcaseProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<PlayerState>("idle");

  const play = async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      if (state === "ended") {
        video.currentTime = 0;
      }
      await video.play();
      setState("playing");
    } catch {
      setState(state === "ended" ? "ended" : "idle");
    }
  };

  const handleEnded = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = Math.max(0, video.duration - 0.05);
    }
    setState("ended");
  };

  const showCenterPlay = state === "idle" || state === "ended";

  return (
    <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden pt-20 sm:pt-28 md:pt-36 pb-16 sm:pb-24">
      <div className="relative w-full aspect-[4/3]">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          poster={TIMELAPSE_POSTER}
          muted
          playsInline
          preload="metadata"
          onEnded={handleEnded}
          onPlay={() => setState("playing")}
        >
          <source src={TIMELAPSE_VIDEO} type="video/mp4" />
        </video>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-[#080c0a]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#080c0a] to-transparent sm:h-40" />

        <div className="absolute inset-0 z-10 flex flex-col items-center px-5 text-center sm:px-8">
          <div className="absolute inset-x-0 top-2 px-5 sm:static sm:inset-auto sm:top-auto sm:max-w-4xl sm:px-0 sm:pt-36 md:pt-44">
            <p className="mb-1 text-[11px] font-medium uppercase tracking-widest text-accent drop-shadow sm:mb-4 sm:text-sm">
              {label}
            </p>
            <h2 className="text-lg font-semibold tracking-tight text-white drop-shadow-lg sm:text-3xl md:text-4xl">
              {title}
            </h2>
          </div>

          {showCenterPlay && (
            <div className="absolute inset-0 flex items-center justify-center">
              <button
                type="button"
                onClick={play}
                className="group mt-6 flex flex-col items-center gap-3 sm:mt-20"
                aria-label={state === "ended" ? replayLabel : playLabel}
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-2xl backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:bg-white/25 sm:h-20 sm:w-20">
                  <img
                    src="/play.svg"
                    alt=""
                    className="ml-1 h-7 w-7 sm:h-8 sm:w-8"
                  />
                </span>
                {state === "ended" && (
                  <span className="text-sm font-medium tracking-wide text-white/75 drop-shadow sm:text-base">
                    {replayLabel}
                  </span>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
