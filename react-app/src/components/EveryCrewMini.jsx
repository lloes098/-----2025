import React, { useMemo, useState } from "react";

function cn(...a) {
  return a.filter(Boolean).join(" ");
}

// SVG Icons
const HomeIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

const UsersIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

const CalendarIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const UserIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const PackageIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16.5 9.4l-9-5.19" />
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

const ShoppingIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const RunningIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TicketIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z" />
    <path d="M13 5v2" />
    <path d="M13 17v2" />
    <path d="M13 11v2" />
  </svg>
);

const BellIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const LocationIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const ArrowLeftIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12" />
    <polyline points="12 19 5 12 12 5" />
  </svg>
);

const MenuIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

const LaundryIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h18v18H3z" />
    <path d="M3 9h18" />
    <circle cx="9" cy="6" r="1" />
    <circle cx="15" cy="6" r="1" />
    <path d="M9 12v6" />
    <path d="M15 12v6" />
  </svg>
);

const GroceryIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="20" cy="21" r="1" />
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
  </svg>
);

const OtherIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
    <line x1="12" y1="22.08" x2="12" y2="12" />
  </svg>
);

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
        "inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200",
        active
          ? "border-[#0045AC] bg-gradient-to-r from-[#0045AC] to-[#0066CC] text-white shadow-sm shadow-[#0045AC]/20"
          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50"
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
      className="w-full text-left rounded-2xl border border-gray-200 bg-white p-5 shadow-sm hover:shadow-md hover:border-gray-300 transition-all duration-200 active:scale-[0.98]"
      aria-label="open-item"
    >
      {children}
    </button>
  );
}

function Progress({ value }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className="h-full bg-gradient-to-r from-[#0045AC] to-[#0066CC] rounded-full transition-all duration-500"
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}

export default function EveryCrewMini() {
  const [tab, setTab] = useState("errand");
  const [regionOpen, setRegionOpen] = useState(false);
  const [showRequestPage, setShowRequestPage] = useState(false);
  const [showCrewPage, setShowCrewPage] = useState(false);
  const [showMyPage, setShowMyPage] = useState(false);
  const [showProgramPage, setShowProgramPage] = useState(false);
  const [showDetailPage, setShowDetailPage] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [requestForm, setRequestForm] = useState({
    title: "",
    description: "",
    location: "",
    price: "",
    deadline: "",
  });
  const [crewForm, setCrewForm] = useState({
    title: "",
    description: "",
    location: "",
    maxMembers: "",
    pricePerPerson: "",
    deadline: "",
    type: "grocery",
  });
  const [programForm, setProgramForm] = useState({
    title: "",
    description: "",
    location: "",
    maxSlots: "",
    price: "",
    date: "",
    time: "",
  });

  const title = useMemo(() => {
    if (tab === "errand") return "심부름";
    if (tab === "crew") return "OO크루";
    return "프로그램";
  }, [tab]);

  // 상세 정보 페이지
  if (showDetailPage && selectedItem) {
    return (
      <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => {
                setShowDetailPage(false);
                setSelectedItem(null);
              }}
              className="rounded-xl p-2 hover:bg-gray-100 transition-colors"
              aria-label="뒤로가기"
            >
              <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <div className="text-base font-bold text-gray-900">상세 정보</div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 space-y-6 pb-28">
          {/* 아이템 정보 카드 */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                {tab === "errand" && <RunningIcon className="w-8 h-8 text-[#0045AC]" />}
                {tab === "crew" && selectedItem.type === "laundry" && <LaundryIcon className="w-8 h-8 text-[#0045AC]" />}
                {tab === "crew" && selectedItem.type === "grocery" && <ShoppingIcon className="w-8 h-8 text-[#0045AC]" />}
                {tab === "crew" && selectedItem.type === "other" && <OtherIcon className="w-8 h-8 text-[#0045AC]" />}
                {tab === "program" && <TicketIcon className="w-8 h-8 text-[#0045AC]" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xl font-bold text-gray-900 mb-2">{selectedItem.title}</div>
                {tab === "errand" && (
                  <>
                    <div className="text-sm text-gray-600 mb-2">{selectedItem.distance} · {selectedItem.eta}</div>
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-gray-900">{selectedItem.price}</span>
                      <span className="flex items-center gap-1 text-amber-500 font-medium">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {selectedItem.rating}
                      </span>
                    </div>
                  </>
                )}
                {tab === "crew" && (
                  <>
                    <div className="text-sm text-gray-600 mb-3">{selectedItem.distance} · 참여 {selectedItem.members}/{selectedItem.max} · {selectedItem.perPrice}</div>
                    <div className="mb-3">
                      <Progress value={Math.round((selectedItem.members / selectedItem.max) * 100)} />
                      <div className="mt-1 text-xs text-gray-500">{Math.round((selectedItem.members / selectedItem.max) * 100)}% 참여</div>
                    </div>
                  </>
                )}
                {tab === "program" && (
                  <>
                    <div className="text-sm text-gray-600 mb-2">{selectedItem.time} · 모집 {selectedItem.slots}/{selectedItem.max} · {selectedItem.price}</div>
                    <div className="text-sm text-gray-600">{selectedItem.distance}</div>
                  </>
                )}
              </div>
            </div>

            {/* 상세 설명 */}
            <div className="pt-6 border-t border-gray-200">
              <div className="text-sm font-semibold text-gray-900 mb-2">상세 설명</div>
              <div className="text-sm text-gray-600 leading-relaxed">
                {tab === "errand" && "심부름에 대한 자세한 설명이 여기에 표시됩니다. 요청사항, 특별한 주의사항 등을 확인할 수 있습니다."}
                {tab === "crew" && "크루에 대한 자세한 설명이 여기에 표시됩니다. 모집 조건, 참여 방법, 일정 등을 확인할 수 있습니다."}
                {tab === "program" && "프로그램에 대한 자세한 설명이 여기에 표시됩니다. 프로그램 내용, 일정, 참가 조건 등을 확인할 수 있습니다."}
              </div>
            </div>
          </div>

          {/* 위치 정보 */}
          <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <LocationIcon className="w-5 h-5 text-[#0045AC]" />
              <div>
                <div className="text-sm font-semibold text-gray-900">위치</div>
                <div className="text-sm text-gray-600 mt-0.5">신촌 이마트</div>
              </div>
            </div>
          </div>

          {/* 액션 버튼 */}
          <div className="space-y-3 pt-4">
            {tab === "errand" && (
              <button className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]">
                심부름 신청하기
              </button>
            )}
            {tab === "crew" && (
              <button className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]">
                크루 참여하기
              </button>
            )}
            {tab === "program" && (
              <button className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]">
                프로그램 신청하기
              </button>
            )}
            <button className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
              공유하기
            </button>
          </div>
        </main>
      </div>
    );
  }

  // 프로그램 등록 페이지
  if (showProgramPage) {
    return (
      <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => setShowProgramPage(false)}
              className="rounded-xl p-2 hover:bg-gray-100 transition-colors"
              aria-label="뒤로가기"
            >
              <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <div className="text-base font-bold text-gray-900">프로그램 등록</div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 space-y-5 pb-28">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              프로그램 제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={programForm.title}
              onChange={(e) => setProgramForm({ ...programForm, title: e.target.value })}
              placeholder="예: 건강한 식습관 만들기"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              상세 설명
            </label>
            <textarea
              value={programForm.description}
              onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })}
              placeholder="프로그램에 대한 자세한 설명을 입력해주세요"
              rows={5}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              위치/주소 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LocationIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
              <input
                type="text"
                value={programForm.location}
                onChange={(e) => setProgramForm({ ...programForm, location: e.target.value })}
                placeholder="예: 신촌 문화센터"
                className="w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all relative z-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                모집 인원 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={programForm.maxSlots}
                onChange={(e) => setProgramForm({ ...programForm, maxSlots: e.target.value })}
                placeholder="0"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                참가비
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₩</span>
                <input
                  type="number"
                  value={programForm.price}
                  onChange={(e) => setProgramForm({ ...programForm, price: e.target.value })}
                  placeholder="0"
                  className="w-full rounded-xl border border-gray-200 bg-white pl-8 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                날짜 <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={programForm.date}
                onChange={(e) => setProgramForm({ ...programForm, date: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                시간 <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={programForm.time}
                onChange={(e) => setProgramForm({ ...programForm, time: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                if (!programForm.title || !programForm.location || !programForm.maxSlots || !programForm.date || !programForm.time) {
                  alert("필수 항목을 입력해주세요");
                  return;
                }
                alert("프로그램이 등록되었습니다!");
                setShowProgramPage(false);
                setProgramForm({ title: "", description: "", location: "", maxSlots: "", price: "", date: "", time: "" });
              }}
              className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]"
            >
              프로그램 등록하기
            </button>
          </div>

          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-4 text-xs text-gray-600 leading-relaxed">
            <div className="font-semibold mb-1">안내사항</div>
            <ul className="space-y-1 list-disc list-inside">
              <li>프로그램은 최소 인원이 모여야 진행됩니다</li>
              <li>참가비는 프로그램 시작 전에 결제됩니다</li>
              <li>취소 시 규정에 따라 수수료가 발생할 수 있습니다</li>
              <li>프로그램 내용은 검토 후 승인됩니다</li>
            </ul>
          </div>
        </main>
      </div>
    );
  }

  // 마이 페이지
  if (showMyPage) {
    return (
      <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => setShowMyPage(false)}
              className="rounded-xl p-2 hover:bg-gray-100 transition-colors"
              aria-label="뒤로가기"
            >
              <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <div className="text-base font-bold text-gray-900">마이 페이지</div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 space-y-6 pb-28">
          {/* 프로필 섹션 */}
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gray-200 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#0045AC] to-[#0066CC] flex items-center justify-center">
              <UserIcon className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="text-lg font-bold text-gray-900">사용자</div>
              <div className="text-sm text-gray-600 mt-0.5">user@example.com</div>
            </div>
            <button className="rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
              프로필 수정
            </button>
          </div>

          {/* 내 활동 */}
          <div>
            <div className="text-sm font-semibold text-gray-900 mb-3">내 활동</div>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                    <PackageIcon className="w-5 h-5 text-[#0045AC]" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-gray-900">내 심부름</div>
                    <div className="text-xs text-gray-500">등록한 심부름 보기</div>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                    <UsersIcon className="w-5 h-5 text-[#0045AC]" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-gray-900">내 크루</div>
                    <div className="text-xs text-gray-500">참여한 크루 보기</div>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                    <TicketIcon className="w-5 h-5 text-[#0045AC]" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-semibold text-gray-900">내 프로그램</div>
                    <div className="text-xs text-gray-500">신청한 프로그램 보기</div>
                  </div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* 설정 */}
          <div>
            <div className="text-sm font-semibold text-gray-900 mb-3">설정</div>
            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <BellIcon className="w-5 h-5 text-gray-600" />
                  <div className="text-sm font-medium text-gray-900">알림 설정</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <LocationIcon className="w-5 h-5 text-gray-600" />
                  <div className="text-sm font-medium text-gray-900">지역 설정</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <div className="text-sm font-medium text-gray-900">개인정보 보호</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-gray-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <div className="text-sm font-medium text-gray-900">고객센터</div>
                </div>
                <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>

          {/* 로그아웃 */}
          <div className="pt-4">
            <button className="w-full rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100 transition-all duration-200">
              로그아웃
            </button>
          </div>
        </main>
      </div>
    );
  }

  // 근처 크루 만들기 페이지
  if (showCrewPage) {
    return (
      <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => setShowCrewPage(false)}
              className="rounded-xl p-2 hover:bg-gray-100 transition-colors"
              aria-label="뒤로가기"
            >
              <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <div className="text-base font-bold text-gray-900">크루 만들기</div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 space-y-5 pb-28">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              크루 제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={crewForm.title}
              onChange={(e) => setCrewForm({ ...crewForm, title: e.target.value })}
              placeholder="예: 오늘 20:00 빨래 픽업 크루"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              크루 타입
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setCrewForm({ ...crewForm, type: "laundry" })}
                className={cn(
                  "rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all flex flex-col items-center gap-1.5",
                  crewForm.type === "laundry"
                    ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 text-[#0045AC]"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                )}
              >
                <LaundryIcon className={cn("w-4 h-4 transition-colors", crewForm.type === "laundry" ? "text-[#0045AC]" : "text-gray-400")} />
                <span className="text-xs">빨래</span>
              </button>
              <button
                onClick={() => setCrewForm({ ...crewForm, type: "grocery" })}
                className={cn(
                  "rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all flex flex-col items-center gap-1.5",
                  crewForm.type === "grocery"
                    ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 text-[#0045AC]"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                )}
              >
                <GroceryIcon className={cn("w-4 h-4 transition-colors", crewForm.type === "grocery" ? "text-[#0045AC]" : "text-gray-400")} />
                <span className="text-xs">장보기</span>
              </button>
              <button
                onClick={() => setCrewForm({ ...crewForm, type: "other" })}
                className={cn(
                  "rounded-xl border-2 px-3 py-2.5 text-sm font-medium transition-all flex flex-col items-center gap-1.5",
                  crewForm.type === "other"
                    ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 text-[#0045AC]"
                    : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                )}
              >
                <OtherIcon className={cn("w-4 h-4 transition-colors", crewForm.type === "other" ? "text-[#0045AC]" : "text-gray-400")} />
                <span className="text-xs">기타</span>
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              상세 설명
            </label>
            <textarea
              value={crewForm.description}
              onChange={(e) => setCrewForm({ ...crewForm, description: e.target.value })}
              placeholder="크루에 대한 자세한 설명을 입력해주세요"
              rows={5}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              위치/주소 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LocationIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
              <input
                type="text"
                value={crewForm.location}
                onChange={(e) => setCrewForm({ ...crewForm, location: e.target.value })}
                placeholder="예: 신촌 이마트"
                className="w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all relative z-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                최대 인원 <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={crewForm.maxMembers}
                onChange={(e) => setCrewForm({ ...crewForm, maxMembers: e.target.value })}
                placeholder="6"
                min="2"
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                인당 가격
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₩</span>
                <input
                  type="number"
                  value={crewForm.pricePerPerson}
                  onChange={(e) => setCrewForm({ ...crewForm, pricePerPerson: e.target.value })}
                  placeholder="0"
                  className="w-full rounded-xl border border-gray-200 bg-white pl-8 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              마감 시간
            </label>
            <input
              type="time"
              value={crewForm.deadline}
              onChange={(e) => setCrewForm({ ...crewForm, deadline: e.target.value })}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
            />
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                if (!crewForm.title || !crewForm.location || !crewForm.maxMembers) {
                  alert("필수 항목을 입력해주세요");
                  return;
                }
                alert("크루가 등록되었습니다!");
                setShowCrewPage(false);
                setCrewForm({ title: "", description: "", location: "", maxMembers: "", pricePerPerson: "", deadline: "", type: "grocery" });
              }}
              className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]"
            >
              크루 등록하기
            </button>
          </div>

          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-4 text-xs text-gray-600 leading-relaxed">
            <div className="font-semibold mb-1">안내사항</div>
            <ul className="space-y-1 list-disc list-inside">
              <li>크루는 최소 2명부터 시작할 수 있습니다</li>
              <li>인원이 모이면 자동으로 크루가 시작됩니다</li>
              <li>참여비는 크루 시작 전에 결제됩니다</li>
              <li>취소 시 규정에 따라 수수료가 발생할 수 있습니다</li>
            </ul>
          </div>
        </main>
      </div>
    );
  }

  // 지금 부탁하기 페이지
  if (showRequestPage) {
    return (
      <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
        <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
          <div className="flex items-center gap-3 px-4 py-3.5">
            <button
              onClick={() => setShowRequestPage(false)}
              className="rounded-xl p-2 hover:bg-gray-100 transition-colors"
              aria-label="뒤로가기"
            >
              <ArrowLeftIcon className="w-5 h-5 text-gray-700" />
            </button>
            <div className="flex-1">
              <div className="text-base font-bold text-gray-900">심부름 부탁하기</div>
            </div>
          </div>
        </header>

        <main className="px-4 py-6 space-y-5 pb-28">
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              심부름 제목 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={requestForm.title}
              onChange={(e) => setRequestForm({ ...requestForm, title: e.target.value })}
              placeholder="예: 이마트 장보기"
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              상세 설명
            </label>
            <textarea
              value={requestForm.description}
              onChange={(e) => setRequestForm({ ...requestForm, description: e.target.value })}
              placeholder="심부름에 대한 자세한 설명을 입력해주세요"
              rows={5}
              className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              위치/주소 <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <LocationIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 z-10 pointer-events-none" />
              <input
                type="text"
                value={requestForm.location}
                onChange={(e) => setRequestForm({ ...requestForm, location: e.target.value })}
                placeholder="예: 신촌 이마트"
                className="w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all relative z-0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                예상 수수료
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₩</span>
                <input
                  type="number"
                  value={requestForm.price}
                  onChange={(e) => setRequestForm({ ...requestForm, price: e.target.value })}
                  placeholder="0"
                  className="w-full rounded-xl border border-gray-200 bg-white pl-8 pr-4 py-3 text-gray-900 placeholder-gray-400 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                마감 시간
              </label>
              <input
                type="time"
                value={requestForm.deadline}
                onChange={(e) => setRequestForm({ ...requestForm, deadline: e.target.value })}
                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 focus:border-[#0045AC] focus:ring-2 focus:ring-[#0045AC]/20 outline-none transition-all"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => {
                if (!requestForm.title || !requestForm.location) {
                  alert("필수 항목을 입력해주세요");
                  return;
                }
                alert("심부름이 등록되었습니다!");
                setShowRequestPage(false);
                setRequestForm({ title: "", description: "", location: "", price: "", deadline: "" });
              }}
              className="w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-4 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]"
            >
              심부름 등록하기
            </button>
          </div>

          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-4 text-xs text-gray-600 leading-relaxed">
            <div className="font-semibold mb-1">안내사항</div>
            <ul className="space-y-1 list-disc list-inside">
              <li>심부름은 등록 후 수락자가 나타나면 진행됩니다</li>
              <li>수수료는 심부름 완료 후 결제됩니다</li>
              <li>취소 시 규정에 따라 수수료가 발생할 수 있습니다</li>
            </ul>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md bg-gradient-to-b from-gray-50 to-white text-gray-900 min-h-screen">
      <header className="sticky top-0 z-20 border-b border-gray-200 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3.5">
          <button
            className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm whitespace-nowrap"
            onClick={() => setRegionOpen((v) => !v)}
            aria-expanded={regionOpen}
          >
            <LocationIcon className="w-5 h-5 text-[#0045AC]" />
            <span className="whitespace-nowrap">신촌</span>
            <svg width="14" height="14" viewBox="0 0 20 20" aria-hidden className="text-gray-400 flex-shrink-0">
              <path d="M5 7l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
          <div className="text-center">
            <div className="text-xs text-gray-500 font-medium">에브리크루</div>
            <div className="text-base font-bold text-gray-900">{title}</div>
          </div>
          <button
            className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm flex items-center gap-1.5"
            aria-label="open-notifications"
          >
            <BellIcon />
            <span className="hidden sm:inline">알림</span>
          </button>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto px-4 pb-3 scrollbar-hide">
          <Pill active>오늘</Pill>
          <Pill>지금</Pill>
          <Pill>반경 1km</Pill>
          <Pill>평점 4.8+</Pill>
        </div>
      </header>

      {regionOpen && (
        <div className="mx-4 mt-3 rounded-2xl border border-gray-200 bg-white p-4 text-sm shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="mb-3 font-semibold text-gray-900">지역 선택</div>
          <div className="grid grid-cols-3 gap-2 text-center">
            {["신촌", "이대", "홍대", "공덕", "마포", "합정", "망원", "연남", "상수"].map((r) => (
              <button
                key={r}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 font-medium text-gray-700 hover:border-[#0045AC] hover:bg-[#0045AC]/5 hover:text-[#0045AC] transition-all duration-200 active:scale-95"
                onClick={() => setRegionOpen(false)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      )}

      <section className="mx-4 mt-5 grid grid-cols-3 gap-3">
        <button
          onClick={() => setTab("errand")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border-2 text-sm transition-all duration-200",
            tab === "errand" 
              ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 shadow-md shadow-[#0045AC]/10" 
              : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
          )}
        >
          <div className={cn("mb-2 transition-colors", tab === "errand" ? "text-[#0045AC]" : "text-gray-400")}>
            <PackageIcon />
          </div>
          <span className={cn("font-semibold", tab === "errand" ? "text-[#0045AC]" : "text-gray-700")}>심부름</span>
        </button>
        <button
          onClick={() => setTab("crew")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border-2 text-sm transition-all duration-200",
            tab === "crew" 
              ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 shadow-md shadow-[#0045AC]/10" 
              : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
          )}
        >
          <div className={cn("mb-2 transition-colors", tab === "crew" ? "text-[#0045AC]" : "text-gray-400")}>
            <UsersIcon />
          </div>
          <span className={cn("font-semibold", tab === "crew" ? "text-[#0045AC]" : "text-gray-700")}>OO크루</span>
        </button>
        <button
          onClick={() => setTab("program")}
          className={cn(
            "flex aspect-square flex-col items-center justify-center rounded-2xl border-2 text-sm transition-all duration-200",
            tab === "program" 
              ? "border-[#0045AC] bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 shadow-md shadow-[#0045AC]/10" 
              : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
          )}
        >
          <div className={cn("mb-2 transition-colors", tab === "program" ? "text-[#0045AC]" : "text-gray-400")}>
            <CalendarIcon />
          </div>
          <span className={cn("font-semibold", tab === "program" ? "text-[#0045AC]" : "text-gray-700")}>프로그램</span>
        </button>
      </section>

      <main className="mt-5 space-y-4 px-4 pb-28">
        {tab === "errand" && (
          <>
            <button 
              onClick={() => setShowRequestPage(true)}
              className="mb-2 w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-3.5 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]"
            >
              지금 부탁하기
            </button>
            {errandSamples.map((e) => (
              <Card 
                key={e.id}
                onClick={() => {
                  setSelectedItem(e);
                  setShowDetailPage(true);
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                    <RunningIcon className="w-5 h-5 text-[#0045AC]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-bold text-gray-900">{e.title}</div>
                    <div className="mt-1.5 text-sm text-gray-600">{e.distance} · {e.eta}</div>
                    <div className="mt-3 flex items-center justify-between text-sm">
                      <span className="font-semibold text-gray-900">{e.price}</span>
                      <span className="flex items-center gap-1 text-amber-500 font-medium">
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {e.rating}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </>
        )}

        {tab === "crew" && (
          <>
            <button 
              onClick={() => setShowCrewPage(true)}
              className="mb-2 w-full rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-3.5 text-white font-semibold shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200 active:scale-[0.98]"
            >
              근처 크루 만들기
            </button>
            {crewSamples.map((c) => {
              const fill = Math.round((c.members / c.max) * 100);
              return (
                <Card 
                  key={c.id}
                  onClick={() => {
                    setSelectedItem(c);
                    setShowDetailPage(true);
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="mt-0.5 flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                      {c.type === "laundry" && <LaundryIcon className="w-5 h-5 text-[#0045AC]" />}
                      {c.type === "grocery" && <ShoppingIcon className="w-5 h-5 text-[#0045AC]" />}
                      {c.type === "other" && <OtherIcon className="w-5 h-5 text-[#0045AC]" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-[15px] font-bold text-gray-900">{c.title}</div>
                      <div className="mt-1.5 text-sm text-gray-600">{c.distance} · 참여 {c.members}/{c.max} · {c.perPrice}</div>
                      <div className="mt-3">
                        <Progress value={fill} />
                        <div className="mt-1 text-xs text-gray-500">{fill}% 참여</div>
                      </div>
                      <div className="mt-4 flex items-center justify-end gap-2 text-sm">
                        <button className="rounded-xl border border-gray-200 bg-white px-4 py-2 font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">공유</button>
                        <button className="rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-2 font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200">참여하기</button>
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
            <div className="mb-2 grid grid-cols-2 gap-2">
              <button className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-sm">전체 일정 보기</button>
              <button 
                onClick={() => setShowProgramPage(true)}
                className="rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-[#0045AC]/25 hover:shadow-xl hover:shadow-[#0045AC]/30 transition-all duration-200"
              >
                프로그램 등록
              </button>
            </div>
            {programSamples.map((m) => (
              <Card 
                key={m.id}
                onClick={() => {
                  setSelectedItem(m);
                  setShowDetailPage(true);
                }}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#0045AC]/10 to-[#0066CC]/5 flex items-center justify-center">
                    <TicketIcon className="w-5 h-5 text-[#0045AC]" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px] font-bold text-gray-900">{m.title}</div>
                    <div className="mt-1.5 text-sm text-gray-600">{m.time} · 모집 {m.slots}/{m.max} · {m.price}</div>
                    <div className="mt-3 flex items-center justify-end gap-2 text-sm">
                      <button className="rounded-xl border border-gray-200 bg-white px-4 py-2 font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200">상세</button>
                      <button className="rounded-xl bg-gradient-to-r from-[#0045AC] to-[#0066CC] px-4 py-2 font-semibold text-white shadow-sm hover:shadow-md transition-all duration-200">신청하기</button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
            <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 p-4 text-sm text-gray-600 leading-relaxed">
              프로그램 참여안내 · 취소/환불 규정 · 유의사항은 상세에서 확인하세요.
            </div>
          </>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-20 border-t border-gray-200 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/90 px-2 py-2 shadow-lg">
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1 text-center text-xs">
          <button
            className="rounded-xl px-1 py-1 flex flex-col items-center gap-0.5 transition-all duration-200 hover:bg-gray-50"
            onClick={() => setTab("errand")}
            aria-label="go-home"
          >
            <HomeIcon className={cn("w-4 h-4 transition-colors", tab === "errand" ? "text-[#0045AC]" : "text-gray-400")} />
            <div className={cn("font-medium text-[10px]", tab === "errand" ? "text-[#0045AC]" : "text-gray-600")}>홈</div>
          </button>
          <button
            className="rounded-xl px-1 py-1 flex flex-col items-center gap-0.5 transition-all duration-200 hover:bg-gray-50"
            onClick={() => setTab("crew")}
          >
            <UsersIcon className={cn("w-4 h-4 transition-colors", tab === "crew" ? "text-[#0045AC]" : "text-gray-400")} />
            <div className={cn("font-medium text-[10px]", tab === "crew" ? "text-[#0045AC]" : "text-gray-600")}>내 크루</div>
          </button>
          <button
            className="rounded-xl px-1 py-1 flex flex-col items-center gap-0.5 transition-all duration-200 hover:bg-gray-50"
            onClick={() => setTab("program")}
          >
            <CalendarIcon className={cn("w-4 h-4 transition-colors", tab === "program" ? "text-[#0045AC]" : "text-gray-400")} />
            <div className={cn("font-medium text-[10px]", tab === "program" ? "text-[#0045AC]" : "text-gray-600")}>프로그램</div>
          </button>
          <button 
            onClick={() => setShowMyPage(true)}
            className="rounded-xl px-1 py-1 flex flex-col items-center gap-0.5 transition-all duration-200 hover:bg-gray-50" 
            aria-label="open-my"
          >
            <UserIcon className="w-4 h-4 text-gray-400" />
            <div className="font-medium text-[10px] text-gray-600">마이 페이지</div>
          </button>
        </div>
      </nav>
    </div>
  );
}
