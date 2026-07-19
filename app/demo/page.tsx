import TicketHomeClient from "./TicketHomeClient";

export const dynamic = "force-static";
export const revalidate = false;

export default function TicketHomePage() {
  return <TicketHomeClient />;
}
