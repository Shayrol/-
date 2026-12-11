"use client";

import {
  TRAVEL_CATEGORY_DETAIL_MAP1,
  TRAVEL_CATEGORY_DETAIL_MAP2,
  TRAVEL_CATEGORY_DETAIL_MAP3,
} from "@/app/service/travel/travel_code/code.list";
import {
  CommonInfo,
  DetailImageInfo,
  TravelDetailIntro,
} from "@/app/service/travel/travel_detail/detail.types";
import { ChevronRight, MapPin } from "lucide-react";
import Link from "next/link";
import TravelOverview from "./detail.overview";
import TravelImageGallery from "./detail.image.gallery";
import KakaoMap from "@/components/kakao/kakao.map";
import DetailIntroSection from "./detail.intro.section";
import { isTravelEnded } from "@/utils/date";

interface DetailProps {
  common: CommonInfo;
  intro?: TravelDetailIntro;
  image: DetailImageInfo[];
}

export default function TravelDetail({ common, intro, image }: DetailProps) {
  const categorySegments = [
    TRAVEL_CATEGORY_DETAIL_MAP1.get(common.lclsSystm1),
    TRAVEL_CATEGORY_DETAIL_MAP2.get(common.lclsSystm2),
    TRAVEL_CATEGORY_DETAIL_MAP3.get(common.lclsSystm3),
  ].filter((segment): segment is string => Boolean(segment));

  const isFestival = intro?.contenttypeid === "15" && Boolean(intro.eventenddate);
  const festivalEnded = isFestival ? isTravelEnded(intro.eventenddate!) : false;

  return (
    <div className="flex w-full flex-col items-center">
      {/* 상단: 경로, 제목, 주소, 대표 이미지 갤러리 */}
      <section className="w-full pt-5 pb-12 sm:pt-7 sm:pb-16">
        <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-6 px-[var(--travel-gutter)]">
          <div className="flex flex-col gap-3">
            {/* 브레드크럼 내비게이션 */}
            <nav aria-label="현재 위치">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-[var(--travel-ink-muted)]">
                <li>
                  <Link
                    href={"/"}
                    className="transition-colors duration-150 hover:text-[var(--travel-accent)]"
                  >
                    홈
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-[var(--travel-ink-muted)]/60" />
                </li>
                <li>
                  <Link
                    href={"/travel"}
                    className="transition-colors duration-150 hover:text-[var(--travel-accent)]"
                  >
                    여행지 찾기
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4 text-[var(--travel-ink-muted)]/60" />
                </li>
                <li
                  aria-current="page"
                  className="min-w-0 truncate text-[var(--travel-ink)]"
                >
                  {common.title}
                </li>
              </ol>
            </nav>

            {/* 카테고리, 제목, 주소 */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
              <div className="min-w-0 flex-1 space-y-2">
                {categorySegments.length > 0 && (
                  <p className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-[var(--travel-accent)]">
                    {categorySegments.map((segment, index) => (
                      <span
                        key={`${segment}-${index}`}
                        className="inline-flex items-center gap-1.5"
                      >
                        {index > 0 && (
                          <span
                            aria-hidden="true"
                            className="text-[var(--travel-ink-muted)]/50"
                          >
                            /
                          </span>
                        )}
                        <span>{segment}</span>
                      </span>
                    ))}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <h1 className="min-w-0 break-words text-balance text-[clamp(1.875rem,4vw,3rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--travel-ink)]">
                    {common.title}
                  </h1>

                  {isFestival && (
                    <span
                      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1 text-xs font-medium ${
                        festivalEnded
                          ? "bg-[var(--travel-paper-well)] text-[var(--travel-ink-muted)]"
                          : "bg-[var(--travel-accent-tint)] text-[var(--travel-accent)]"
                      }`}
                    >
                      {festivalEnded ? "종료" : "진행중"}
                    </span>
                  )}
                </div>
              </div>

              {common.addr1 && (
                <p className="flex items-start gap-1.5 text-sm font-normal text-[var(--travel-ink-muted)] sm:max-w-xs sm:justify-end sm:text-right">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--travel-accent)]"
                    aria-hidden="true"
                  />
                  <span>{common.addr1}</span>
                </p>
              )}
            </div>
          </div>

          {/* 이미지 */}
          <TravelImageGallery images={image} />
        </div>
      </section>

      {/* 이용 안내: 화장실, 주차요금, 입장료 등 */}
      <section className="w-full border-y border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] py-14 sm:py-20">
        <div className="mx-auto w-full max-w-[var(--travel-container)] px-[var(--travel-gutter)]">
          <DetailIntroSection intro={intro} />
        </div>
      </section>

      {/* 장소 설명 및 지도 */}
      <section className="w-full pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid w-full max-w-[var(--travel-container)] grid-cols-1 items-start gap-10 px-[var(--travel-gutter)] lg:grid-cols-12 lg:gap-12">
          <article className="flex w-full flex-col items-start gap-5 lg:col-span-7">
            <h2 className="text-[clamp(1.5rem,2.5vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--travel-ink)] text-balance">
              이곳의 이야기
            </h2>

            {/* 여행지 소개 */}
            <TravelOverview overview={common.overview} />
          </article>

          <aside
            aria-labelledby="location-heading"
            className="flex w-full flex-col overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <h2
                id="location-heading"
                className="text-[clamp(1.25rem,2vw,1.625rem)] font-bold tracking-[-0.015em] text-[var(--travel-ink)]"
              >
                위치 안내
              </h2>
              <a
                href={`https://map.kakao.com/link/map/${common.title},${common.mapy},${common.mapx}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 shrink-0 items-center rounded-full bg-[var(--travel-paper-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--travel-ink)] transition-colors duration-150 hover:text-[var(--travel-accent)]"
              >
                큰 지도 보기
              </a>
            </div>
            <KakaoMap
              mapx={common.mapx}
              mapy={common.mapy}
              mlevel={common.mlevel}
              title={common.title}
              zipcode={common.zipcode}
              className="aspect-video w-full"
            />

            <div className="flex flex-col gap-1.5 px-5 py-4 sm:px-6 sm:py-5">
              <p className="flex items-start gap-2 text-sm font-medium text-[var(--travel-ink)]">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--travel-accent)]"
                  aria-hidden="true"
                />
                <span>
                  {common.addr1 !== "" ? common.addr1 : "주소 정보가 없습니다."}
                </span>
              </p>

              <p className="pl-6 text-xs font-normal tabular-nums text-[var(--travel-ink-muted)]">
                위도 {Number(common.mapy).toFixed(3)}, 경도{" "}
                {Number(common.mapx).toFixed(3)}
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
