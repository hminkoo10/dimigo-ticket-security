import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "좌석 예매",
  description: "디미고 티켓에서 DIMIGO LIVE : BLUE HOUR 콘서트 좌석을 선택합니다.",
};

export default function PerformancesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
