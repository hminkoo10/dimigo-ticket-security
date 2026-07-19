import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "좌석 예매",
  description: "밤의 미술관 공연의 가상 좌석 예매 화면입니다.",
};

export default function PerformancesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
