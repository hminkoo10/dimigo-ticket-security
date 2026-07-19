"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { inventoryRows } from "@/app/ticketing/data";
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

export default function InventoryClient() {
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
  const [salesLocked, setSalesLocked] = useState(false);

  const totalCapacity = inventoryRows.reduce((sum, row) => sum + row.capacity, 0);
  const totalSold = inventoryRows.reduce((sum, row) => sum + row.sold, 0);
  const totalHeld = inventoryRows.reduce((sum, row) => sum + row.held, 0);

  if (!approval.approved) {
    return (
      <main className="staff-page">
        <section className="ticket-container access-denied">
          <p className="ticket-eyebrow">DIMIGO PARTNER</p>
          <div className="denied-symbol" aria-hidden="true"><span>D</span></div>
          <h1>접근 권한이 없습니다</h1>
          <p>디미고 파트너 계정으로 다시 로그인해 주세요.</p>
          <Link href={linkTo("/demo/")}>디미고 티켓 홈</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="staff-page staff-dashboard">
      <div className="staff-subnav">
        <div className="ticket-container"><strong>DIMIGO PARTNER</strong><nav aria-label="파트너 메뉴"><span className="is-active">좌석 재고</span><span>판매 현황</span><span>공연 정보</span></nav><div className="operator-chip"><i /> 운영 중</div></div>
      </div>
      <section className="ticket-container staff-content">
        <div className="staff-heading">
          <div><p className="ticket-eyebrow">INVENTORY · DIMIGO ARENA</p><h1>DIMIGO LIVE : BLUE HOUR <span>좌석 재고</span></h1><p>2026. 07. 26 (일) 19:00 · 디미고 아레나</p></div>
          <button type="button" className={salesLocked ? "is-locked" : ""} onClick={() => setSalesLocked((value) => !value)}>{salesLocked ? "판매 잠금 해제" : "판매 일시 잠금"}</button>
        </div>

        {salesLocked ? <div className="sales-lock-notice">현재 회차의 신규 좌석 판매가 일시 중지되었습니다.</div> : null}

        <div className="inventory-metrics">
          <article><span>전체 좌석</span><strong>{totalCapacity}</strong><small>3개 등급</small></article>
          <article><span>판매 좌석</span><strong>{totalSold}</strong><small>{Math.round((totalSold / totalCapacity) * 100)}% 판매율</small></article>
          <article><span>선점 좌석</span><strong>{totalHeld}</strong><small>10분 내 결제 대기</small></article>
          <article><span>판매 가능</span><strong>{totalCapacity - totalSold - totalHeld}</strong><small>실시간 재고</small></article>
        </div>

        <div className="inventory-panel">
          <div className="inventory-panel-heading"><div><strong>구역별 판매 현황</strong><span>마지막 동기화 19:42:08</span></div><button type="button">CSV 내보내기</button></div>
          <div className="inventory-table-wrap">
            <table>
              <thead><tr><th>좌석 구역</th><th>전체</th><th>판매</th><th>선점</th><th>잔여</th><th>판매율</th><th>기본가</th></tr></thead>
              <tbody>
                {inventoryRows.map((row) => {
                  const remaining = row.capacity - row.sold - row.held;
                  const rate = Math.round((row.sold / row.capacity) * 100);
                  return <tr key={row.section}><td><strong>{row.section}</strong></td><td>{row.capacity}</td><td>{row.sold}</td><td>{row.held}</td><td>{remaining}</td><td><div className="sales-rate"><span><i style={{ width: `${rate}%` }} /></span><b>{rate}%</b></div></td><td>{row.price.toLocaleString("ko-KR")}원</td></tr>;
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="staff-lower-grid">
          <article><div><strong>최근 좌석 변동</strong><small>실시간 이벤트</small></div><ul><li><span className="event-sold">판매</span><p>R B구역 28번</p><time>19:42:08</time></li><li><span className="event-held">선점</span><p>VIP A구역 03번</p><time>19:41:22</time></li><li><span className="event-release">해제</span><p>S C구역 17번</p><time>19:39:51</time></li></ul></article>
          <article><div><strong>판매 구성</strong><small>좌석 등급 기준</small></div><div className="sales-composition"><div className="donut-chart"><span><strong>{Math.round((totalSold / totalCapacity) * 100)}%</strong><small>판매</small></span></div><ul>{inventoryRows.map((row) => <li key={row.section}><i /><span>{row.section}</span><strong>{row.sold}석</strong></li>)}</ul></div></article>
        </div>
      </section>
    </main>
  );
}
