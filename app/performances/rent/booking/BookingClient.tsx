"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { bookingSeats } from "@/app/ticketing/data";
import { PARTNER_APPROVAL_STORAGE, resolveBookingApproval } from "@/app/ticketing/access";

const SNAPSHOT_SEPARATOR = "\u241f";
function subscribeToApproval() { return () => undefined; }
function getApprovalSnapshot() { return `${document.cookie}${SNAPSHOT_SEPARATOR}${sessionStorage.getItem(PARTNER_APPROVAL_STORAGE) ?? ""}`; }
function getServerApprovalSnapshot() { return SNAPSHOT_SEPARATOR; }

export default function BookingClient() {
  const approvalSnapshot = useSyncExternalStore(subscribeToApproval, getApprovalSnapshot, getServerApprovalSnapshot);
  const separatorIndex = approvalSnapshot.indexOf(SNAPSHOT_SEPARATOR);
  const cookieHeader = approvalSnapshot.slice(0, separatorIndex);
  const storedApproval = approvalSnapshot.slice(separatorIndex + 1) || null;
  const approval = useMemo(() => resolveBookingApproval(cookieHeader, storedApproval), [cookieHeader, storedApproval]);
  const [accessCode, setAccessCode] = useState("");
  const [codeError, setCodeError] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!approval.approved) {
    return (
      <main className="service-main restricted-booking-page">
        <section className="restricted-booking-card">
          <div className="restriction-icon" aria-hidden="true">!</div>
          <span className="restriction-label">BOOKING CLOSED</span>
          <h1>예매 기간이 종료되었습니다</h1>
          <p>DIMIGO LIVE : BLUE HOUR의 일반 예매가 마감되었습니다.<br />관계자 초대 예매는 승인 코드를 확인해 주세요.</p>
          <div className="restriction-details"><div><small>공연 일시</small><strong>2026. 07. 26 19:00</strong></div><div><small>공연장</small><strong>디미고 아레나</strong></div></div>
          <form className="access-code-panel" onSubmit={(event) => { event.preventDefault(); setCodeError(true); }}>
            <div><span aria-hidden="true">◇</span><div><strong>관계자 승인 코드</strong><small>초대 메시지로 전달된 코드를 입력하세요</small></div></div>
            <label htmlFor="partner-code">승인 코드</label>
            <div className="code-entry-row"><input id="partner-code" value={accessCode} onChange={(event) => { setAccessCode(event.target.value); setCodeError(false); }} placeholder="승인 코드 입력" autoComplete="off" /><button type="submit">확인</button></div>
            {codeError ? <p role="status">유효한 승인 코드를 확인할 수 없습니다.</p> : null}
          </form>
          <Link href="/performances/rent/">공연 상세로 돌아가기</Link>
        </section>
      </main>
    );
  }

  const selectedSeatData = bookingSeats.filter((seat) => seat.state === "available" && selectedSeats.includes(seat.id));
  const selectedSeatIds = new Set(selectedSeatData.map((seat) => seat.id));
  const total = selectedSeatData.reduce((sum, seat) => sum + seat.price, 0);
  const toggleSeat = (seatId: string) => {
    setSubmitted(false);
    setSelectedSeats((current) => current.includes(seatId) ? current.filter((id) => id !== seatId) : current.length >= 2 ? current : [...current, seatId]);
  };

  return (
    <main className="service-main partner-booking-page">
      <section className="ticket-container partner-booking-heading"><span>INVITATION BOOKING</span><h1>관계자 예매 정보</h1><p>DIMIGO LIVE : BLUE HOUR · 2026. 07. 26 19:00</p><ol><li className="is-active">1 좌석</li><li>2 예매자</li><li>3 확인</li></ol></section>
      <section className="ticket-container partner-booking-layout">
        <div className="partner-booking-main">
          <article className="mobile-seat-panel">
            <div className="stage"><span>STAGE</span></div>
            <div className="seat-legend"><span><i className="legend-available" />선택 가능</span><span><i className="legend-held" />선점</span><span><i className="legend-sold" />판매 완료</span><span><i className="legend-selected" />선택</span></div>
            <div className="seat-map" aria-label="좌석 배치도">
              {["A", "B", "C"].map((row) => <div className="seat-row" key={row}><b>{row}</b>{bookingSeats.filter((seat) => seat.id.startsWith(row)).map((seat) => { const selectable = seat.state === "available"; const selected = selectedSeatIds.has(seat.id); return <button type="button" key={seat.id} className={`${seat.state} ${selected ? "is-selected" : ""}`} disabled={!selectable} onClick={() => toggleSeat(seat.id)} aria-pressed={selected} aria-label={`${seat.id} ${selectable ? "선택 가능" : "선택 불가"}`}>{seat.id.slice(2)}</button>; })}</div>)}
            </div>
            <div className="seat-grade-info"><span><i className="grade-vip" />VIP 99,000원</span><span><i className="grade-r" />R 77,000원</span><span><i className="grade-s" />S 55,000원</span></div>
          </article>

          <article className="booker-information"><div><span>02</span><h2>예매자 정보</h2></div><div className="booker-form-grid"><label>이름<input value={name} onChange={(event) => setName(event.target.value)} placeholder="이름 입력" /></label><label>휴대전화<input value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="010-0000-0000" inputMode="tel" /></label><label className="full-field">이메일<input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="ticket@example.com" inputMode="email" /></label></div></article>
        </div>

        <aside className="mobile-booking-summary">
          <div><span>콘서트</span><strong>DIMIGO LIVE : BLUE HOUR</strong><small>디미고 아레나</small></div>
          <dl><div><dt>선택 좌석</dt><dd>{selectedSeatData.length ? selectedSeatData.map((seat) => `${seat.grade} ${seat.id}`).join(", ") : "선택 전"}</dd></div><div><dt>매수</dt><dd>{selectedSeatData.length}매</dd></div></dl>
          <p><span>결제 예정 금액</span><strong>{total.toLocaleString("ko-KR")}원</strong></p>
          <button type="button" disabled={!selectedSeatData.length || !name || !phone || !email} onClick={() => setSubmitted(true)}>예매 신청</button>
          {submitted ? <div className="booking-success" role="status"><strong>예매 정보가 확인되었습니다.</strong><span>좌석은 5분 동안 유지됩니다.</span></div> : null}
        </aside>
      </section>
    </main>
  );
}
