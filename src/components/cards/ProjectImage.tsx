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
          bg-gradient-to-br from-[#f5f5f7] via-[#ede9fe] to-[#e0e7ff]"
        aria-label={`Preview not available for ${projectName}`}
      >
        <div className="flex flex-col items-center gap-2 px-6 text-center">
          <div className="w-10 h-10 rounded-xl bg-white border border-black/[0.06] shadow-sm flex items-center justify-center">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="rgba(109,40,217,0.7)"
              strokeWidth="1.5"
            >
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-[#4c1d95]">
            {projectName}
          </p>
          <div className="flex flex-wrap justify-center gap-1.5 mt-1">
            {topics.slice(0, 4).map((t) => (
              <span
                key={t}
                className="text-[10px] px-2 py-0.5 rounded-full bg-white/80 text-[#6d28d9] border border-[#6d28d9]/15"
              >
                {t}
              </span>
            ))}
          </div>
          <p className="text-[10px] text-[#86868b] mt-2">
            Add{" "}
            <code className="text-[#6d28d9]">assets/preview.webp</code> to repo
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
