function SkeletonBlock({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-[var(--travel-paper-well)] ${className}`}
    />
  );
}

export default function TravelDetailLoading() {
  return (
    <div className="flex w-full flex-col items-center">
      {/* 상단: 브레드크럼, 카테고리/제목/주소, 이미지 갤러리 */}
      <section className="w-full pt-5 pb-12 sm:pt-7 sm:pb-16">
        <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-6 px-[var(--travel-gutter)]">
          <div className="flex flex-col gap-3">
            {/* 브레드크럼 스켈레톤 */}
            <div className="flex items-center gap-2">
              <SkeletonBlock className="h-4 w-8" />
              <SkeletonBlock className="h-3.5 w-3.5 rounded-full" />
              <SkeletonBlock className="h-4 w-20" />
              <SkeletonBlock className="h-3.5 w-3.5 rounded-full" />
              <SkeletonBlock className="h-4 w-36" />
            </div>

            {/* 카테고리, 제목, 주소 스켈레톤 */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end sm:gap-6">
              <div className="min-w-0 flex-1 space-y-2.5">
                <div className="flex items-center gap-2">
                  <SkeletonBlock className="h-4 w-16" />
                  <SkeletonBlock className="h-4 w-20" />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <SkeletonBlock className="h-10 w-64 sm:h-12 sm:w-80" />
                  <SkeletonBlock className="h-6 w-14 rounded-full" />
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:justify-end">
                <SkeletonBlock className="h-4 w-4 rounded-full shrink-0" />
                <SkeletonBlock className="h-4 w-48 sm:w-56" />
              </div>
            </div>
          </div>

          {/* 대표 이미지 갤러리 스켈레톤 */}
          <SkeletonBlock className="aspect-[16/9] max-h-[540px] w-full rounded-[var(--travel-radius-panel)]" />
        </div>
      </section>

      {/* 이용 안내 섹션 스켈레톤 */}
      <section className="w-full border-y border-[var(--travel-rule)] bg-[var(--travel-paper-elevated)] py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-[var(--travel-container)] flex-col gap-6 px-[var(--travel-gutter)]">
          <SkeletonBlock className="h-8 w-32 bg-[var(--travel-paper-well)]" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 rounded-xl border border-[var(--travel-rule)] p-4"
              >
                <SkeletonBlock className="h-4 w-20" />
                <SkeletonBlock className="h-5 w-4/5" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 장소 설명 및 지도 섹션 스켈레톤 */}
      <section className="w-full pt-14 pb-16 sm:pt-20 sm:pb-24">
        <div className="mx-auto grid w-full max-w-[var(--travel-container)] grid-cols-1 items-start gap-10 px-[var(--travel-gutter)] lg:grid-cols-12 lg:gap-12">
          {/* 이곳의 이야기 */}
          <article className="flex w-full flex-col items-start gap-5 lg:col-span-7">
            <SkeletonBlock className="h-9 w-40" />
            <div className="w-full space-y-3">
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-11/12" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-4/5" />
              <SkeletonBlock className="h-4 w-9/12" />
            </div>
          </article>

          {/* 위치 안내 카드 + 지도 */}
          <aside className="flex w-full flex-col overflow-hidden rounded-[var(--travel-radius-panel)] bg-[var(--travel-paper-well)] lg:col-span-5">
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5">
              <SkeletonBlock className="h-7 w-28 bg-[var(--travel-paper-elevated)]" />
              <SkeletonBlock className="h-9 w-24 rounded-full bg-[var(--travel-paper-elevated)]" />
            </div>

            <SkeletonBlock className="aspect-video w-full rounded-none bg-[var(--travel-paper-elevated)]/70" />

            <div className="flex flex-col gap-2 px-5 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-2">
                <SkeletonBlock className="h-4 w-4 rounded-full shrink-0 bg-[var(--travel-paper-elevated)]" />
                <SkeletonBlock className="h-4 w-3/4 bg-[var(--travel-paper-elevated)]" />
              </div>
              <SkeletonBlock className="ml-6 h-3.5 w-44 bg-[var(--travel-paper-elevated)]" />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
