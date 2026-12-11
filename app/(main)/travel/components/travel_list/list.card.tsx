"use client";

import {
  TRAVEL_CATEGORY_DETAIL_MAP1,
  TRAVEL_CATEGORY_DETAIL_MAP2,
  TRAVEL_CATEGORY_DETAIL_MAP3,
} from "@/app/service/travel/travel_code/code.list";
import { TravelItem } from "@/app/service/travel/travel_list/list.types";
import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MapPin } from "lucide-react";
import Image from "next/image";

interface CardImageProps {
  travel: TravelItem;
  index: number;
}

export function CardImage({ travel, index }: CardImageProps) {
  const categorySegments = [
    TRAVEL_CATEGORY_DETAIL_MAP1.get(travel.lclsSystm1),
    TRAVEL_CATEGORY_DETAIL_MAP2.get(travel.lclsSystm2),
    TRAVEL_CATEGORY_DETAIL_MAP3.get(travel.lclsSystm3),
  ].filter((segment): segment is string => Boolean(segment));

  return (
    <Card className="group relative mx-auto h-full w-full cursor-pointer overflow-hidden rounded-[var(--travel-radius-panel)] border border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] pt-0 ring-0 transition-colors duration-150 hover:border-[var(--travel-rule-strong)]">
      <div className="relative aspect-video w-full overflow-hidden bg-[var(--travel-paper-well)]">
        {travel.firstimage ? (
          <Image
            src={travel.firstimage}
            alt={travel.title}
            fill
            loading={index < 6 ? "eager" : "lazy"}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <Image
            src="/images/travel/not-image.png"
            alt="여행지 이미지 없음"
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <CardHeader className="flex flex-col gap-1">
          {categorySegments.length > 0 && (
            <CardAction>
              <p className="text-xs font-medium text-[var(--travel-accent)]">
                {categorySegments.join(" / ")}
              </p>
            </CardAction>
          )}
          <div className="w-full min-w-0">
            <CardTitle className="truncate text-base font-bold text-[var(--travel-ink)] transition-colors duration-150 group-hover:text-[var(--travel-accent)]">
              {travel.title}
            </CardTitle>
          </div>
        </CardHeader>
        <div className="w-full min-w-0 px-4">
          <CardDescription className="flex items-center justify-start gap-1.5 truncate text-sm text-[var(--travel-ink-muted)]">
            <MapPin
              className="h-3.5 w-3.5 shrink-0 text-[var(--travel-accent)]"
              aria-hidden="true"
            />
            <span className="truncate">
              {travel.addr1 !== "" ? travel.addr1 : "주소 정보가 없습니다."}
            </span>
          </CardDescription>
        </div>
      </div>
    </Card>
  );
}
