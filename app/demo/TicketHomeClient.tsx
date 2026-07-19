"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { performances } from "@/app/ticketing/data";
import { searchPerformances } from "@/app/ticketing/catalog";

export default function TicketHomeClient() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const results = useMemo(() => searchPerformances(submittedQuery), [submittedQuery]);
  const published = performances.filter((item) => item.status === "published");
  const visiblePerformances = submittedQuery ? results : published;

  return (
    <main className="service-main home-page">
      <section className="home-search ticket-container">
        <p>DIMIGO TICKET</p>
        <h1>오늘은 어떤 무대를<br />만나고 싶나요?</h1>
        <form onSubmit={(event) => { event.preventDefault(); setSubmittedQuery(query); }}>
          <label htmlFor="home-ticket-search">공연 검색</label>
          <div><span aria-hidden="true">⌕</span><input id="home-ticket-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="공연명, 아티스트를 검색하세요" autoComplete="off" /><button type="submit">검색</button></div>
        </form>
      </section>

      <Link className="reservation-check-strip ticket-container" href="/my/reservations/">
        <span aria-hidden="true">✓</span><div><strong>예매 확인</strong><small>예매번호와 관람 정보를 확인하세요</small></div><b aria-hidden="true">→</b>
      </Link>

      <section className="home-section ticket-container" aria-labelledby="popular-title">
        <div className="compact-section-heading"><div><p>POPULAR</p><h2 id="popular-title">인기 티켓</h2></div><Link href="/performances/">전체보기</Link></div>
        <div className="popular-ticket-grid">
          {published.slice(0, 3).map((performance, index) => {
            const content = <>
              <div className={`popular-poster ${performance.artClass}`}><span>{String(index + 1).padStart(2, "0")}</span><i /><b>{performance.category}</b></div>
              <strong>{performance.title}</strong><small>{performance.dateLabel}</small>
            </>;
            return performance.bookable
              ? <Link className="popular-ticket-card" href="/performances/rent/" key={performance.id}>{content}</Link>
              : <article className="popular-ticket-card is-upcoming" key={performance.id}>{content}<em>상세 준비 중</em></article>;
          })}
          <Link className="club-promo-card" href="/club/"><span>DIMIGO</span><strong>CLUB</strong><p>좋아하는 공연을<br />더 가까이 만나는 방법</p><b>멤버십 보기 →</b></Link>
        </div>
      </section>

      <section className="home-section ticket-container" aria-labelledby="all-show-title">
        <div className="compact-section-heading"><div><p>ON STAGE</p><h2 id="all-show-title">공연 목록</h2></div><span>{visiblePerformances.length}개</span></div>
        {submittedQuery ? <div className="simple-search-result" role="status"><strong>‘{submittedQuery}’ 검색 결과</strong><span>{results.length}개의 공연을 찾았습니다.</span></div> : null}
        {visiblePerformances.length ? (
          <div className="compact-performance-list">
            {visiblePerformances.map((performance) => {
              const content = <>
                <div className={`list-poster ${performance.artClass}`} aria-hidden="true"><i /></div>
                <div className="list-performance-copy"><span>{performance.category}</span><strong>{performance.title}</strong><small>{performance.dateLabel}</small><p>{performance.venue}</p></div>
              </>;
              return performance.bookable
                ? <Link href="/performances/rent/" key={performance.id}>{content}<b aria-hidden="true">→</b></Link>
                : <article className="is-upcoming" key={performance.id}>{content}<b>준비 중</b></article>;
            })}
          </div>
        ) : <div className="empty-state"><strong>검색 결과가 없습니다.</strong><p>검색어를 다시 확인해 주세요.</p><button type="button" onClick={() => { setQuery(""); setSubmittedQuery(""); }}>전체 공연 보기</button></div>}
      </section>
    </main>
  );
}
