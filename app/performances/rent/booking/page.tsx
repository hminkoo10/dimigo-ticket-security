import BookingClient from "./BookingClient";

export const dynamic = "force-static";
export const revalidate = false;

export default function BookingPage() {
  return <BookingClient />;
}
