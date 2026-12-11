"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface TravelOverviewProps {
  overview: string;
}

export default function TravelOverview({ overview }: TravelOverviewProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isOverflow, setIsOverflow] = useState(false);

  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const element = textRef.current;

    if (!element || isExpanded) return;

    const checkOverflow = () => {
      setIsOverflow(element.scrollHeight > element.clientHeight + 1);
    };

    checkOverflow();

    const observer = new ResizeObserver(checkOverflow);
    observer.observe(element);

    return () => observer.disconnect();
  }, [overview, isExpanded]);

  return (
    <div className="w-full max-w-[65ch]">
      <div className="relative">
        <p
          ref={textRef}
          className={`
            text-base leading-[1.75] text-[var(--travel-ink-muted)] font-normal text-pretty
            ${!isExpanded ? "line-clamp-5" : ""}
          `}
        >
          {overview}
        </p>

        {/* 마지막 줄 페이드 효과 */}
        {isOverflow && !isExpanded && (
          <div className="pointer-events-none absolute bottom-0 left-0 h-8 w-full bg-gradient-to-t from-[var(--travel-paper)] to-transparent" />
        )}
      </div>

      {/* 더보기 / 접기 */}
      {isOverflow && (
        <div className="mt-3 flex justify-end">
          <button
            type="button"
            aria-expanded={isExpanded}
            onClick={() => setIsExpanded((prev) => !prev)}
            className="
              inline-flex min-h-10 cursor-pointer items-center gap-1 rounded-full px-2
              text-sm font-medium text-[var(--travel-accent)]
              hover:text-[var(--travel-accent-hover)]
              transition-colors duration-150
            "
          >
            <span>{isExpanded ? "접기" : "더 읽기"}</span>

            {isExpanded ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
