import type { Metadata } from "next";
import { TicketingProvider } from "@/app/ticketing/TicketingProvider";
import "@/app/ticketing/ticketing.css";

export const metadata: Metadata = {
  title: "DIMIGO CLUB",
  description: "선예매와 공연 알림 혜택을 제공하는 디미고 티켓 멤버십입니다.",
};

export default function ClubLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <TicketingProvider>{children}</TicketingProvider>;
}
