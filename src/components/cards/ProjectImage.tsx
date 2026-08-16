"use client";
import Image from "next/image";
import { useState } from "react";

export function ProjectImage({
  src,
  alt,
  projectName,
  topics,
}: {
  src: string;
  alt: string;
  projectName: string;
  topics: string[];
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    /* Gradient placeholder — shown when GitHub image 404s */
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 select-none
          bg-gradient-to-br from-[#0c0a1e] via-[#130f2e] to-[#1a0a2e]"
        aria-label={`Preview not available for ${projectName}`}
      >
        <div className="flex flex-col items-center gap-2 px-6 text-center">
          <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(167,139,250,0.7)"
              strokeWidth="1.5"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-violet-300/80 font-display">
            {projectName}
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
            {topics.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded-full bg-violet-900/30 text-violet-400/60 border border-violet-800/30"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="text-[10px] text-slate-600 mt-2">
            Add{" "}
            <code className="text-violet-500/60">assets/preview.webp</code> to
            repo
          </p>
        </div>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized
      loading="lazy"
      sizes="(max-width: 768px) 100vw, 50vw"
      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      onError={() => setFailed(true)}
    />
  );
}
