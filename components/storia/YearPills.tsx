"use client";

import { useEffect, useRef } from "react";
import type { SeasonContent } from "@/lib/season-types";
import { seasonPillLabel } from "@/lib/storia-utils";

type Props = {
  seasons: SeasonContent[];
  activeId: string;
  onSelect: (id: string) => void;
  heading?: string;
};

export function YearPills({
  seasons,
  activeId,
  onSelect,
  heading = "Salta alla stagione",
}: Props) {
  const pillbarRef = useRef<HTMLDivElement>(null);

  // Rotella verticale → scroll orizzontale quando la barra overflowa (come PhotoSlider)
  useEffect(() => {
    const el = pillbarRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const atStart = el.scrollLeft <= 0 && e.deltaY < 0;
      const atEnd = el.scrollLeft >= max - 1 && e.deltaY > 0;
      if (atStart || atEnd) return;
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div className="sticky top-[76px] z-[15] w-full self-start border-b border-line bg-white/96 backdrop-blur-sm max-lg:top-16">
      {/* Padding/chrome lasciano passare i tap agli accordion; la pillbar riceve scroll e click */}
      <div className="pointer-events-none mx-auto max-w-[1280px] px-10 py-3 max-md:px-5">
        <div className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-dim">
          {heading}
        </div>
        <div
          ref={pillbarRef}
          className="st-pillbar pointer-events-auto flex gap-2 overflow-x-auto pb-1.5 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded [&::-webkit-scrollbar-thumb]:bg-[rgb(1_1_123/0.25)] [&::-webkit-scrollbar]:h-1.5"
        >
          {seasons.map((season) => {
            const active = season.id === activeId;
            return (
              <button
                key={season.id}
                type="button"
                onClick={() => onSelect(season.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-xs tracking-[0.02em] touch-manipulation ${
                  active
                    ? "border-0 bg-grad-bg font-bold text-white"
                    : "border border-line-control bg-surface font-medium text-ink-mid"
                }`}
              >
                {seasonPillLabel(season.id)}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
