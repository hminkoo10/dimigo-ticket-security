"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { performances } from "@/app/ticketing/data";
import { searchPerformances } from "@/app/ticketing/catalog";
import { useTicketing } from "@/app/ticketing/TicketingProvider";

const categories = ["콘서트", "뮤지컬", "연극", "클래식", "무용", "페스티벌"];
const openingSchedule = [
  { day: "19", weekday: "일", time: "14:00", title: "블루 랩소디", venue: "디미고 아트홀", status: "오늘 오픈" },
  { day: "22", weekday: "수", time: "11:00", title: "CITY WAVE 2026", venue: "시티파크 메인 스테이지", status: "오픈 예정" },
  { day: "24", weekday: "금", time: "20:00", title: "우리의 여름", venue: "세온아트센터", status: "오픈 예정" },
  { day: "27", weekday: "월", time: "14:00", title: "DIMIGO LIVE : DAYBREAK", venue: "디미고 아레나", status: "오픈 예정" },
];

export default function TicketHomeClient() {
  const { linkTo } = useTicketing();
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const results = useMemo(() => searchPerformances(submittedQuery), [submittedQuery]);
  const visiblePerformances = submittedQuery ? results : performances.filter((item) => item.status === "published");

  return (
    <main>
      <div className="ticket-notice-bar">
        <div className="ticket-container"><strong>티켓 오픈</strong><span>오늘 14:00 · 블루 랩소디 2026 단독 콘서트</span><a href="#opening">일정 보기 →</a></div>
      </div>

      <section className="ticket-hero">
        <div className="ticket-container hero-grid">
          <div className="hero-copy">
            <p className="ticket-eyebrow">DIMIGO EXCLUSIVE</p>
            <h1>좋아하는 무대를<br />가장 가까운 자리에서</h1>
            <p>콘서트, 뮤지컬, 클래식까지. 지금 가장 기대되는 공연과 티켓 오픈 소식을 빠르게 만나보세요.</p>
            <form className="performance-search" onSubmit={(event) => { event.preventDefault(); setSubmittedQuery(query); }}>
              <label htmlFor="performance-search">공연 통합 검색</label>
              <div><span aria-hidden="true">⌕</span><input id="performance-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="공연명, 아티스트, 공연장을 검색하세요" autoComplete="off" /><button type="submit">검색</button></div>
            </form>
          </div>
          <div className="hero-feature" aria-label="추천 공연 DIMIGO LIVE BLUE HOUR">
            <div className="feature-art art-night" aria-hidden="true"><span className="art-moon" /><span className="art-frame frame-one" /><span className="art-frame frame-two" /></div>
            <div className="feature-caption"><span>DIMIGO PICK</span><strong>BLUE HOUR</strong><small>7월 26일 · 디미고 아레나</small></div>
          </div>
        </div>
      </section>

      <nav className="category-nav ticket-container" aria-label="공연 장르">
        {categories.map((category, index) => <button type="button" key={category} className={index === 0 ? "is-active" : ""}><span aria-hidden="true">{["♪", "M", "A", "♬", "D", "F"][index]}</span>{category}</button>)}
      </nav>

      <section className="ticket-section ticket-container" id="concerts" aria-labelledby="now-title">
        <div className="section-title-row"><div><p className="ticket-eyebrow">DIMIGO CURATION</p><h2 id="now-title">지금 주목할 공연</h2></div><span>{visiblePerformances.length}개의 공연</span></div>
        {submittedQuery ? <div className="search-notice" role="status"><strong>‘{submittedQuery}’ 검색 결과</strong><span>{results.length}개의 공개 공연을 찾았습니다.</span></div> : null}
        {visiblePerformances.length ? (
          <div className="performance-grid">
            {visiblePerformances.map((performance) => (
              <article className="performance-card" key={performance.id}>
                <div className={`performance-art ${performance.artClass}`} aria-hidden="true"><span>{performance.category}</span><i /></div>
                <div className="performance-copy"><div className="card-badges"><span>디미고 셀렉션</span></div><h3>{performance.title}</h3><p>{performance.subtitle}</p><dl><div><dt>일정</dt><dd>{performance.dateLabel}</dd></div><div><dt>장소</dt><dd>{performance.venue}</dd></div></dl>{performance.bookable ? <Link className="card-action" href={linkTo("/performances/rent/booking/")}>예매 상태 확인 <span>→</span></Link> : <span className="card-action is-disabled">오픈 일정 확인</span>}</div>
              </article>
            ))}
          </div>
        ) : <div className="empty-state"><strong>검색 결과가 없습니다.</strong><p>검색어를 다시 확인하거나 다른 공연을 둘러보세요.</p><button type="button" onClick={() => { setQuery(""); setSubmittedQuery(""); }}>전체 공연 보기</button></div>}
      </section>

      <section className="ranking-section" id="ranking" aria-labelledby="ranking-title">
        <div className="ticket-container">
          <div className="section-title-row"><div><p className="ticket-eyebrow">WEEKLY CHART</p><h2 id="ranking-title">주간 예매 랭킹</h2></div><span>2026. 07. 13 — 07. 19</span></div>
          <div className="ranking-grid">
            {performances.filter((item) => item.status === "published").map((performance, index) => (
              <article className="ranking-card" key={performance.id}><span className="rank-number">{index + 1}</span><div className={`rank-art ${performance.artClass}`} aria-hidden="true"><i /></div><div><span>{performance.category}</span><strong>{performance.title}</strong><small>{performance.venue}</small><p><b>{[97, 93, 89, 86][index]}%</b> 예매율</p></div></article>
            ))}
          </div>
        </div>
      </section>

      <section className="opening-section ticket-container" id="opening" aria-labelledby="opening-title">
        <div className="section-title-row"><div><p className="ticket-eyebrow">TICKET OPEN</p><h2 id="opening-title">예매 오픈 일정</h2></div><span>7월 전체 일정</span></div>
        <div className="opening-list">
          {openingSchedule.map((item) => <article key={item.title}><time><strong>{item.day}</strong><small>{item.weekday}</small></time><div className="open-time"><small>오픈 시간</small><strong>{item.time}</strong></div><div className="open-performance"><strong>{item.title}</strong><small>{item.venue}</small></div><span className={item.status === "오늘 오픈" ? "is-today" : ""}>{item.status}</span></article>)}
        </div>
      </section>

      <section className="ticket-container membership-banner">
        <div><p className="ticket-eyebrow">DIMIGO MEMBERSHIP</p><h2>좋아하는 아티스트의<br />티켓 소식을 놓치지 마세요</h2><p>관심 공연 알림부터 선예매 소식까지, MY 티켓에서 한 번에 관리할 수 있습니다.</p></div>
        <Link href={linkTo("/my/reservations/")}>MY 티켓 시작하기 <span>→</span></Link>
      </section>
    </main>
  );
}
