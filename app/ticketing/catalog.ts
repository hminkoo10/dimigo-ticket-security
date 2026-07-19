import { performances, reservations } from "./data";

export const DEFAULT_MEMBER_ID = "member_102";

export function searchPerformances(query: string) {
  const normalizedQuery = query.trim().toLocaleLowerCase("ko-KR");

  return performances.filter(
    (item) =>
      item.status === "published" &&
      (!normalizedQuery ||
        [item.title, item.subtitle, item.category, item.venue]
          .join(" ")
          .toLocaleLowerCase("ko-KR")
          .includes(normalizedQuery)),
  );
}

export function lookupMemberReservations(input: string, memberId: string) {
  const normalizedInput = input.trim().toLocaleUpperCase("en-US");
  const memberReservations = reservations.filter(
    (item) => item.memberId === memberId,
  );

  if (!normalizedInput) return memberReservations;
  if (!/^DM-\d{6}$/.test(normalizedInput)) return [];

  return memberReservations.filter(
    (item) => item.bookingNumber === normalizedInput,
  );
}
