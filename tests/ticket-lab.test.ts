import assert from "node:assert/strict";
import test from "node:test";
import {
  PARTNER_APPROVAL_COOKIE,
  PARTNER_APPROVAL_STORAGE,
  PARTNER_APPROVAL_VALUE,
  readCookieValue,
  resolveBookingApproval,
} from "../app/ticketing/access";
import {
  DEFAULT_MEMBER_ID,
  lookupMemberReservations,
  searchPerformances,
} from "../app/ticketing/catalog";

test("booking stays closed without an approved partner state", () => {
  assert.deepEqual(resolveBookingApproval("", null), {
    approved: false,
    source: "none",
  });
  assert.deepEqual(
    resolveBookingApproval(`${PARTNER_APPROVAL_COOKIE}=pending`, "denied"),
    { approved: false, source: "none" },
  );
});

test("approved cookie or session state opens partner booking", () => {
  assert.deepEqual(
    resolveBookingApproval(
      `${PARTNER_APPROVAL_COOKIE}=${PARTNER_APPROVAL_VALUE}`,
      null,
    ),
    { approved: true, source: "cookie" },
  );
  assert.deepEqual(
    resolveBookingApproval("", PARTNER_APPROVAL_VALUE),
    { approved: true, source: "session" },
  );
  assert.equal(PARTNER_APPROVAL_STORAGE, "dimigo_booking_access");
});

test("malformed and unrelated cookie values are rejected", () => {
  assert.equal(
    readCookieValue(`theme=light; ${PARTNER_APPROVAL_COOKIE}=pending`, PARTNER_APPROVAL_COOKIE),
    "pending",
  );
  assert.equal(
    readCookieValue(`${PARTNER_APPROVAL_COOKIE}=%E0%A4%A`, PARTNER_APPROVAL_COOKIE),
    null,
  );
  assert.equal(readCookieValue("", PARTNER_APPROVAL_COOKIE), null);
});

test("performance search returns only public matching concerts", () => {
  const all = searchPerformances("");
  assert.equal(all.length, 4);
  assert.ok(all.every((item) => item.status === "published"));

  const matching = searchPerformances("블루");
  assert.deepEqual(matching.map((item) => item.title), ["블루 랩소디"]);
  assert.equal(searchPerformances("존재하지 않는 공연").length, 0);
});

test("reservation lookup returns only the signed-in member's records", () => {
  const own = lookupMemberReservations("", DEFAULT_MEMBER_ID);
  assert.equal(own.length, 1);
  assert.equal(own[0]?.bookingNumber, "DM-240731");

  assert.equal(
    lookupMemberReservations("dm-240731", DEFAULT_MEMBER_ID)[0]?.memberId,
    DEFAULT_MEMBER_ID,
  );
  assert.equal(
    lookupMemberReservations("DM-882104", DEFAULT_MEMBER_ID).length,
    0,
  );
  assert.equal(
    lookupMemberReservations("잘못된 번호", DEFAULT_MEMBER_ID).length,
    0,
  );
});
