"use client";

import { TRAVEL_CATEGORY_CODES } from "@/app/service/travel/travel_code/code.list";
import { CategoryCode } from "@/app/service/travel/travel_code/code.types";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ArrowLeft, Check, ChevronRight, Map } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface RegionSelectorMProps {
  categoryCode1: string;
  categoryName1: string;
  categoryCode2: string;
  categoryName2: string;
  mobileStep: string;
  setMobileStep: Dispatch<SetStateAction<"ct1" | "ct2">>;
  handleCategory1Select: (category: CategoryCode) => void;
  isLoading: boolean;
  handleCategory2Select: (code: string) => void;
  category2List: CategoryCode[];
}

export default function CategorySelectorM({
  categoryCode1,
  categoryName1,
  categoryCode2,
  categoryName2,
  mobileStep,
  setMobileStep,
  handleCategory1Select,
  isLoading,
  handleCategory2Select,
  category2List,
}: RegionSelectorMProps) {
  const handleDrawerOpenChange = (open: boolean) => {
    if (open) {
      setMobileStep(categoryCode1 ? "ct2" : "ct1");

      return;
    }

    // 닫힌 뒤 다음 상태를 위한 초기화
    setMobileStep("ct1");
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
            <Map
              className="h-4 w-4 shrink-0 text-[var(--travel-accent)]"
              aria-hidden="true"
            />

            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              {categoryCode1 ? (
                <>
                  <span className="font-medium text-[var(--travel-accent)]">
                    {categoryName1}
                  </span>

                  <span className="text-[var(--travel-rule-strong)]">/</span>

                  <span className="truncate text-[var(--travel-ink)]">
                    {categoryCode2 ? categoryName2 : "전체"}
                  </span>
                </>
              ) : (
                <span className="text-[var(--travel-ink-muted)]">
                  전체 카테고리
                </span>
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
              {mobileStep === "ct2" && (
                <button
                  type="button"
                  onClick={() => setMobileStep("ct1")}
                  aria-label="카테고리 선택으로 돌아가기"
                  className="-ml-1 rounded-md p-1.5 text-[var(--travel-ink-muted)] transition-colors hover:bg-[var(--travel-paper-well)] hover:text-[var(--travel-ink)]"
                >
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <DrawerTitle className="text-base font-bold text-[var(--travel-ink)]">
                {mobileStep === "ct1" ? "카테고리 선택" : `${categoryName1}`}
              </DrawerTitle>
            </div>

            {/* 현재 선택된 카테고리 */}

            {categoryCode1 && (
              <div className="mt-2 flex items-center gap-1.5 text-left text-xs text-[var(--travel-ink-muted)]">
                <Map className="h-3.5 w-3.5" aria-hidden="true" />

                <span>
                  {categoryName1}
                  {categoryCode2 && ` / ${categoryName2}`}
                </span>
              </div>
            )}
          </DrawerHeader>

          {/* ------------------------------------------------ */}
          {/* 카테고리 목록 */}
          {/* ------------------------------------------------ */}

          <div className="max-h-[60vh] overflow-y-auto p-4">
            {mobileStep === "ct1" ? (
              <ul className="space-y-1">
                {TRAVEL_CATEGORY_CODES.map((ct) => {
                  const isSelected =
                    ct.code === "00"
                      ? !categoryCode1
                      : categoryCode1 === ct.code;

                  const button = (
                    <button
                      type="button"
                      onClick={() => handleCategory1Select(ct)}
                      disabled={isLoading}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                          : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                      } disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      <span>{ct.name}</span>

                      {isSelected && (
                        <Check
                          className="h-4 w-4 text-[var(--travel-accent)]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );

                  return (
                    <li key={ct.code}>
                      {ct.code === "00" ? (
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
                      onClick={() => handleCategory2Select("")}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-4 py-3.5 text-left text-sm transition-colors ${
                        categoryCode2 === ""
                          ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                          : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                      }`}
                    >
                      <span>전체</span>

                      {categoryCode2 === "" && (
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
                    카테고리 불러오는 중...
                  </li>
                ) : category2List.length > 0 ? (
                  category2List.map((item) => {
                    const isSelected = categoryCode2 === item.code;

                    return (
                      <li key={item.code}>
                        <DrawerClose asChild>
                          <button
                            type="button"
                            onClick={() => handleCategory2Select(item.code)}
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
                    카테고리 정보가 없습니다.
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
