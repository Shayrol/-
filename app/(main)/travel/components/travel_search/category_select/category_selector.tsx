"use client";

import { TRAVEL_CATEGORY_CODES } from "@/app/service/travel/travel_code/code.list";
import { CategoryCode } from "@/app/service/travel/travel_code/code.types";

import { Check, ChevronDown } from "lucide-react";

interface RegionSelectProps {
  category1: string;
  category2: string;
  onCategory2Change: (category: string) => void;
  isLoading: boolean;
  handleCategory1Select: (category: CategoryCode) => void;
  category2List: CategoryCode[];
  onOpenChange: () => void;
}

export default function CategorySelector({
  category1,
  category2,
  onCategory2Change,
  isLoading,
  handleCategory1Select,
  category2List,
  onOpenChange,
}: RegionSelectProps) {
  const currentCategory1Name =
    TRAVEL_CATEGORY_CODES.find((category) => category.code === category1)
      ?.name ?? "전체";

  return (
    <div className="hidden w-full md:block">
      {/* 카테고리 선택 영역 */}

      <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-[var(--travel-rule)] bg-[var(--travel-paper)]">
        <div className="flex flex-col border-r border-[var(--travel-rule)]">
          <div className="flex items-center justify-between border-b border-[var(--travel-rule)] bg-[var(--travel-paper-well)] px-4 py-3">
            <div>
              <p className="text-sm font-medium text-[var(--travel-ink)]">
                카테고리
              </p>

              <p className="mt-0.5 text-xs text-[var(--travel-ink-muted)]">
                카테고리를 선택하세요
              </p>
            </div>

            <ChevronDown
              className="h-4 w-4 text-[var(--travel-ink-muted)]"
              aria-hidden="true"
            />
          </div>

          <ul className="max-h-72 space-y-0.5 overflow-y-auto p-2">
            {TRAVEL_CATEGORY_CODES.map((category) => {
              const isSelected =
                category.code === "00"
                  ? !category1
                  : category1 === category.code;

              return (
                <li key={category.code}>
                  <button
                    type="button"
                    onClick={() => handleCategory1Select(category)}
                    disabled={isLoading}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                        : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                    } disabled:cursor-not-allowed disabled:opacity-50`}
                  >
                    <span>{category.name}</span>

                    {isSelected && (
                      <Check
                        className="h-4 w-4 text-[var(--travel-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col bg-[var(--travel-paper)]">
          <div className="flex items-center justify-between border-b border-[var(--travel-rule)] bg-[var(--travel-paper-well)] px-4 py-3">
            <div>
              <p className="text-sm font-medium text-[var(--travel-ink)]">
                상세 카테고리
              </p>

              <p className="mt-0.5 text-xs text-[var(--travel-ink-muted)]">
                {category1
                  ? `${currentCategory1Name}의 상세 카테고리`
                  : "첫 번째 카테고리를 먼저 선택하세요"}
              </p>
            </div>

            {category1 && (
              <span className="rounded-full bg-[var(--travel-accent-tint)]/70 px-2.5 py-0.5 text-xs font-medium text-[var(--travel-accent)]">
                {currentCategory1Name}
              </span>
            )}
          </div>

          <ul className="max-h-72 space-y-0.5 overflow-y-auto p-2">
            {isLoading ? (
              <li className="flex min-h-48 items-center justify-center px-3 text-sm text-[var(--travel-ink-muted)]">
                상세 카테고리 불러오는 중...
              </li>
            ) : category2List.length > 0 ? (
              <>
                {/* 전체 */}
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      onCategory2Change("");
                      onOpenChange();
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      !category2
                        ? "bg-[var(--travel-accent-tint)]/60 font-medium text-[var(--travel-accent)]"
                        : "text-[var(--travel-ink)] hover:bg-[var(--travel-paper-well)]"
                    }`}
                  >
                    <span>전체</span>

                    {!category2 && (
                      <Check
                        className="h-4 w-4 text-[var(--travel-accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                </li>

                {/* 상세 카테고리 */}
                {category2List.map((item) => {
                  const isSelected = category2 === item.code;

                  return (
                    <li key={item.code}>
                      <button
                        type="button"
                        onClick={() => {
                          onCategory2Change(item.code);
                          onOpenChange();
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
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
                    </li>
                  );
                })}
              </>
            ) : (
              <li className="flex min-h-48 items-center justify-center px-3 text-center text-sm text-[var(--travel-ink-muted)]">
                첫 번째 카테고리를 먼저 선택하면
                <br />
                상세 카테고리를 선택할 수 있습니다.
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
