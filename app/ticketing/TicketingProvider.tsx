"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useMemo } from "react";

type TicketingContextValue = { linkTo: (path: string) => string };
const TicketingContext = createContext<TicketingContextValue | null>(null);

const menuItems = [
  { href: "/demo/", label: "홈", icon: "⌂" },
  { href: "/performances/", label: "공연", icon: "▣" },
  { href: "/club/", label: "클럽", icon: "◇" },
  { href: "/my/reservations/", label: "예매확인", icon: "✓" },
];

function sectionTitle(pathname: string) {
  if (pathname.includes("/club")) return "CLUB";
  if (pathname.includes("/my/")) return "MY TICKET";
  if (pathname.includes("/booking")) return "BOOKING";
  if (pathname.includes("/performances/rent")) return "CONCERT";
  if (pathname.includes("/performances")) return "PERFORMANCES";
  return "CONCERT";
}

export function TicketingProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const contextValue = useMemo(() => ({ linkTo: (path: string) => path }), []);

  return (
    <TicketingContext.Provider value={contextValue}>
      <div className="dimigo-app">
        <header className="service-header">
          <div className="ticket-container service-header-inner">
            <Link href="/demo/" className="dimigo-logo" aria-label="디미고 티켓 홈">
              <span aria-hidden="true">D</span><strong>DIMIGO</strong>
            </Link>
            <div className="service-section-title"><small>TICKET</small><strong>{sectionTitle(pathname)}</strong></div>
          </div>
        </header>
        {children}
        <footer className="service-footer">
          <div className="ticket-container"><strong>DIMIGO TICKET</strong><p>무대의 설렘이 시작되는 곳</p><small>보안 교육용 가상 서비스 · 모든 공연과 회원 정보는 합성 데이터입니다. · © 2026 DIMIGO TICKET</small></div>
        </footer>
        <nav className="bottom-navigation" aria-label="하단 주요 메뉴">
          <div>
            {menuItems.map((item) => {
              const active = item.href === "/demo/" ? pathname === "/demo" : pathname.startsWith(item.href.replace(/\/$/, ""));
              return <Link key={item.href} href={item.href} className={active ? "is-active" : ""}><span aria-hidden="true">{item.icon}</span><strong>{item.label}</strong></Link>;
            })}
          </div>
        </nav>
      </div>
    </TicketingContext.Provider>
  );
}

export function useTicketing() {
  const value = useContext(TicketingContext);
  if (!value) throw new Error("useTicketing must be used inside TicketingProvider");
  return value;
}
