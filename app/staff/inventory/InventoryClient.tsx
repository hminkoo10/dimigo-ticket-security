"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { inventoryRows } from "@/app/ticketing/data";
import { resolveStaffAccess } from "@/app/ticketing/lab";
import { useTicketLab } from "@/app/ticketing/TicketingProvider";

export default function InventoryClient() {
  const { linkTo, protectedMode, storedRole } = useTicketLab();
  const [salesLocked, setSalesLocked] = useState(false);

  const access = useMemo(
    () => resolveStaffAccess(storedRole, protectedMode),
    [protectedMode, storedRole],
  );

  if (!access.allowed) {
    return (
      <main className="staff-page">
        <section className="access-denied ticket-container">
          <div className="denied-symbol" aria-hidden="true"><span>!</span></div>
          <p className="ticket-eyebrow">PARTNER CENTER</p>
          <h1>접근 권한이 없습니다</h1>
          <p>좌석 재고 관리는 등록된 공연 운영자만 이용할 수 있습니다.<br />계정 권한을 확인하거나 파트너 담당자에게 문의해 주세요.</p>
          {access.blocked ? (
            <div className="staff-block-notice" role="status"><strong>역할 변경 시도를 차단했습니다.</strong><span>{access.message}</span></div>
          ) : null}
          <dl className="access-facts"><div><dt>현재 역할</dt><dd>{access.requestedRole}</dd></div><div><dt>필요 역할</dt><dd>operator</dd></div><div><dt>오류 코드</dt><dd>AUTH-403</dd></div></dl>
          <Link href={linkTo("/demo/")}>루미나 티켓으로 돌아가기</Link>
        </section>
      </main>
    );
  }

  const totalCapacity = inventoryRows.reduce((sum, row) => sum + row.capacity, 0);
  const totalSold = inventoryRows.reduce((sum, row) => sum + row.sold, 0);
  const totalHeld = inventoryRows.reduce((sum, row) => sum + row.held, 0);

  return (
    <main className="staff-page staff-dashboard">
      <div className="staff-subnav">
        <div className="ticket-container"><strong>PARTNER CENTER</strong><nav aria-label="파트너 메뉴"><span className="is-active">좌석 재고</span><span>판매 현황</span><span>공연 정보</span></nav><div className="operator-chip"><i /> 운영자</div></div>
      </div>
      <section className="ticket-container staff-content">
        <div className="staff-heading">
          <div><p className="ticket-eyebrow">INVENTORY · ARTE SPACE</p><h1>밤의 미술관 <span>좌석 재고</span></h1><p>2026. 07. 26 (일) 19:00 · 아르떼 스페이스 1관</p></div>
          <button type="button" className={salesLocked ? "is-locked" : ""} onClick={() => setSalesLocked((value) => !value)}>{salesLocked ? "판매 잠금 해제" : "판매 일시 잠금"}</button>
        </div>

        <div className="staff-access-warning" role="status"><span aria-hidden="true">↗</span><div><strong>운영자 세션으로 접근했습니다.</strong><p>{access.message}</p></div><code>{access.requestedRole}</code></div>
        {salesLocked ? <div className="sales-lock-notice">현재 회차의 신규 좌석 판매가 가상으로 잠겼습니다. 새로고침하면 초기화됩니다.</div> : null}

        <div className="inventory-metrics">
          <article><span>전체 좌석</span><strong>{totalCapacity}</strong><small>3개 등급</small></article>
          <article><span>판매 좌석</span><strong>{totalSold}</strong><small>{Math.round((totalSold / totalCapacity) * 100)}% 판매율</small></article>
          <article><span>선점 좌석</span><strong>{totalHeld}</strong><small>10분 내 결제 대기</small></article>
          <article><span>판매 가능</span><strong>{totalCapacity - totalSold - totalHeld}</strong><small>실시간 가상 재고</small></article>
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
          <article><div><strong>최근 좌석 변동</strong><small>가상 이벤트 로그</small></div><ul><li><span className="event-sold">판매</span><p>R B구역 28번</p><time>19:42:08</time></li><li><span className="event-held">선점</span><p>VIP A구역 03번</p><time>19:41:22</time></li><li><span className="event-release">해제</span><p>S C구역 17번</p><time>19:39:51</time></li></ul></article>
          <article><div><strong>판매 구성</strong><small>좌석 등급 기준</small></div><div className="sales-composition"><div className="donut-chart"><span><strong>{Math.round((totalSold / totalCapacity) * 100)}%</strong><small>판매</small></span></div><ul>{inventoryRows.map((row) => <li key={row.section}><i /><span>{row.section}</span><strong>{row.sold}석</strong></li>)}</ul></div></article>
        </div>
      </section>
    </main>
  );
}
