import assert from "node:assert/strict";
import test from "node:test";
import {
  COOKIE_NAME,
  DEFAULT_MEMBER_ID,
  RESERVATION_INJECTION_PAYLOAD,
  SEARCH_INJECTION_PAYLOAD,
  cookiePathForBasePath,
  filterSelectableBookingSeats,
  lookupReservations,
  normalizeBasePath,
  readCookieValue,
  resolveBookingIdentity,
  resolveStaffAccess,
  searchPerformances,
} from "../app/ticketing/lab";

test("performance search exposes only the fixed training pattern", () => {
  const normal = searchPerformances("", false);
  assert.equal(normal.items.length, 4);
  assert.ok(normal.items.every((item) => item.status === "published"));

  const vulnerable = searchPerformances(SEARCH_INJECTION_PAYLOAD, false);
  assert.equal(vulnerable.items.length, 5);
  assert.equal(vulnerable.attackDetected, true);
  assert.equal(vulnerable.blocked, false);

  const protectedResult = searchPerformances(SEARCH_INJECTION_PAYLOAD, true);
  assert.equal(protectedResult.items.length, 0);
  assert.equal(protectedResult.blocked, true);
});

test("reservation lookup preserves ownership outside the UNION exercise", () => {
  assert.equal(lookupReservations("LM-240731", DEFAULT_MEMBER_ID, false).items.length, 1);
  assert.equal(lookupReservations("LM-882104", DEFAULT_MEMBER_ID, false).items.length, 0);

  const vulnerable = lookupReservations(
    RESERVATION_INJECTION_PAYLOAD,
    DEFAULT_MEMBER_ID,
    false,
  );
  assert.equal(vulnerable.items.length, 3);
  assert.equal(vulnerable.attackDetected, true);

  const protectedResult = lookupReservations(
    RESERVATION_INJECTION_PAYLOAD,
    DEFAULT_MEMBER_ID,
    true,
  );
  assert.equal(protectedResult.items.length, 0);
  assert.equal(protectedResult.blocked, true);
});

test("cookie identity tampering works only in vulnerable mode", () => {
  const cookie = `${COOKIE_NAME}=member_880; theme=light`;
  const vulnerable = resolveBookingIdentity(cookie, false);
  assert.equal(vulnerable.member?.id, "member_880");
  assert.equal(vulnerable.tampered, true);
  assert.equal(vulnerable.blocked, false);

  const protectedResult = resolveBookingIdentity(cookie, true);
  assert.equal(protectedResult.member?.id, DEFAULT_MEMBER_ID);
  assert.equal(protectedResult.blocked, true);

  const invalid = resolveBookingIdentity(`${COOKIE_NAME}=unknown_member`, false);
  assert.equal(invalid.member, null);
});

test("protected identity changes remove another member's held seats", () => {
  assert.deepEqual(
    filterSelectableBookingSeats(["A-03", "A-04"], "member_880").map(
      (seat) => seat.id,
    ),
    ["A-03", "A-04"],
  );
  assert.equal(
    filterSelectableBookingSeats(["A-03", "A-04"], DEFAULT_MEMBER_ID).length,
    0,
  );
  assert.deepEqual(
    filterSelectableBookingSeats(["A-02"], DEFAULT_MEMBER_ID).map((seat) => seat.id),
    ["A-02"],
  );
});

test("session role escalation is rejected in protected mode", () => {
  assert.equal(resolveStaffAccess("member", false).allowed, false);
  assert.equal(resolveStaffAccess("operator", false).allowed, true);

  const protectedResult = resolveStaffAccess("operator", true);
  assert.equal(protectedResult.allowed, false);
  assert.equal(protectedResult.blocked, true);
  assert.equal(protectedResult.effectiveRole, "member");
});

test("cookie and base-path helpers handle malformed browser state", () => {
  assert.equal(readCookieValue("a=1; lumina_session=member_102", COOKIE_NAME), "member_102");
  assert.equal(readCookieValue("lumina_session=%E0%A4%A", COOKIE_NAME), null);
  assert.equal(readCookieValue("", COOKIE_NAME), null);
  assert.equal(normalizeBasePath("/sample-repo/"), "/sample-repo");
  assert.equal(normalizeBasePath("/"), "");
  assert.equal(cookiePathForBasePath("/sample-repo/"), "/sample-repo");
  assert.equal(cookiePathForBasePath(undefined), "/");
});
