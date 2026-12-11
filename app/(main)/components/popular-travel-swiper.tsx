"use client";

import { Swiper, SwiperSlide } from "swiper/react";

import { ArrowRight } from "lucide-react";
import { POPULAR_TRAVEL_LIST } from "../data/popular-travel.data";
import Image from "next/image";
import Link from "next/link";

export default function PopularTravelSwiper() {
  return (
    <Swiper
      spaceBetween={12}
      slidesPerView={1.3}
      grabCursor
      observer={true}
      observeParents={true}
      className="w-full"
      loop={true}
      breakpoints={{
        640: {
          slidesPerView: 2.2,
          spaceBetween: 16,
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 20,
        },
      }}
    >
      {POPULAR_TRAVEL_LIST.map((travel, index) => (
        <SwiperSlide
          key={travel.id}
          className="mr-5 w-[calc((100%-12px*0.3)/1.3)]! sm:w-[calc((100%-16px*1.2)/2.2)]! lg:w-[calc((100%-20px*2)/3)]! group cursor-pointer"
        >
          <Link
            href={`/travel/${travel.travelId}`}
            className="relative flex aspect-4/3 w-full items-end justify-center overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] p-6"
          >
            <Image
              src={travel.image}
              alt={travel.name}
              fill
              priority
              sizes="(max-width: 640px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/15 to-transparent" />
            <div className="z-10 flex w-full items-center justify-between">
              <span className="flex flex-col gap-1.5">
                <span className="text-sm font-medium tabular-nums text-white/80">
                  {String(index + 1).padStart(2, "0")} / {travel.region}
                </span>

                <strong className="text-xl font-bold text-white">
                  {travel.name}
                </strong>
              </span>

              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 transition-colors duration-150 group-hover:bg-white/35">
                <ArrowRight className="h-5 w-5 text-white" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
