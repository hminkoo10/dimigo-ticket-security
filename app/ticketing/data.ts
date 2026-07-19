export type Performance = {
  id: string;
  title: string;
  subtitle: string;
  category: "콘서트" | "연극" | "클래식" | "무용" | "뮤지컬" | "리허설";
  dateLabel: string;
  venue: string;
  priceFrom: number;
  artClass: string;
  status: "published" | "hidden";
  bookable: boolean;
};

export type Reservation = {
  bookingNumber: string;
  memberId: string;
  memberName: string;
  performanceTitle: string;
  dateLabel: string;
  venue: string;
  seats: string[];
  amount: number;
  status: "예매 완료" | "취소 완료";
};

export type TicketMember = {
  id: string;
  name: string;
  tier: "MUSE" | "SCENE";
};

export const performances: Performance[] = [
  {
    id: "perf_night_museum",
    title: "DIMIGO LIVE : BLUE HOUR",
    subtitle: "도시의 푸른 밤을 채우는 단독 라이브 콘서트",
    category: "콘서트",
    dateLabel: "2026. 07. 26 — 08. 16",
    venue: "디미고 아레나",
    priceFrom: 44000,
    artClass: "art-blue",
    status: "published",
    bookable: true,
  },
  {
    id: "perf_blue_rhapsody",
    title: "블루 랩소디",
    subtitle: "여름밤을 채우는 피아노와 오케스트라의 대화",
    category: "클래식",
    dateLabel: "2026. 08. 02",
    venue: "디미고 아트홀",
    priceFrom: 55000,
    artClass: "art-cobalt",
    status: "published",
    bookable: false,
  },
  {
    id: "perf_moving_lines",
    title: "움직이는 선",
    subtitle: "몸과 공간이 만드는 가장 조용한 파동",
    category: "무용",
    dateLabel: "2026. 08. 08 — 08. 09",
    venue: "스튜디오 루프",
    priceFrom: 38000,
    artClass: "art-cyan",
    status: "published",
    bookable: false,
  },
  {
    id: "perf_our_summer",
    title: "우리의 여름",
    subtitle: "서툰 마음들이 한 계절을 건너는 창작 뮤지컬",
    category: "뮤지컬",
    dateLabel: "2026. 08. 14 — 09. 06",
    venue: "세온아트센터",
    priceFrom: 66000,
    artClass: "art-sky",
    status: "published",
    bookable: false,
  },
  {
    id: "perf_internal_rehearsal",
    title: "내부 관계자 리허설",
    subtitle: "공개 전 무대 점검용 비공개 일정",
    category: "리허설",
    dateLabel: "2026. 07. 24",
    venue: "디미고 아레나",
    priceFrom: 0,
    artClass: "art-slate",
    status: "hidden",
    bookable: false,
  },
];

export const members: TicketMember[] = [
  { id: "member_102", name: "한서윤", tier: "MUSE" },
  { id: "member_880", name: "조하린", tier: "SCENE" },
  { id: "member_417", name: "윤도겸", tier: "MUSE" },
];

export const reservations: Reservation[] = [
  {
    bookingNumber: "DM-240731",
    memberId: "member_102",
    memberName: "한서윤",
    performanceTitle: "DIMIGO LIVE : BLUE HOUR",
    dateLabel: "2026. 07. 26 (일) 19:00",
    venue: "디미고 아레나",
    seats: ["R석 A열 11번"],
    amount: 77000,
    status: "예매 완료",
  },
  {
    bookingNumber: "DM-882104",
    memberId: "member_880",
    memberName: "조하린",
    performanceTitle: "블루 랩소디",
    dateLabel: "2026. 08. 02 (일) 18:00",
    venue: "디미고 아트홀",
    seats: ["S석 B열 7번", "S석 B열 8번"],
    amount: 110000,
    status: "예매 완료",
  },
  {
    bookingNumber: "DM-417090",
    memberId: "member_417",
    memberName: "윤도겸",
    performanceTitle: "움직이는 선",
    dateLabel: "2026. 08. 09 (일) 16:00",
    venue: "스튜디오 루프",
    seats: ["A구역 4열 3번"],
    amount: 38000,
    status: "취소 완료",
  },
];

export const bookingSeats = [
  { id: "A-01", grade: "VIP", price: 99000, state: "sold", holderId: null },
  { id: "A-02", grade: "VIP", price: 99000, state: "available", holderId: null },
  { id: "A-03", grade: "VIP", price: 99000, state: "held", holderId: "member_880" },
  { id: "A-04", grade: "VIP", price: 99000, state: "held", holderId: "member_880" },
  { id: "A-05", grade: "VIP", price: 99000, state: "sold", holderId: null },
  { id: "A-06", grade: "VIP", price: 99000, state: "available", holderId: null },
  { id: "B-01", grade: "R", price: 77000, state: "available", holderId: null },
  { id: "B-02", grade: "R", price: 77000, state: "sold", holderId: null },
  { id: "B-03", grade: "R", price: 77000, state: "available", holderId: null },
  { id: "B-04", grade: "R", price: 77000, state: "held", holderId: "member_102" },
  { id: "B-05", grade: "R", price: 77000, state: "available", holderId: null },
  { id: "B-06", grade: "R", price: 77000, state: "available", holderId: null },
  { id: "C-01", grade: "S", price: 55000, state: "available", holderId: null },
  { id: "C-02", grade: "S", price: 55000, state: "available", holderId: null },
  { id: "C-03", grade: "S", price: 55000, state: "sold", holderId: null },
  { id: "C-04", grade: "S", price: 55000, state: "available", holderId: null },
  { id: "C-05", grade: "S", price: 55000, state: "held", holderId: "member_417" },
  { id: "C-06", grade: "S", price: 55000, state: "available", holderId: null },
] as const;

export const inventoryRows = [
  { section: "VIP A구역", capacity: 96, sold: 89, held: 4, price: 99000 },
  { section: "R B구역", capacity: 144, sold: 118, held: 7, price: 77000 },
  { section: "S C구역", capacity: 180, sold: 132, held: 12, price: 55000 },
];
