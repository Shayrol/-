// 추가 취향 입력

interface Props {
  value: string;
  onChange: (value: string) => void;
}

const TravelAdditionalSample = [
  "바다 전망 카페를 좋아해요.",
  "걷는 시간이 적은 여행을 원해요.",
  "관광객이 적은 곳이면 좋겠어요.",
];

export default function TravelAdditionalStep({ value, onChange }: Props) {
  const onCLickSample = (value: string): void => {
    onChange(value);
  };

  return (
    <section className="flex w-full flex-col items-center justify-center gap-8">
      <div className="flex flex-col items-center justify-center gap-2.5 text-center">
        <h1 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-bold tracking-[-0.02em] text-[var(--travel-ink)]">
          더 들려주고 싶은 취향이 있나요?
        </h1>
        <p className="text-base text-[var(--travel-ink-muted)]">
          작은 취향도 좋은 여행을 만드는 중요한 단서가 돼요.
        </p>
      </div>

      <div className="flex w-full flex-col gap-2">
        <textarea
          aria-label="추가 여행 취향"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="예) 숨겨진 명소를 방문하고 싶어요."
          maxLength={300}
          className="flex h-44 w-full resize-none rounded-[var(--travel-radius-panel)] border border-[var(--travel-rule-strong)] bg-[var(--travel-paper-elevated)] p-5 text-base leading-relaxed text-[var(--travel-ink)] placeholder:text-[var(--travel-ink-muted)] transition-colors duration-150 focus:border-[var(--travel-accent)] focus:outline-none"
        />

        <div className="flex justify-end">
          <span className="text-xs tabular-nums text-[var(--travel-ink-muted)]">
            {value.length}/300
          </span>
        </div>
      </div>

      <div className="flex w-full flex-col items-start justify-center gap-2.5">
        <span className="text-xs font-medium text-[var(--travel-ink-muted)]">
          이렇게 적어보세요.
        </span>

        <div className="flex flex-wrap gap-2">
          {TravelAdditionalSample.map((el, index) => (
            <button
              key={index}
              type="button"
              onClick={() => onCLickSample(el)}
              className="flex min-h-9 cursor-pointer items-center justify-center rounded-full border border-[var(--travel-rule-strong)] bg-[var(--travel-paper-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--travel-ink-muted)] transition-colors duration-150 hover:border-[var(--travel-accent)] hover:bg-[var(--travel-accent-tint)]/40 hover:text-[var(--travel-accent)]"
            >
              + {el}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
