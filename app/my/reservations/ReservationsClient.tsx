"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEFAULT_MEMBER_ID, lookupMemberReservations } from "@/app/ticketing/catalog";

export default function ReservationsClient() {
  const [bookingNumber, setBookingNumber] = useState("");
  const [submittedNumber, setSubmittedNumber] = useState("");
  const results = useMemo(() => lookupMemberReservations(submittedNumber, DEFAULT_MEMBER_ID), [submittedNumber]);

  return (
    <main className="service-main reservation-confirm-page">
      <section className="reservation-confirm-hero"><div className="ticket-container"><span>MY TICKET</span><h1>예매 확인</h1><p>예매번호로 관람 일정과 좌석을 확인하세요.</p></div></section>
      <section className="ticket-container reservation-confirm-content">
        <form onSubmit={(event) => { event.preventDefault(); setSubmittedNumber(bookingNumber); }}>
          <label htmlFor="reservation-number">예매번호</label>
          <div><input id="reservation-number" value={bookingNumber} onChange={(event) => setBookingNumber(event.target.value)} placeholder="DM-000000" autoCapitalize="characters" autoComplete="off" /><button type="submit">조회</button></div>
          <small>현재 로그인된 계정의 예매 내역만 확인할 수 있습니다.</small>
        </form>

        <div className="reservation-result-heading"><div><p>RESERVATIONS</p><h2>{submittedNumber ? "조회 결과" : "최근 예매"}</h2></div><span>{results.length}건</span></div>
        {results.length ? <div className="mobile-reservation-list">{results.map((reservation) => <article key={reservation.bookingNumber}><div className="reservation-ticket-top"><span>{reservation.status}</span><code>{reservation.bookingNumber}</code></div><div className="reservation-ticket-body"><div className="reservation-poster art-blue"><i /></div><div><small>CONCERT</small><h3>{reservation.performanceTitle}</h3><dl><div><dt>일시</dt><dd>{reservation.dateLabel}</dd></div><div><dt>장소</dt><dd>{reservation.venue}</dd></div><div><dt>좌석</dt><dd>{reservation.seats.join(", ")}</dd></div></dl></div></div><div className="reservation-ticket-footer"><span>결제 금액</span><strong>{reservation.amount.toLocaleString("ko-KR")}원</strong></div></article>)}</div> : <div className="empty-state"><strong>일치하는 예매 내역이 없습니다.</strong><p>예매번호를 다시 확인해 주세요.</p><button type="button" onClick={() => { setBookingNumber(""); setSubmittedNumber(""); }}>최근 예매 보기</button></div>}
        <Link className="plain-back-link" href="/demo/">← 디미고 티켓 홈</Link>
      </section>
    </main>
  );
}
