import ReservationsClient from "./ReservationsClient";

export const dynamic = "force-static";
export const revalidate = false;

export default function ReservationsPage() {
  return <ReservationsClient />;
}
