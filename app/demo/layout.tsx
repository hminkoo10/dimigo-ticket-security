import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "오늘의 공연",
  description: "공연의 설렘을 가장 가까운 자리에서 만나는 가상 티켓 예매 서비스입니다.",
};

export default function DemoLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
