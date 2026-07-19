import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "콘서트·공연 예매",
  description: "콘서트와 공연의 티켓 오픈 소식을 빠르게 만나는 디미고 티켓입니다.",
};

export default function DemoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
