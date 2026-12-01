import React from "react";

export interface ConfidenceCardProps {
  handLabel: string;
  title?: string;
  description?: string;
  bgClass: string;
  pixelClass: string;
  rotateClass: string;
  compact?: boolean;
}

export default function ConfidenceCard({
  handLabel,
  title,
  description,
  bgClass,
  pixelClass,
  rotateClass,
  compact = false,
}: ConfidenceCardProps) {
  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-7 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:rotate-0 hover:shadow-[0_14px_30px_rgba(0,0,0,0.08)] ${bgClass} ${rotateClass} ${
        compact ? "min-h-[195px] items-start justify-center" : "min-h-[300px]"
      }`}
    >
      <div className="relative z-10">
        <p
          className={`font-hand font-semibold leading-tight text-[#111111] ${
            compact ? "text-[42px]" : "text-[26px]"
          }`}
        >
          {handLabel}
        </p>
        {title && (
          <h3 className="mt-1.5 text-[28px] font-semibold leading-[1.15] tracking-tight text-[#111111]">
            {title}
          </h3>
        )}
        {description && (
          <p className="mt-3 max-w-[230px] text-[13px] leading-relaxed text-[#333333]">
            {description}
          </p>
        )}
      </div>

      {/* Bottom-right pixel mosaic pattern matching SVG */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 grid grid-cols-4 gap-0"
        aria-hidden="true"
      >
        <div className="h-7 w-7" />
        <div className="h-7 w-7" />
        <div className="h-7 w-7" />
        <div className={`h-7 w-7 rounded-tl-lg ${pixelClass}`} />

        <div className="h-7 w-7" />
        <div className="h-7 w-7" />
        <div className={`h-7 w-7 rounded-tl-lg ${pixelClass}`} />
        <div className="h-7 w-7" />

        <div className={`h-7 w-7 rounded-tl-lg ${pixelClass}`} />
        <div className="h-7 w-7" />
        <div className={`h-7 w-7 rounded-tr-lg ${pixelClass}`} />
        <div className={`h-7 w-7 ${pixelClass}`} />

        <div className="h-7 w-7" />
        <div className={`h-7 w-7 rounded-tl-lg ${pixelClass}`} />
        <div className={`h-7 w-7 ${pixelClass}`} />
        <div className={`h-7 w-7 ${pixelClass}`} />
      </div>
    </div>
  );
}
