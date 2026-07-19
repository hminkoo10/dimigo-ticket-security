export const PARTNER_APPROVAL_COOKIE = "dimigo_partner_access";
export const PARTNER_APPROVAL_STORAGE = "dimigo_booking_access";
export const PARTNER_APPROVAL_VALUE = "approved";

export type BookingApproval = {
  approved: boolean;
  source: "cookie" | "session" | "none";
};

export function readCookieValue(cookieHeader: string, name: string) {
  const prefix = `${name}=`;
  const pair = cookieHeader
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(prefix));

  if (!pair) return null;
  try {
    return decodeURIComponent(pair.slice(prefix.length));
  } catch {
    return null;
  }
}

export function resolveBookingApproval(
  cookieHeader: string,
  storedApproval: string | null,
): BookingApproval {
  if (
    readCookieValue(cookieHeader, PARTNER_APPROVAL_COOKIE) ===
    PARTNER_APPROVAL_VALUE
  ) {
    return { approved: true, source: "cookie" };
  }

  if (storedApproval === PARTNER_APPROVAL_VALUE) {
    return { approved: true, source: "session" };
  }

  return { approved: false, source: "none" };
}
