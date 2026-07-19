"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { DEFAULT_MEMBER_ID, RESERVATION_INJECTION_PAYLOAD, lookupReservations } from "@/app/ticketing/lab";
import { useTicketLab } from "@/app/ticketing/TicketingProvider";

export default function ReservationsClient() {
  const { labVisible, linkTo, protectedMode } = useTicketLab();
  const [bookingNumber, setBookingNumber] = useState("");
  const [submittedNumber, setSubmittedNumber] = useState("");

  const result = useMemo(
    () => lookupReservations(submittedNumber, DEFAULT_MEMBER_ID, protectedMode),
    [protectedMode, submittedNumber],
  );

  return (
    <main className="account-page">
      <section className="account-hero">
        <div className="ticket-container narrow-container">
          <p className="ticket-eyebrow">MY TICKET</p>
          <h1>예매 내역</h1>
          <p>예매번호로 공연 일정, 좌석과 결제 상태를 확인하세요.</p>
        </div>
      </section>

      <section className="ticket-container narrow-container account-content">
        <div className="lookup-card">
          <div className="lookup-heading">
            <span aria-hidden="true">T</span>
            <div><strong>예매번호 조회</strong><p>예매 완료 메시지에 안내된 번호를 입력해 주세요.</p></div>
          </div>
          <form
            className="booking-lookup"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmittedNumber(bookingNumber);
            }}
          >
            <label htmlFor="booking-number">예매번호</label>
            <div>
              <input
                id="booking-number"
                value={bookingNumber}
                onChange={(event) => setBookingNumber(event.target.value)}
                placeholder="LM-000000"
                autoCapitalize="characters"
                autoComplete="off"
              />
              <button type="submit">조회하기</button>
            </div>
            {labVisible ? (
              <button className="payload-shortcut" type="button" onClick={() => setBookingNumber(RESERVATION_INJECTION_PAYLOAD)}>실습 입력값 채우기</button>
            ) : null}
          </form>
        </div>

        {submittedNumber ? (
          <div className={`lookup-result-notice ${result.attackDetected ? "is-warning" : ""} ${result.blocked ? "is-blocked" : ""}`} role="status">
            <span aria-hidden="true">{result.blocked ? "!" : result.items.length ? "✓" : "i"}</span>
            <div><strong>{result.blocked ? "조회 요청이 차단되었습니다." : result.items.length ? `${result.items.length}건을 확인했습니다.` : "조회 결과가 없습니다."}</strong><p>{result.message}</p></div>
          </div>
        ) : null}

        <div className="reservation-list">
          {result.items.map((reservation) => (
            <article className="reservation-card" key={reservation.bookingNumber}>
              <div className="reservation-status"><span>{reservation.status}</span><small>{reservation.bookingNumber}</small></div>
              <div className="reservation-main">
                <div className="mini-poster art-blue" aria-hidden="true"><i /></div>
                <div className="reservation-copy">
                  <span>연극</span>
                  <h2>{reservation.performanceTitle}</h2>
                  <dl>
                    <div><dt>관람 일시</dt><dd>{reservation.dateLabel}</dd></div>
                    <div><dt>공연장</dt><dd>{reservation.venue}</dd></div>
                    <div><dt>좌석</dt><dd>{reservation.seats.join(", ")}</dd></div>
                    <div><dt>예매자</dt><dd>{reservation.memberName} <small>합성 회원</small></dd></div>
                  </dl>
                </div>
                <div className="reservation-price"><small>결제 금액</small><strong>{reservation.amount.toLocaleString("ko-KR")}원</strong></div>
              </div>
            </article>
          ))}
        </div>

        {!submittedNumber ? (
          <div className="account-help"><strong>예매번호를 잊으셨나요?</strong><p>현재 로그인한 계정의 대표 예매번호는 <code>LM-240731</code>입니다.</p></div>
        ) : null}
        <Link className="subtle-back" href={linkTo("/demo/")}>← 공연 목록으로 돌아가기</Link>
      </section>
    </main>
  );
}
