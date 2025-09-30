import React, { useMemo, useState } from "react";

function cn(...a) {
  return a.filter(Boolean).join(" ");
}

const errandSamples = [
  {
    id: "e1",
    title: "이마트 장보기 소량",
    distance: "650m",
    eta: "40분 내 도착",
    price: "₩3,000 수수료",
    rating: 4.9,
  },
  {
    id: "e2",
    title: "서브웨이 픽업 전달",
    distance: "1.2km",
    eta: "18:30 도착",
    price: "₩2,500 수수료",
    rating: 4.8,
  },
];

const crewSamples = [
  {
    id: "c1",
    type: "laundry",
    title: "오늘 20:00 빨래 픽업 크루",
    members: 3,
    max: 6,
    perPrice: "₩1,800/인",
    distance: "500m",
  },
  {
    id: "c2",
    type: "grocery",
    title: "생수/휴지 공동구매 (오늘 21:00)",
    members: 4,
    max: 6,
    perPrice: "₩1,500/인",
    distance: "1.1km",
  },
];

const programSamples = [
  {
    id: "m1",
    title: "기관 홍보 세미나: 지역 창업 안내",
    time: "오늘 19:00",
    slots: 2,
    max: 4,
    price: "무료",
    distance: "700m",
  },
  {
    id: "m2",
    title: "청년 지원 프로그램 오리엔테이션",
    time: "이번주 시작",
    slots: 12,
    max: 20,
    price: "무료",
    distance: "온라인",
  },
];

function Pill({ active, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs",
        active
          ? "border-[#0045AC] bg-[#0045AC] text-white"
          : "border-black/10 bg-white text-black/80"
      )}
    >
      {children}
    </span>
  );
}

function Card({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full text-left rounded-2xl border border-black/10 bg-white p-4 shadow-sm active:scale-[0.99]"
      aria-label="open-item"
    >
      {children}
    </button>
  );
}

function Progress({ value }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-black/10">
      <div
        className="h-full bg-[#0045AC]"
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}

export default function EveryCrewMini() {
  const [tab, setTab] = useState("errand");
  const [regionOpen, setRegionOpen] = useState(false);

  const title = useMemo(() => {
    if (tab === "errand") return "심부름";
    if (tab === "crew") return "OO크루";
    return "프로그램";
  }, [tab]);

  return (
    <div className="mx-auto w-full max-w-md bg-[#F7F8FA] text-[#0D0D0E]">
      <header className="sticky top-0 z-20 border-b border-black/10 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-black/10 px-3 py-2 text-sm"
            onClick={() => setRegionOpen((v) => !v)}
            aria-expanded={regionOpen}
          >
            <span className="i">📍</span>
            <span>신촌</span>
            <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden>
              <path d="M5 7l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <div className="text-center">
            <div className="text-xs text-black/60">에브리크루</div>
            <div className="text-base font-semibold">{title}</div>
          </div>
          <button
            className="rounded-xl border border-black/10 px-3 py-2 text-sm"
            aria-label="open-notifications"
          >
            🔔 알림
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3">
          <Pill active>오늘</Pill>
          <Pill>지금</Pill>
          <Pill>반경 1km</Pill>
          <Pill>평점 4.8+</Pill>
        </div>
      </header>

      {regionOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-black/10 bg-white p-3 text-sm">
          <div className="mb-2 font-medium">지역 선택</div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {["신촌", "이대", "홍대", "공덕", "마포", "합정", "망원", "연남", "상수"].map((r) => (
              <button
                key={r}
                className="rounded-lg border border-black/10 px-3 py-2 active:bg-[#0045AC]/5"
                onClick={() => setRegionOpen(false)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      <section className="mx-4 mt-4 grid grid-cols-3 gap-3">
        <button
          onClick={() => setTab("errand")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border text-sm",
            tab === "errand" ? "border-[#0045AC] bg-white" : "border-black/10 bg-white"
          )}
        >
          <span className="text-2xl">🤝</span>
          <span className="mt-1 font-medium">심부름</span>
        </button>
        <button
          onClick={() => setTab("crew")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border text-sm",
            tab === "crew" ? "border-[#0045AC] bg-white" : "border-black/10 bg-white"
          )}
        >
          <span className="text-2xl">👥</span>
          <span className="mt-1 font-medium">OO크루</span>
        </button>
        <button
          onClick={() => setTab("program")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border text-sm",
            tab === "program" ? "border-[#0045AC] bg-white" : "border-black/10 bg-white"
          )}
        >
          <span className="text-2xl">📣</span>
          <span className="mt-1 font-medium">프로그램</span>
        </button>
      </section>

      <main className="mt-3 space-y-3 px-4 pb-28">
        {tab === "errand" && (
          <>
            <button className="mb-1 w-full rounded-xl bg-[#0045AC] px-4 py-3 text-white">지금 부탁하기</button>
            {errandSamples.map((e) => (
              <Card key={e.id}>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-2xl">🏃‍♂️</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-semibold">{e.title}</div>
                    <div className="mt-1 text-sm text-black/60">{e.distance} · {e.eta}</div>
                    <div className="mt-2 flex items-center justify-between text-sm">
                      <span className="font-medium">{e.price}</span>
                      <span className="text-black/60">★ {e.rating}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "crew" && (
          <>
            <button className="mb-1 w-full rounded-xl bg-[#0045AC] px-4 py-3 text-white">근처 크루 만들기</button>
            {crewSamples.map((c) => {
              const fill = Math.round((c.members / c.max) * 100);
              return (
                <Card key={c.id}>
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 text-2xl">{c.type === "laundry" ? "🧺" : "🛒"}</div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[15px] font-semibold">{c.title}</div>
                      <div className="mt-1 text-sm text-black/60">{c.distance} · 참여 {c.members}/{c.max} · {c.perPrice}</div>
                      <div className="mt-2">
                        <Progress value={fill} />
                      </div>
                      <div className="mt-2 flex items-center justify-end gap-2 text-sm">
                        <button className="rounded-lg border border-black/10 px-3 py-1.5">공유</button>
                        <button className="rounded-lg bg-[#0045AC] px-3 py-1.5 text-white">참여하기</button>
                      </div>
                    </div>
                  </div>
                </Card>
              );
            })}
          </>
        )}

        {tab === "program" && (
          <>
            <div className="mb-1 grid grid-cols-2 gap-2">
              <button className="rounded-xl border border-black/10 bg-white px-4 py-3 text-sm">전체 일정 보기</button>
              <button className="rounded-xl bg-[#0045AC] px-4 py-3 text-sm text-white">프로그램 등록</button>
            </div>
            {programSamples.map((m) => (
              <Card key={m.id}>
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-2xl">🎫</div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-semibold">{m.title}</div>
                    <div className="mt-1 text-sm text-black/60">{m.time} · 모집 {m.slots}/{m.max} · {m.price}</div>
                    <div className="mt-2 flex items-center justify-end gap-2 text-sm">
                      <button className="rounded-lg border border-black/10 px-3 py-1.5">상세</button>
                      <button className="rounded-lg bg-[#0045AC] px-3 py-1.5 text-white">신청하기</button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            <div className="rounded-2xl border border-dashed border-black/15 p-4 text-sm text-black/70">
              프로그램 참여안내 · 취소/환불 규정 · 유의사항은 상세에서 확인하세요.
            </div>
          </>
        )}
      </main>

      <div className="fixed bottom-20 right-5 z-30">
        <button
          className="rounded-full bg-[#0045AC] px-5 py-3 text-white shadow-lg"
          aria-label="primary-action"
          onClick={() => {
            if (tab === "errand") alert("심부름 작성 시작");
            else if (tab === "crew") alert("크루 만들기 시작");
            else alert("프로그램 등록 시작");
          }}
        >
          {tab === "errand" ? "심부름 부탁" : tab === "crew" ? "크루 만들기" : "프로그램 등록"}
        </button>
      </div>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-black/10 bg-white/95 px-2 py-2">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1 text-center text-xs">
          <button
            className={cn("rounded-xl px-2 py-2", tab === "errand" && "bg-[#0045AC]/5 text-[#0045AC]")}
            onClick={() => setTab("errand")}
            aria-label="go-home"
          >
            🏠
            <div>홈</div>
          </button>
          <button
            className={cn("rounded-xl px-2 py-2", tab === "crew" && "bg-[#0045AC]/5 text-[#0045AC]")}
            onClick={() => setTab("crew")}
          >
            👥
            <div>내 크루</div>
          </button>
          <button
            className={cn("rounded-xl px-2 py-2", tab === "program" && "bg-[#0045AC]/5 text-[#0045AC]")}
            onClick={() => setTab("program")}
          >
            📣
            <div>프로그램</div>
          </button>
          <button className="rounded-xl px-2 py-2" aria-label="open-my">
            🙋‍♀️
            <div>마이</div>
          </button>
        </div>
      </nav>
    </div>
  );
}
