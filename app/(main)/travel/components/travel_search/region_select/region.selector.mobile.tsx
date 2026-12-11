"use client";

import {
  RegionCode,
  TRAVEL_REGION_CODES,
} from "@/app/service/travel/travel_code/code.list";
import { SigunguCode } from "@/app/service/travel/travel_code/code.types";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ArrowLeft, Check, ChevronRight, MapPin } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface RegionSelectorMProps {
  regionCode: string;
  regionName: string;
  sigunguCode: string;
  sigunguName: string;
  mobileStep: string;
  setMobileStep: Dispatch<SetStateAction<"sigungu" | "sido">>;
  handleRegionSelect: (region: RegionCode) => void;
  isLoading: boolean;
  handleSigunguSelect: (code: string) => void;
  sigunguList: SigunguCode[];
}

export default function RegionSelectorM({
  regionCode,
  regionName,
  sigunguCode,
  sigunguName,
  mobileStep,
  setMobileStep,
  handleRegionSelect,
  isLoading,
  handleSigunguSelect,
  sigunguList,
}: RegionSelectorMProps) {
  const handleDrawerOpenChange = (open: boolean) => {
    if (open) {
      // 이미 시/도가 선택되어 있다면 바로 시/군/구 선택 화면을 보여준다.
      setMobileStep(regionCode ? "sigungu" : "sido");

      return;
    }

    // 닫힌 뒤 다음 상태를 위한 초기화
    setMobileStep("sido");
  };

  return (
    <Drawer onOpenChange={handleDrawerOpenChange}>
      {/* 지역 선택 버튼 */}

      <DrawerTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="flex h-11 w-full cursor-pointer items-center justify-between rounded-lg border border-[var(--travel-rule-strong)] bg-[var(--travel-paper)] px-4"
        >
          <div className="flex min-w-0 items-center gap-2">
            <MapPin
              className="h-4 w-4 shrink-0 text-[var(--travel-accent)]"
              aria-hidden="true"
            />

            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              {regionCode ? (
                <>
                  <span className="font-medium text-[var(--travel-accent)]">
                    {regionName}
                  </span>

                  <span className="text-[var(--travel-rule-strong)]">/</span>

                  <span className="truncate text-[var(--travel-ink)]">
                    {sigunguCode ? sigunguName : "전체"}
                  </span>
                </>
              ) : (
                <span className="text-[var(--travel-ink-muted)]">전체 지역</span>
              )}
            </div>
          </div>

          <ChevronRight
            className="h-4 w-4 shrink-0 text-[var(--travel-ink-muted)]"
            aria-hidden="true"
          />
        </Button>
      </DrawerTrigger>

      {/* Bottom Sheet */}

      <DrawerContent className="bg-[var(--travel-paper-elevated)]">
        <div className="mx-auto flex w-full flex-col">
          <DrawerHeader className="border-b border-[var(--travel-rule)] px-4 pb-4">
            <div className="flex items-center gap-2">
              {mobileStep === "sigungu" && (
                <button
                  type="button"
                  onClick={() => setMobileStep("sido")}
                  aria-label="시/도 선택으로 돌아가기"
                  className="-ml-1 rounded-md p-1.5 text-[var(--travel-ink-muted)] transition-colors hover:bg-[var(--travel-paper-well)] hover:text-[var(--travel-ink)]"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <DrawerTitle className="text-base font-bold text-[var(--travel-ink)]">
                {mobileStep === "sido"
                  ? "시/도 선택"
                  : `${regionName} 시/군/구 선택`}
              </DrawerTitle>
            </div>

            {/* 현재 선택된 지역 */}

            {regionCode && (
              <div className="mt-2 flex items-center gap-1.5 text-left text-xs text-[var(--travel-ink-muted)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />

                <span>
                  {regionName}
                  {sigunguCode && ` / ${sigunguName}`}
                </span>
              </div>
            )}
          </DrawerHeader>

          {/* ------------------------------------------------ */}
          {/* 지역 목록 */}
          {/* ------------------------------------------------ */}

          <div className="max-h-[60vh] overflow-y-auto p-4">
            {mobileStep === "sido" ? (
              <ul className="space-y-1">
                {TRAVEL_REGION_CODES.map((region) => {
                  const isSelected =
                    region.code === "00"
                      ? !regionCode
                      : regionCode === region.code;

                  const button = (
                    <button
                      type="button"
                      onClick={() => handleRegionSelect(region)}
                      disabled={isLoading}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                          : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                      } disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      <span>{region.name}</span>

                      {isSelected && (
                        <Check
                          className="h-4 w-4 text-[var(--travel-accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );

                  return (
                    <li key={region.code}>
                      {region.code === "00" ? (
                        <DrawerClose asChild>{button}</DrawerClose>
                      ) : (
                        button
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <ul className="space-y-1">
                {/* 전체 */}

                <li>
                  <DrawerClose asChild>
                    <button
                      type="button"
                      onClick={() => handleSigunguSelect("")}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition-colors ${
                        sigunguCode === ""
                          ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                          : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                      }`}
                    >
                      <span>전체</span>

                      {sigunguCode === "" && (
                        <Check
                          className="h-4 w-4 text-[var(--travel-accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  </DrawerClose>
                </li>

                {/* 로딩 */}

                {isLoading ? (
                  <li className="px-4 py-8 text-center text-sm text-[var(--travel-ink-muted)]">
                    시/군/구를 불러오는 중...
                  </li>
                ) : sigunguList.length > 0 ? (
                  sigunguList.map((item) => {
                    const isSelected = sigunguCode === item.code;

                    return (
                      <li key={item.code}>
                        <DrawerClose asChild>
                          <button
                            type="button"
                            onClick={() => handleSigunguSelect(item.code)}
                            className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition-colors ${
                              isSelected
                                ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                                : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                            }`}
                          >
                            <span>{item.name}</span>

                            {isSelected && (
                              <Check
                                className="h-4 w-4 text-[var(--travel-accent)]"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        </DrawerClose>
                      </li>
                    );
                  })
                ) : (
                  <li className="px-4 py-8 text-center text-sm text-[var(--travel-ink-muted)]">
                    시/군/구 정보가 없습니다.
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
