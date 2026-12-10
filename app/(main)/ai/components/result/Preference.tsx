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
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6  px-5 sm:px-8 py-8 sm:py-12 pb-28 md:gap-10">
      {/* 상단 제목 / 간략 설명 / 태그 */}
      <header className="flex flex-col gap-3 bg-[#17211B] rounded-xl p-6">
        <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3 py-1">
          <Sparkles className="h-3.5 w-3.5 text-[#EC5B3F]" />
          <span className="text-xs font-medium text-[#FFD2C6]">
            AI TRAVEL CURATION
          </span>
        </div>
        <p className="text-sm font-normal text-white/60">
          취향을 담아 완성한 여행
        </p>

        <h1 className="text-xl font-medium tracking-tight text-white sm:text-2xl">
          {result?.data.title}
        </h1>

        {result?.data.description && (
          <p className="max-w-2xl text-sm leading-relaxed text-white/70">
            {result.data.description}
          </p>
        )}

        {result?.data.tag && result.data.tag.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1.5">
            {result.data.tag.map((tag) => (
              <span
                key={tag}
                className="flex justify-center items-center rounded-full bg-white/8 px-2.5 pt-1.5 pb-1 text-xs font-normal text-white/75"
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
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold tracking-wider text-[#EC5B3F]">
              CURATED PLACES
            </span>
            <h2 className="text-lg font-medium text-[#1E2420] sm:text-xl">
              취향에 꼭 맞는 {totalPlaces}곳을 찾았어요
            </h2>
            <p className="text-xs text-[#6B756E] sm:text-sm">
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#ECECE7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1E2420] shadow-xs transition-colors hover:border-[#EC5B3F]/40 hover:bg-[#F6F5F0] sm:text-sm cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5 text-[#EC5B3F]" />
                    <span className="pt-0.5">수정하기</span>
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
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#F6F5F0] px-3.5 py-1.5 text-xs font-medium text-[#566159] transition-colors hover:bg-[#ECECE7] hover:text-[#1E2420] sm:text-sm cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="pt-0.5">처음부터</span>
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
            <div key={region.regionName} className="flex w-full flex-col gap-4">
              <div className="flex flex-col items-start justify-center border-b border-[#ECECE7] pb-2">
                <h3 className="text-base font-medium text-[#1E2420] sm:text-lg">
                  {region.regionName}
                </h3>
                <p className="text-xs font-normal text-[#8A928D]">
                  여담이 고른 {region.regionName}의 장소 {region.places.length}
                  곳
                </p>
              </div>

              <ul className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {region.places.map((place) => (
                  <li key={place.contentId} className="h-full min-w-0">
                    <Link
                      href={`/travel/${place.contentId}`}
                      className="block h-full w-full"
                    >
                      <Card className="group relative flex h-full w-full flex-col overflow-hidden border-[#ECECE7] bg-white pt-0 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer">
                        <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-[#F6F5F0]">
                          {place.image ? (
                            <Image
                              src={place.image}
                              alt={place.title}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          ) : (
                            <Image
                              src="/images/travel/not-image.png"
                              alt="여행지 이미지 없음"
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          )}
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-3 p-4 pt-0">
                          <div className="flex flex-col gap-1.5 min-w-0">
                            <CardHeader className="p-0">
                              <CardTitle className="truncate text-base font-medium text-[#1E2420]">
                                {place.title}
                              </CardTitle>
                            </CardHeader>

                            <CardDescription className="flex items-center gap-1 text-xs text-[#6B756E] min-w-0">
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8A948D]" />
                              <span className="truncate">
                                {place.address !== ""
                                  ? place.address
                                  : "주소 정보가 없습니다."}
                              </span>
                            </CardDescription>
                          </div>

                          <div className="flex flex-col gap-1.5 border-t border-[#ECECE7] pt-3">
                            <span className="text-xs font-medium text-[#EC5B3F]">
                              여담의 추천 이유
                            </span>
                            <p className="text-xs leading-relaxed text-[#566159]">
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
    </main>
  );
}
