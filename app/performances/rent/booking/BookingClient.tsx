"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { bookingSeats } from "@/app/ticketing/data";
import {
  filterSelectableBookingSeats,
  isBookingSeatSelectable,
  resolveBookingIdentity,
} from "@/app/ticketing/lab";
import { useTicketLab } from "@/app/ticketing/TicketingProvider";

export default function BookingClient() {
  const { cookieHeader, linkTo, protectedMode } = useTicketLab();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);

  const identity = useMemo(
    () => resolveBookingIdentity(cookieHeader, protectedMode),
    [cookieHeader, protectedMode],
  );
  const selectedSeatData = filterSelectableBookingSeats(
    selectedSeats,
    identity.member?.id,
  );
  const selectableSelection = new Set(selectedSeatData.map((seat) => seat.id));
  const total = selectedSeatData.reduce((sum, seat) => sum + seat.price, 0);

  const toggleSeat = (seatId: string) => {
    setConfirmed(false);
    setSelectedSeats((current) => {
      const validCurrent: string[] = filterSelectableBookingSeats(
        current,
        identity.member?.id,
      ).map((seat) => seat.id);

      if (validCurrent.includes(seatId)) {
        return validCurrent.filter((id) => id !== seatId);
      }
      return validCurrent.length >= 2 ? validCurrent : [...validCurrent, seatId];
    });
  };

  return (
    <main className="booking-page">
      <div className="booking-progress">
        <div className="ticket-container">
          <strong>밤의 미술관</strong>
          <ol><li className="is-current"><span>1</span>좌석 선택</li><li><span>2</span>할인 선택</li><li><span>3</span>결제</li></ol>
        </div>
      </div>

      <section className="ticket-container booking-content">
        <div className="booking-heading">
          <div><p className="ticket-eyebrow">SEAT SELECTION</p><h1>좌석을 선택해 주세요</h1><p>2026. 07. 26 (일) 19:00 · 아르떼 스페이스 1관</p></div>
          <div className="session-member"><span aria-hidden="true">◯</span><div><small>현재 예매 회원</small><strong>{identity.member?.name ?? "알 수 없는 회원"}</strong><code>{identity.requestedMemberId}</code></div></div>
        </div>

        {identity.tampered ? (
          <div className={`identity-notice ${identity.blocked ? "is-blocked" : "is-warning"}`} role="status">
            <span aria-hidden="true">{identity.blocked ? "!" : "↗"}</span>
            <div><strong>{identity.blocked ? "변경된 세션을 거부했습니다." : "회원 세션이 변경되었습니다."}</strong><p>{identity.message}</p></div>
          </div>
        ) : null}

        <div className="booking-grid">
          <div className="seat-card">
            <div className="stage"><span>STAGE</span></div>
            <div className="seat-legend"><span><i className="legend-available" />선택 가능</span><span><i className="legend-held" />선점 좌석</span><span><i className="legend-sold" />예매 완료</span><span><i className="legend-selected" />선택 좌석</span></div>
            <div className="seat-map" aria-label="좌석 배치도">
              {["A", "B", "C"].map((row) => (
                <div className="seat-row" key={row}>
                  <b>{row}</b>
                  {bookingSeats.filter((seat) => seat.id.startsWith(row)).map((seat) => {
                    const ownHeld = seat.state === "held" && seat.holderId === identity.member?.id;
                    const selectable = isBookingSeatSelectable(seat, identity.member?.id);
                    const selected = selectableSelection.has(seat.id);
                    return (
                      <button
                        type="button"
                        key={seat.id}
                        className={`${seat.state} ${ownHeld ? "is-own-held" : ""} ${selected ? "is-selected" : ""}`}
                        disabled={!selectable}
                        onClick={() => toggleSeat(seat.id)}
                        aria-pressed={selected}
                        aria-label={`${seat.id} ${seat.grade}석 ${selectable ? "선택 가능" : "선택 불가"}`}
                      >{seat.id.slice(2)}</button>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="seat-grade-info">
              <span><i className="grade-vip" />VIP석 <strong>99,000원</strong></span>
              <span><i className="grade-r" />R석 <strong>77,000원</strong></span>
              <span><i className="grade-s" />S석 <strong>55,000원</strong></span>
            </div>
          </div>

          <aside className="booking-summary">
            <div className="summary-performance"><div className="summary-poster art-blue" aria-hidden="true"><i /></div><div><span>연극</span><strong>밤의 미술관</strong><small>120분 · 만 12세 이상</small></div></div>
            <dl><div><dt>관람 일시</dt><dd>2026. 07. 26 19:00</dd></div><div><dt>공연장</dt><dd>아르떼 스페이스 1관</dd></div></dl>
            <div className="chosen-seats">
              <div><strong>선택 좌석</strong><small>최대 2매</small></div>
              {selectedSeatData.length ? selectedSeatData.map((seat) => <span key={seat.id}><b>{seat.grade}석 {seat.id}</b><em>{seat.price.toLocaleString("ko-KR")}원</em></span>) : <p>좌석 배치도에서 원하는 좌석을 선택해 주세요.</p>}
            </div>
            <div className="booking-total"><span>총 결제 예정 금액</span><strong>{total.toLocaleString("ko-KR")}원</strong></div>
            <button type="button" className="booking-next" disabled={!selectedSeatData.length} onClick={() => setConfirmed(true)}>다음 단계</button>
            {confirmed && selectedSeatData.length ? <p className="booking-confirmed" role="status">좌석 선택이 확인되었습니다. 이 가상 서비스에서는 결제가 진행되지 않습니다.</p> : null}
            <Link className="booking-back" href={linkTo("/demo/")}>공연 목록으로</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
