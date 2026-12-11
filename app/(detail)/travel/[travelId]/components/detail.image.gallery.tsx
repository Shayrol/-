"use client";

import { useMemo, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import { ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";
import { DetailImageInfo } from "@/app/service/travel/travel_detail/detail.types";
import Image from "next/image";
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "yet-another-react-lightbox/styles.css";

interface TravelImageGalleryProps {
  images: DetailImageInfo[];
}

export default function TravelImageGallery({
  images,
}: TravelImageGalleryProps) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = useMemo(
    () =>
      images?.map((image) => ({
        src: image.originimgurl || image.smallimageurl,
        alt: image.imgname || "관광지 이미지",
      })) ?? [],
    [images],
  );

  const totalCount = images?.length ? images.length : 1;

  return (
    <div className="flex w-full flex-col">
      <Swiper
        modules={[A11y]}
        slidesPerView={1}
        loop={(images?.length ?? 0) > 1}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.realIndex);
        }}
        className="aspect-[16/10] w-full max-h-[540px] overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] sm:aspect-video"
      >
        {images && images.length > 0 ? (
          images.map((image, index) => (
            <SwiperSlide key={image.serialnum || index}>
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="relative h-full w-full cursor-zoom-in"
                aria-label={`${index + 1}번째 이미지 크게 보기`}
              >
                <Image
                  src={image.originimgurl || image.smallimageurl}
                  alt={image.imgname || "관광지 이미지"}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 768px) 100vw, 1152px"
                  className="object-cover"
                />
              </button>
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <Image
              src="/images/travel/not-image.png"
              alt="여행지 이미지 없음"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
            />
          </SwiperSlide>
        )}
      </Swiper>

      {/* 하단 컨트롤 */}
      <div className="mt-4 flex w-full items-center justify-between">
        {/* 좌우 버튼 */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={(images?.length ?? 0) <= 1}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-rule-strong)] hover:text-[var(--travel-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="이전 이미지"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={(images?.length ?? 0) <= 1}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] text-[var(--travel-ink)] transition-colors duration-150 hover:border-[var(--travel-rule-strong)] hover:text-[var(--travel-accent)] disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="다음 이미지"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* 페이지 숫자 */}
        <div className="text-sm font-medium tabular-nums text-[var(--travel-ink-muted)]">
          <span className="font-bold text-[var(--travel-accent)]">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          {" / "}
          {String(totalCount).padStart(2, "0")}
        </div>
      </div>

      <Lightbox
        open={lightboxIndex >= 0}
        close={() => setLightboxIndex(-1)}
        index={Math.max(0, lightboxIndex)}
        slides={slides}
        plugins={[Zoom, Fullscreen]}
        carousel={{
          finite: false,
          imageFit: "contain",
        }}
        on={{
          view: ({ index }) => setLightboxIndex(index),
        }}
        labels={{
          Next: "다음 이미지",
          Previous: "이전 이미지",
          Close: "닫기",
          "Enter Fullscreen": "전체 화면",
          "Exit Fullscreen": "전체 화면 종료",
        }}
      />
    </div>
  );
}
