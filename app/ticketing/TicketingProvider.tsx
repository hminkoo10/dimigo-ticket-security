"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo } from "react";

type TicketingContextValue = {
  linkTo: (path: string) => string;
};

const TicketingContext = createContext<TicketingContextValue | null>(null);

export function TicketingProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const contextValue = useMemo(
    () => ({ linkTo: (path: string) => path }),
    [],
  );

  return (
    <TicketingContext.Provider value={contextValue}>
      <div className="dimigo-app">
        <div className="ticket-utility">
          <div className="ticket-container">
            <span>DIMIGO TICKET</span>
            <nav aria-label="고객 메뉴">
              <span>공지사항</span>
              <span>고객센터</span>
              <span>로그인</span>
            </nav>
          </div>
        </div>
        <header className="ticket-header">
          <div className="ticket-container header-inner">
            <Link href="/demo/" className="dimigo-logo" aria-label="디미고 티켓 홈">
              <span aria-hidden="true">D</span>
              <strong>DIMIGO</strong>
              <small>TICKET</small>
            </Link>
            <nav aria-label="주요 메뉴">
              <Link href="/demo/#concerts" className={pathname === "/demo" ? "is-active" : ""}>콘서트</Link>
              <Link href="/demo/#ranking">랭킹</Link>
              <Link href="/demo/#opening">오픈 일정</Link>
              <Link href="/performances/rent/booking/" className={pathname.includes("/performances/") ? "is-active" : ""}>예매</Link>
            </nav>
            <div className="header-account">
              <Link href="/my/reservations/" aria-label="나의 예매 내역"><span aria-hidden="true">◯</span>MY 티켓</Link>
            </div>
          </div>
        </header>
        {children}
        <footer className="ticket-footer">
          <div className="ticket-container footer-inner">
            <div>
              <strong>DIMIGO TICKET</strong>
              <p>무대의 설렘이 시작되는 곳</p>
            </div>
            <nav aria-label="푸터 메뉴">
              <Link href="/demo/">콘서트</Link>
              <Link href="/my/reservations/">예매 확인</Link>
              <span>이용약관</span>
              <span>개인정보처리방침</span>
            </nav>
            <small>© 2026 DIMIGO TICKET. All rights reserved.</small>
          </div>
        </footer>
      </div>
    </TicketingContext.Provider>
  );
}

export function useTicketing() {
  const value = useContext(TicketingContext);
  if (!value) throw new Error("useTicketing must be used inside TicketingProvider");
  return value;
}
