import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "파트너 재고 관리",
  description: "디미고 티켓 파트너의 좌석 재고 관리 화면입니다.",
};

export default function StaffLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
