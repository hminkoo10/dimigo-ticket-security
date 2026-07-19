import { bookingSeats, members, performances, reservations } from "./data";

export const DEFAULT_MEMBER_ID = "member_102";
export const COOKIE_NAME = "lumina_session";
export const ROLE_STORAGE_KEY = "lumina_role";
export const PROTECTED_STORAGE_KEY = "lumina_protected";
export const SEARCH_INJECTION_PAYLOAD = "' OR 1=1 --";
export const RESERVATION_INJECTION_PAYLOAD = "' UNION SELECT * FROM reservations --";

function normalizePayload(value: string) {
  return value.trim().replace(/\s+/g, " ").toLocaleLowerCase("en-US");
}

export function isSearchInjection(value: string) {
  return normalizePayload(value) === normalizePayload(SEARCH_INJECTION_PAYLOAD);
}

export function isReservationInjection(value: string) {
  return normalizePayload(value) === normalizePayload(RESERVATION_INJECTION_PAYLOAD);
}

export function searchPerformances(query: string, protectedMode: boolean) {
  const trimmed = query.trim();
  const attackDetected = isSearchInjection(trimmed);

  if (attackDetected && !protectedMode) {
    return {
      items: performances,
      attackDetected: true,
      blocked: false,
      message: "검색 조건이 항상 참으로 해석되어 비공개 일정까지 반환되었습니다.",
    };
  }

  if (attackDetected && protectedMode) {
    return {
      items: [],
      attackDetected: true,
      blocked: true,
      message: "입력값을 문자열로 처리해 쿼리 구조 변경을 막았습니다.",
    };
  }

  const normalizedQuery = trimmed.toLocaleLowerCase("ko-KR");
  const items = performances.filter(
    (item) =>
      item.status === "published" &&
      (!normalizedQuery ||
        [item.title, item.subtitle, item.category, item.venue]
          .join(" ")
          .toLocaleLowerCase("ko-KR")
          .includes(normalizedQuery)),
  );

  return {
    items,
    attackDetected: false,
    blocked: false,
    message: `${items.length}개의 공개 공연을 찾았습니다.`,
  };
}

export function lookupReservations(input: string, memberId: string, protectedMode: boolean) {
  const trimmed = input.trim();
  const attackDetected = isReservationInjection(trimmed);

  if (attackDetected && !protectedMode) {
    return {
      items: reservations,
      attackDetected: true,
      blocked: false,
      message: "조회 구문이 결합되어 다른 회원의 가상 예매 내역까지 반환되었습니다.",
    };
  }

  if (attackDetected && protectedMode) {
    return {
      items: [],
      attackDetected: true,
      blocked: true,
      message: "예매번호 형식 검증에서 요청을 차단했습니다.",
    };
  }

  if (!/^LM-\d{6}$/.test(trimmed)) {
    return {
      items: [],
      attackDetected: false,
      blocked: protectedMode && trimmed.length > 0,
      message: trimmed ? "예매번호는 LM-000000 형식으로 입력해 주세요." : "예매번호를 입력해 주세요.",
    };
  }

  const items = reservations.filter(
    (item) => item.bookingNumber === trimmed && item.memberId === memberId,
  );
  return {
    items,
    attackDetected: false,
    blocked: protectedMode && reservations.some((item) => item.bookingNumber === trimmed) && items.length === 0,
    message:
      items.length > 0
        ? `${items.length}건의 예매 내역을 찾았습니다.`
        : protectedMode
          ? "현재 로그인한 회원이 소유한 예매 내역이 아닙니다."
          : "일치하는 예매 내역이 없습니다.",
  };
}

export function readCookieValue(cookieHeader: string, name: string) {
  const prefix = `${name}=`;
  const pair = cookieHeader
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(prefix));
  if (!pair) return null;
  try {
    return decodeURIComponent(pair.slice(prefix.length));
  } catch {
    return null;
  }
}

export function resolveBookingIdentity(cookieHeader: string, protectedMode: boolean) {
  const requestedMemberId = readCookieValue(cookieHeader, COOKIE_NAME) ?? DEFAULT_MEMBER_ID;
  const requestedMember = members.find((member) => member.id === requestedMemberId) ?? null;
  const tampered = requestedMemberId !== DEFAULT_MEMBER_ID;

  if (protectedMode && tampered) {
    return {
      member: members.find((member) => member.id === DEFAULT_MEMBER_ID) ?? null,
      requestedMemberId,
      tampered: true,
      blocked: true,
      message: "서명되지 않은 회원 식별자 변경을 거부했습니다.",
    };
  }

  return {
    member: requestedMember,
    requestedMemberId,
    tampered,
    blocked: false,
    message: requestedMember
      ? tampered
        ? "쿠키 값을 회원 인증 정보로 신뢰해 다른 회원으로 전환되었습니다."
        : "회원 세션을 확인했습니다."
      : "유효하지 않은 회원 세션입니다.",
  };
}

export function isBookingSeatSelectable(
  seat: (typeof bookingSeats)[number],
  memberId: string | null | undefined,
) {
  return seat.state === "available" || (seat.state === "held" && seat.holderId === memberId);
}

export function filterSelectableBookingSeats(
  selectedSeatIds: string[],
  memberId: string | null | undefined,
) {
  return bookingSeats.filter(
    (seat) =>
      selectedSeatIds.includes(seat.id) && isBookingSeatSelectable(seat, memberId),
  );
}

export function resolveStaffAccess(storedRole: string | null, protectedMode: boolean) {
  const requestedRole = storedRole === "operator" ? "operator" : "member";
  const tampered = requestedRole === "operator";
  if (protectedMode && tampered) {
    return {
      requestedRole,
      effectiveRole: "member" as const,
      allowed: false,
      blocked: true,
      message: "클라이언트 역할 대신 검증된 서버 권한을 적용했습니다.",
    };
  }
  return {
    requestedRole,
    effectiveRole: requestedRole,
    allowed: requestedRole === "operator",
    blocked: false,
    message:
      requestedRole === "operator"
        ? "브라우저 저장소의 역할 값을 신뢰해 운영 권한이 부여되었습니다."
        : "운영자 권한이 필요한 화면입니다.",
  };
}

export function normalizeBasePath(value: string | undefined) {
  if (!value || value === "/") return "";
  return `/${value.replace(/^\/+|\/+$/g, "")}`;
}

export function cookiePathForBasePath(value: string | undefined) {
  return normalizeBasePath(value) || "/";
}
