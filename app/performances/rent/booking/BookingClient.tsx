"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { bookingSeats } from "@/app/ticketing/data";
import {
  PARTNER_APPROVAL_STORAGE,
  resolveBookingApproval,
} from "@/app/ticketing/access";
import { useTicketing } from "@/app/ticketing/TicketingProvider";

const SNAPSHOT_SEPARATOR = "\u241f";

function subscribeToApproval() {
  return () => undefined;
}

function getApprovalSnapshot() {
  return `${document.cookie}${SNAPSHOT_SEPARATOR}${sessionStorage.getItem(PARTNER_APPROVAL_STORAGE) ?? ""}`;
}

function getServerApprovalSnapshot() {
  return SNAPSHOT_SEPARATOR;
}

export default function BookingClient() {
  const { linkTo } = useTicketing();
  const approvalSnapshot = useSyncExternalStore(
    subscribeToApproval,
    getApprovalSnapshot,
    getServerApprovalSnapshot,
  );
  const separatorIndex = approvalSnapshot.indexOf(SNAPSHOT_SEPARATOR);
  const cookieHeader = approvalSnapshot.slice(0, separatorIndex);
  const storedApproval = approvalSnapshot.slice(separatorIndex + 1) || null;
  const approval = useMemo(
    () => resolveBookingApproval(cookieHeader, storedApproval),
    [cookieHeader, storedApproval],
  );
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const [partnerDialogOpen, setPartnerDialogOpen] = useState(false);
  const [partnerCode, setPartnerCode] = useState("");
  const [partnerError, setPartnerError] = useState(false);

  if (!approval.approved) {
    return (
      <main className="booking-page booking-closed-page">
        <div className="booking-progress"><div className="ticket-container"><strong>DIMIGO LIVE : BLUE HOUR</strong><span className="sale-ended-chip">판매 종료</span></div></div>
        <section className="ticket-container closed-booking-content">
          <div className="closed-performance-art art-blue" aria-hidden="true"><i /></div>
          <div className="closed-booking-copy">
            <p className="ticket-eyebrow">BOOKING CLOSED</p>
            <h1>예매 기간이 종료되었습니다</h1>
            <p>DIMIGO LIVE : BLUE HOUR 일반 예매가 마감되었습니다.<br />취소 좌석 발생 시 알림 신청 고객에게 순차 안내됩니다.</p>
            <dl><div><dt>공연명</dt><dd>DIMIGO LIVE : BLUE HOUR</dd></div><div><dt>공연 일시</dt><dd>2026. 07. 26 (일) 19:00</dd></div><div><dt>예매 기간</dt><dd>2026. 06. 30 — 07. 18</dd></div><div><dt>공연장</dt><dd>디미고 아레나</dd></div></dl>
            <div className="closed-actions"><button type="button">취소표 알림 신청</button><button type="button" className="partner-entry" onClick={() => setPartnerDialogOpen(true)}>관계자 예매</button><Link href={linkTo("/demo/")}>다른 공연 보기</Link></div>
          </div>
        </section>
        {partnerDialogOpen ? (
          <div className="partner-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setPartnerDialogOpen(false); }}>
            <section className="partner-dialog" role="dialog" aria-modal="true" aria-labelledby="partner-dialog-title">
              <button type="button" className="partner-dialog-close" aria-label="닫기" onClick={() => setPartnerDialogOpen(false)}>×</button>
              <p className="ticket-eyebrow">PARTNER ACCESS</p>
              <h2 id="partner-dialog-title">관계자 전용 예매</h2>
              <p>발급받은 인증 코드를 입력해 주세요.</p>
              <form onSubmit={(event) => { event.preventDefault(); setPartnerError(true); }}>
                <label htmlFor="partner-code">관계자 인증 코드</label>
                <input id="partner-code" value={partnerCode} onChange={(event) => { setPartnerCode(event.target.value); setPartnerError(false); }} autoComplete="off" required />
                {partnerError ? <span role="alert">인증 정보를 확인해 주세요.</span> : null}
                <button type="submit">인증하기</button>
              </form>
            </section>
          </div>
        ) : null}
      </main>
    );
  }

  const selectedSeatData = bookingSeats.filter(
    (seat) => seat.state === "available" && selectedSeats.includes(seat.id),
  );
  const selectedSeatIds = new Set(selectedSeatData.map((seat) => seat.id));
  const total = selectedSeatData.reduce((sum, seat) => sum + seat.price, 0);

  const toggleSeat = (seatId: string) => {
    setConfirmed(false);
    setSelectedSeats((current) => {
      const validCurrent = current.filter((id) =>
        bookingSeats.some((seat) => seat.id === id && seat.state === "available"),
      );
      if (validCurrent.includes(seatId)) return validCurrent.filter((id) => id !== seatId);
      return validCurrent.length >= 2 ? validCurrent : [...validCurrent, seatId];
    });
  };

  return (
    <main className="booking-page authorized-booking">
      <div className="booking-progress">
        <div className="ticket-container"><strong>DIMIGO LIVE : BLUE HOUR <em>관계자 예매</em></strong><ol><li className="is-current"><span>1</span>좌석 선택</li><li><span>2</span>예매 정보</li><li><span>3</span>확인</li></ol></div>
      </div>
      <section className="ticket-container booking-content">
        <div className="booking-heading">
          <div><p className="ticket-eyebrow">PARTNER BOOKING</p><h1>좌석을 선택해 주세요</h1><p>2026. 07. 26 (일) 19:00 · 디미고 아레나</p></div>
          <div className="partner-approved"><span aria-hidden="true">✓</span><div><small>관계자 예매</small><strong>승인 완료</strong></div></div>
        </div>

        <div className="booking-grid">
          <div className="seat-card">
            <div className="stage"><span>STAGE</span></div>
            <div className="seat-legend"><span><i className="legend-available" />선택 가능</span><span><i className="legend-held" />선점 좌석</span><span><i className="legend-sold" />예매 완료</span><span><i className="legend-selected" />선택 좌석</span></div>
            <div className="seat-map" aria-label="좌석 배치도">
              {["A", "B", "C"].map((row) => (
                <div className="seat-row" key={row}><b>{row}</b>{bookingSeats.filter((seat) => seat.id.startsWith(row)).map((seat) => {
                  const selectable = seat.state === "available";
                  const selected = selectedSeatIds.has(seat.id);
                  return <button type="button" key={seat.id} className={`${seat.state} ${selected ? "is-selected" : ""}`} disabled={!selectable} onClick={() => toggleSeat(seat.id)} aria-pressed={selected} aria-label={`${seat.id} ${seat.grade}석 ${selectable ? "선택 가능" : "선택 불가"}`}>{seat.id.slice(2)}</button>;
                })}</div>
              ))}
            </div>
            <div className="seat-grade-info"><span><i className="grade-vip" />VIP석 <strong>99,000원</strong></span><span><i className="grade-r" />R석 <strong>77,000원</strong></span><span><i className="grade-s" />S석 <strong>55,000원</strong></span></div>
          </div>

          <aside className="booking-summary">
            <div className="summary-performance"><div className="summary-poster art-blue" aria-hidden="true"><i /></div><div><span>콘서트</span><strong>DIMIGO LIVE : BLUE HOUR</strong><small>120분 · 만 12세 이상</small></div></div>
            <dl><div><dt>관람 일시</dt><dd>2026. 07. 26 19:00</dd></div><div><dt>공연장</dt><dd>디미고 아레나</dd></div></dl>
            <div className="chosen-seats"><div><strong>선택 좌석</strong><small>최대 2매</small></div>{selectedSeatData.length ? selectedSeatData.map((seat) => <span key={seat.id}><b>{seat.grade}석 {seat.id}</b><em>{seat.price.toLocaleString("ko-KR")}원</em></span>) : <p>좌석 배치도에서 원하는 좌석을 선택해 주세요.</p>}</div>
            <div className="booking-total"><span>총 결제 예정 금액</span><strong>{total.toLocaleString("ko-KR")}원</strong></div>
            <button type="button" className="booking-next" disabled={!selectedSeatData.length} onClick={() => setConfirmed(true)}>예매 정보 입력</button>
            {confirmed && selectedSeatData.length ? <p className="booking-confirmed" role="status">좌석이 5분 동안 임시 선택되었습니다.</p> : null}
            <Link className="booking-back" href={linkTo("/demo/")}>공연 목록으로</Link>
          </aside>
        </div>
      </section>
    </main>
  );
}
