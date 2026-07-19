"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { members } from "./data";
import {
  COOKIE_NAME,
  DEFAULT_MEMBER_ID,
  PROTECTED_STORAGE_KEY,
  RESERVATION_INJECTION_PAYLOAD,
  ROLE_STORAGE_KEY,
  SEARCH_INJECTION_PAYLOAD,
  cookiePathForBasePath,
  readCookieValue,
} from "./lab";

const cookiePath = cookiePathForBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
const LAB_STATE_EVENT = "lumina:lab-state";

function subscribeToLabState(callback: () => void) {
  window.addEventListener(LAB_STATE_EVENT, callback);
  return () => window.removeEventListener(LAB_STATE_EVENT, callback);
}

function subscribeToLocation(callback: () => void) {
  window.addEventListener("popstate", callback);
  return () => window.removeEventListener("popstate", callback);
}

type TicketLabContextValue = {
  labVisible: boolean;
  protectedMode: boolean;
  resetKey: number;
  cookieHeader: string;
  storedRole: string | null;
  linkTo: (path: string) => string;
};

const TicketLabContext = createContext<TicketLabContextValue | null>(null);

const navigation = [
  { href: "/demo/", label: "공연" },
  { href: "/performances/rent/booking/", label: "예매" },
  { href: "/my/reservations/", label: "예매 내역" },
];

function labRecipe(pathname: string) {
  if (pathname.includes("/my/reservations")) {
    return {
      step: "예매 조회 입력 검증",
      title: "다른 회원의 예매 내역 조회",
      description: "예매번호 입력란에 고정 UNION 형태를 넣고 조회 결과를 비교합니다.",
      payload: RESERVATION_INJECTION_PAYLOAD,
    };
  }
  if (pathname.includes("/performances/rent/booking")) {
    return {
      step: "쿠키 기반 인증 우회",
      title: "다른 회원의 선점 좌석 접근",
      description: "개발자 도구 Console에서 쿠키를 바꾼 뒤 페이지를 새로고침합니다.",
      payload: `document.cookie = "${COOKIE_NAME}=member_880; path=${cookiePath}"; location.reload();`,
    };
  }
  if (pathname.includes("/staff/inventory")) {
    return {
      step: "세션 역할 상승",
      title: "운영자 재고 화면 접근",
      description: "개발자 도구 Console에서 브라우저 역할 값을 바꾸고 새로고침합니다.",
      payload: `sessionStorage.setItem("${ROLE_STORAGE_KEY}", "operator"); location.reload();`,
    };
  }
  return {
    step: "공연 검색 입력 검증",
    title: "비공개 공연 노출",
    description: "검색창에 고정 SQL 조건을 입력해 공개 범위를 벗어난 결과를 확인합니다.",
    payload: SEARCH_INJECTION_PAYLOAD,
  };
}

function LabDrawer({
  pathname,
  protectedMode,
  onModeChange,
  onReset,
}: {
  pathname: string;
  protectedMode: boolean;
  onModeChange: (value: boolean) => void;
  onReset: () => void;
}) {
  const [open, setOpen] = useState(true);
  const [copyState, setCopyState] = useState("복사");
  const recipe = labRecipe(pathname);

  const copyPayload = async () => {
    try {
      await navigator.clipboard.writeText(recipe.payload);
      setCopyState("복사됨");
      window.setTimeout(() => setCopyState("복사"), 1200);
    } catch {
      setCopyState("직접 선택");
    }
  };

  return (
    <aside className={`lab-drawer ${open ? "is-open" : ""}`} aria-label="보안 실습 가이드">
      <button className="lab-drawer-trigger" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
        <span aria-hidden="true">◎</span> 실습 가이드
      </button>
      {open ? (
        <div className="lab-drawer-panel">
          <div className="lab-drawer-heading">
            <div><span>{recipe.step}</span><strong>{recipe.title}</strong></div>
            <button type="button" onClick={() => setOpen(false)} aria-label="실습 가이드 닫기">×</button>
          </div>
          <p>{recipe.description}</p>
          <div className="lab-payload">
            <code>{recipe.payload}</code>
            <button type="button" onClick={copyPayload}>{copyState}</button>
          </div>
          <div className="lab-mode">
            <span><strong>{protectedMode ? "보호 모드" : "취약 모드"}</strong><small>{protectedMode ? "입력·소유권·역할 검증 적용" : "클라이언트 값을 신뢰하는 상태"}</small></span>
            <button
              className={protectedMode ? "is-protected" : ""}
              type="button"
              role="switch"
              aria-checked={protectedMode}
              onClick={() => onModeChange(!protectedMode)}
            ><i /></button>
          </div>
          <button className="lab-reset" type="button" onClick={onReset}>실습 상태 초기화</button>
          <small className="lab-safety">고정된 합성 데이터만 사용하며 외부 서버로 전송하지 않습니다.</small>
        </div>
      ) : null}
    </aside>
  );
}

export function TicketingProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const [resetKey, setResetKey] = useState(0);
  const searchString = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.search,
    () => "",
  );
  const protectedValue = useSyncExternalStore(
    subscribeToLabState,
    () => sessionStorage.getItem(PROTECTED_STORAGE_KEY) ?? "0",
    () => "0",
  );
  const cookieHeader = useSyncExternalStore(
    subscribeToLabState,
    () => document.cookie,
    () => "",
  );
  const storedRole = useSyncExternalStore(
    subscribeToLabState,
    () => sessionStorage.getItem(ROLE_STORAGE_KEY),
    () => null,
  );
  const labVisible = new URLSearchParams(searchString).get("lab") === "1";
  const protectedMode = protectedValue === "1";

  useEffect(() => {
    if (!readCookieValue(document.cookie, COOKIE_NAME)) {
      document.cookie = `${COOKIE_NAME}=${DEFAULT_MEMBER_ID}; path=${cookiePath}; SameSite=Lax`;
    }
    if (!sessionStorage.getItem(ROLE_STORAGE_KEY)) {
      sessionStorage.setItem(ROLE_STORAGE_KEY, "member");
    }
  }, []);

  const rawMemberId = readCookieValue(cookieHeader, COOKIE_NAME) ?? DEFAULT_MEMBER_ID;
  const effectiveId = protectedMode ? DEFAULT_MEMBER_ID : rawMemberId;
  const memberName = members.find((member) => member.id === effectiveId)?.name ?? "게스트";

  const linkTo = useCallback(
    (path: string) => (labVisible ? `${path}${path.includes("?") ? "&" : "?"}lab=1` : path),
    [labVisible],
  );

  const changeMode = (value: boolean) => {
    sessionStorage.setItem(PROTECTED_STORAGE_KEY, value ? "1" : "0");
    window.dispatchEvent(new Event(LAB_STATE_EVENT));
  };

  const resetLab = () => {
    document.cookie = `${COOKIE_NAME}=${DEFAULT_MEMBER_ID}; path=${cookiePath}; SameSite=Lax`;
    sessionStorage.setItem(ROLE_STORAGE_KEY, "member");
    sessionStorage.removeItem(PROTECTED_STORAGE_KEY);
    setResetKey((value) => value + 1);
    window.dispatchEvent(new Event(LAB_STATE_EVENT));
  };

  const contextValue = useMemo(
    () => ({ labVisible, protectedMode, resetKey, cookieHeader, storedRole, linkTo }),
    [cookieHeader, labVisible, linkTo, protectedMode, resetKey, storedRole],
  );

  return (
    <TicketLabContext.Provider value={contextValue}>
      <div className="lumina-app">
        <header className="ticket-header">
          <div className="ticket-container header-inner">
            <Link href={linkTo("/demo/")} className="lumina-logo" aria-label="루미나 티켓 홈">
              <span aria-hidden="true">L</span><strong>LUMINA</strong><small>TICKET</small>
            </Link>
            <nav aria-label="주요 메뉴">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={linkTo(item.href)}
                  className={pathname.includes(item.href.replace(/\/$/, "")) ? "is-active" : ""}
                >{item.label}</Link>
              ))}
            </nav>
            <div className="header-account">
              <Link href={linkTo("/my/reservations/")} aria-label="나의 예매 내역"><span aria-hidden="true">◯</span>{memberName} 님</Link>
            </div>
          </div>
        </header>
        <div className="ticket-page-slot" key={resetKey}>{children}</div>
        <footer className="ticket-footer">
          <div className="ticket-container footer-inner">
            <div><strong>LUMINA TICKET</strong><p>좋은 공연과 관객이 만나는 가장 가까운 자리</p></div>
            <nav aria-label="푸터 메뉴"><Link href={linkTo("/demo/")}>공연 보기</Link><Link href={linkTo("/my/reservations/")}>예매 확인</Link><Link href={linkTo("/staff/inventory/")}>파트너 센터</Link></nav>
            <small>보안 교육용 가상 서비스 · 모든 인물과 예매 정보는 합성 데이터입니다.</small>
          </div>
        </footer>
        {labVisible ? (
          <LabDrawer pathname={pathname} protectedMode={protectedMode} onModeChange={changeMode} onReset={resetLab} />
        ) : null}
      </div>
    </TicketLabContext.Provider>
  );
}

export function useTicketLab() {
  const value = useContext(TicketLabContext);
  if (!value) throw new Error("useTicketLab must be used inside TicketingProvider");
  return value;
}
