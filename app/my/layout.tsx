import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "예매 내역",
  description: "루미나 티켓의 가상 예매 내역 조회 화면입니다.",
};

export default function MyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
