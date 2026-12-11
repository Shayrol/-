"use client";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { RecommendationApiResponse } from "@/types/travel/recommendation";
import { MapPin, RefreshCw, RotateCcw, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface Props {
  result: RecommendationApiResponse | null;
  handleRetry: ({ resetPreference }: { resetPreference?: boolean }) => void;
}

export default function Preference({ result, handleRetry }: Props) {
  const totalPlaces =
    result?.data.regions.reduce((sum, region) => {
      return sum + (region.places?.length ?? 0);
    }, 0) ?? 0;

  return (
    <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-8 px-[var(--travel-gutter)] py-8 pb-28 sm:py-12 md:gap-12">
      {/* 상단 제목 / 간략 설명 / 태그 */}
      <header className="flex flex-col gap-3 rounded-[var(--travel-radius-panel)] border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] p-6 sm:p-8">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--travel-accent-tint)]/60 px-3 py-1">
          <Sparkles
            className="h-3.5 w-3.5 text-[var(--travel-accent)]"
            aria-hidden="true"
          />
          <span className="text-xs font-medium text-[var(--travel-accent)]">
            취향을 담아 완성한 여행
          </span>
        </div>

        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)]">
          {result?.data.title}
        </h1>

        {result?.data.description && (
          <p className="max-w-[65ch] text-base leading-[1.7] text-[var(--travel-ink-muted)] text-pretty">
            {result.data.description}
          </p>
        )}

        {result?.data.tag && result.data.tag.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {result.data.tag.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center justify-center rounded-full bg-[var(--travel-paper-well)] px-3 py-1 text-xs font-medium text-[var(--travel-ink-muted)]"
              >
                # {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* 지역별 추천 장소 */}
      <section className="flex w-full flex-col gap-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="flex flex-col gap-1.5">
            <h2 className="text-balance text-[clamp(1.375rem,2.5vw,1.875rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
              취향에 꼭 맞는 <span className="tabular-nums">{totalPlaces}</span>
              곳을 찾았어요
            </h2>
            <p className="text-sm text-[var(--travel-ink-muted)]">
              장소를 누르면 지도에서 위치와 주변 정보를 확인할 수 있어요.
            </p>
          </div>

          <TooltipProvider delayDuration={200}>
            <div className="flex shrink-0 items-center gap-2">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => handleRetry({ resetPreference: false })}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--travel-rule-strong)] bg-[var(--travel-paper-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-accent)]/40 hover:text-[var(--travel-accent)] sm:text-sm"
                  >
                    <RefreshCw
                      className="h-3.5 w-3.5 text-[var(--travel-accent)]"
                      aria-hidden="true"
                    />
                    <span>수정하기</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  현재 선택한 취향 조건을 유지한 채 다른 장소를 추천받아요
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    onClick={() => handleRetry({ resetPreference: true })}
                    className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg bg-[var(--travel-paper-well)] px-3.5 py-2 text-xs font-medium text-[var(--travel-ink-muted)] transition-colors duration-150 hover:text-[var(--travel-ink)] sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>처음부터</span>
                  </button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="text-xs">
                  선택한 취향을 모두 초기화하고 처음부터 다시 선택해요
                </TooltipContent>
              </Tooltip>
            </div>
          </TooltipProvider>
        </div>

        <div className="flex w-full flex-col gap-10">
          {result?.data.regions.map((region) => (
            <div key={region.regionName} className="flex w-full flex-col gap-5">
              <div className="flex flex-col items-start justify-center gap-0.5 border-b border-[var(--travel-rule)] pb-3">
                <h3 className="text-lg font-bold text-[var(--travel-ink)] sm:text-xl">
                  {region.regionName}
                </h3>
                <p className="text-xs font-normal text-[var(--travel-ink-muted)] sm:text-sm">
                  여담이 고른 {region.regionName}의 장소{" "}
                  <span className="tabular-nums">{region.places.length}</span>곳
                </p>
              </div>

              <ul className="grid w-full grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {region.places.map((place) => (
                  <li key={place.contentId} className="h-full min-w-0">
                    <Link
                      href={`/travel/${place.contentId}`}
                      className="block h-full w-full rounded-[var(--travel-radius-panel)]"
                    >
                      <Card className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[var(--travel-radius-panel)] border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] pt-0 ring-0 transition-colors duration-150 hover:border-[var(--travel-rule-strong)]">
                        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[var(--travel-paper-well)]">
                          {place.image ? (
                            <Image
                              src={place.image}
                              alt={place.title}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover"
                            />
                          ) : (
                            <Image
                              src="/images/travel/not-image.png"
                              alt="여행지 이미지 없음"
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover"
                            />
                          )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-4 p-5 pt-0">
                          <div className="flex min-w-0 flex-col gap-1.5">
                            <CardHeader className="p-0">
                              <CardTitle className="truncate text-base font-bold text-[var(--travel-ink)] transition-colors duration-150 group-hover:text-[var(--travel-accent)]">
                                {place.title}
                              </CardTitle>
                            </CardHeader>

                            <CardDescription className="flex min-w-0 items-center gap-1.5 text-xs text-[var(--travel-ink-muted)] sm:text-sm">
                              <MapPin
                                className="h-3.5 w-3.5 shrink-0 text-[var(--travel-accent)]"
                                aria-hidden="true"
                              />
                              <span className="truncate">
                                {place.address !== ""
                                  ? place.address
                                  : "주소 정보가 없습니다."}
                              </span>
                            </CardDescription>
                          </div>

                          <div className="flex flex-col gap-1.5 border-t border-[var(--travel-rule)] pt-3">
                            <span className="text-xs font-medium text-[var(--travel-accent)]">
                              여담의 추천 이유
                            </span>
                            <p className="text-sm leading-relaxed text-[var(--travel-ink-muted)]">
                              {place.reason}
                            </p>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
