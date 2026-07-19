"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEFAULT_MEMBER_ID, lookupMemberReservations } from "@/app/ticketing/catalog";
import { useTicketing } from "@/app/ticketing/TicketingProvider";

export default function ReservationsClient() {
  const { linkTo } = useTicketing();
  const [bookingNumber, setBookingNumber] = useState("");
  const [submittedNumber, setSubmittedNumber] = useState("");
  const results = useMemo(
    () => lookupMemberReservations(submittedNumber, DEFAULT_MEMBER_ID),
    [submittedNumber],
  );

  return (
    <main className="account-page">
      <section className="account-hero">
        <div className="ticket-container narrow-container"><p className="ticket-eyebrow">MY TICKET</p><h1>예매 내역</h1><p>현재 계정으로 예매한 공연과 좌석 정보를 확인하세요.</p></div>
      </section>

      <section className="ticket-container narrow-container account-content">
        <div className="lookup-card">
          <div className="lookup-heading"><span aria-hidden="true">D</span><div><strong>디미고 예매 조회</strong><p>예매번호를 입력하면 내 예매 내역에서 빠르게 찾습니다.</p></div></div>
          <form className="booking-lookup" onSubmit={(event) => { event.preventDefault(); setSubmittedNumber(bookingNumber); }}>
            <label htmlFor="booking-number">예매번호</label>
            <div><input id="booking-number" value={bookingNumber} onChange={(event) => setBookingNumber(event.target.value)} placeholder="DM-000000" autoCapitalize="characters" autoComplete="off" /><button type="submit">조회하기</button></div>
          </form>
        </div>

        <div className="my-ticket-summary"><div><small>예매 완료</small><strong>{results.filter((item) => item.status === "예매 완료").length}</strong></div><div><small>취소 완료</small><strong>{results.filter((item) => item.status === "취소 완료").length}</strong></div><p>{submittedNumber ? `‘${submittedNumber}’ 조회 결과` : "전체 예매 내역"}</p></div>

        {results.length ? (
          <div className="reservation-list">
            {results.map((reservation) => (
              <article className="reservation-card" key={reservation.bookingNumber}>
                <div className="reservation-status"><span>{reservation.status}</span><small>{reservation.bookingNumber}</small></div>
                <div className="reservation-main">
                  <div className="mini-poster art-blue" aria-hidden="true"><i /></div>
                  <div className="reservation-copy"><span>콘서트</span><h2>{reservation.performanceTitle}</h2><dl><div><dt>관람 일시</dt><dd>{reservation.dateLabel}</dd></div><div><dt>공연장</dt><dd>{reservation.venue}</dd></div><div><dt>좌석</dt><dd>{reservation.seats.join(", ")}</dd></div><div><dt>예매자</dt><dd>{reservation.memberName}</dd></div></dl></div>
                  <div className="reservation-price"><small>결제 금액</small><strong>{reservation.amount.toLocaleString("ko-KR")}원</strong></div>
                </div>
              </article>
            ))}
          </div>
        ) : <div className="empty-state reservation-empty"><strong>일치하는 예매 내역이 없습니다.</strong><p>예매번호 형식을 확인하거나 전체 내역으로 돌아가세요.</p><button type="button" onClick={() => { setBookingNumber(""); setSubmittedNumber(""); }}>전체 내역 보기</button></div>}

        <Link className="subtle-back" href={linkTo("/demo/")}>← 디미고 티켓 홈으로</Link>
      </section>
    </main>
  );
}
