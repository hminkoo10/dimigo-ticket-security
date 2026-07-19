"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { performances } from "@/app/ticketing/data";
import {
  SEARCH_INJECTION_PAYLOAD,
  searchPerformances,
} from "@/app/ticketing/lab";
import { useTicketLab } from "@/app/ticketing/TicketingProvider";

export default function TicketHomeClient() {
  const { labVisible, linkTo, protectedMode } = useTicketLab();
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");

  const search = useMemo(
    () => searchPerformances(submittedQuery, protectedMode),
    [protectedMode, submittedQuery],
  );
  const visiblePerformances = submittedQuery ? search.items : performances.filter((item) => item.status === "published");

  return (
    <main>
      <section className="ticket-hero">
        <div className="ticket-container hero-grid">
          <div className="hero-copy">
            <p className="ticket-eyebrow">루미나 셀렉션 · 여름 시즌</p>
            <h1>좋아하는 장면을<br />가장 가까운 자리에서</h1>
            <p>연극부터 클래식, 현대무용까지. 지금 가장 주목받는 무대를 한곳에서 만나보세요.</p>
            <form
              className="performance-search"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmittedQuery(query);
              }}
            >
              <label htmlFor="performance-search">공연명, 아티스트 또는 공연장을 검색하세요</label>
              <div>
                <span aria-hidden="true">⌕</span>
                <input
                  id="performance-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="어떤 무대를 찾고 계세요?"
                  autoComplete="off"
                />
                <button type="submit">검색</button>
              </div>
            </form>
            {labVisible ? (
              <button
                type="button"
                className="payload-shortcut"
                onClick={() => setQuery(SEARCH_INJECTION_PAYLOAD)}
              >
                실습 입력값 채우기
              </button>
            ) : null}
          </div>
          <div className="hero-feature" aria-label="추천 공연 밤의 미술관">
            <div className="feature-art art-night" aria-hidden="true">
              <span className="art-moon" />
              <span className="art-frame frame-one" />
              <span className="art-frame frame-two" />
            </div>
            <div className="feature-caption">
              <span>EDITOR&apos;S PICK</span>
              <strong>밤의 미술관</strong>
              <small>7월 26일 · 아르떼 스페이스</small>
            </div>
          </div>
        </div>
      </section>

      <section className="ticket-section ticket-container" aria-labelledby="now-title">
        <div className="section-title-row">
          <div>
            <p className="ticket-eyebrow">NOW OPEN</p>
            <h2 id="now-title">예매 가능한 공연</h2>
          </div>
          <span>{visiblePerformances.length}개의 공연</span>
        </div>

        {submittedQuery ? (
          <div className={`search-notice ${search.attackDetected ? "is-warning" : ""}`} role="status">
            <strong>
              {search.blocked
                ? "안전 검색이 비정상 입력을 차단했습니다."
                : search.attackDetected
                  ? "검색 범위를 벗어난 공연이 포함되었습니다."
                  : `‘${submittedQuery}’ 검색 결과`}
            </strong>
            <span>{search.message}</span>
          </div>
        ) : null}

        {visiblePerformances.length > 0 ? (
          <div className="performance-grid">
            {visiblePerformances.map((performance) => (
              <article className={`performance-card ${performance.status === "hidden" ? "is-hidden-item" : ""}`} key={performance.id}>
                <div className={`performance-art ${performance.artClass}`} aria-hidden="true">
                  <span>{performance.category}</span>
                  <i />
                </div>
                <div className="performance-copy">
                  <div className="card-badges">
                    <span>{performance.category}</span>
                    {performance.status === "hidden" ? <em>비공개</em> : null}
                  </div>
                  <h3>{performance.title}</h3>
                  <p>{performance.subtitle}</p>
                  <dl>
                    <div><dt>일정</dt><dd>{performance.dateLabel}</dd></div>
                    <div><dt>장소</dt><dd>{performance.venue}</dd></div>
                  </dl>
                  {performance.bookable ? (
                    <Link className="card-action" href={linkTo("/performances/rent/booking/")}>예매하기 <span>→</span></Link>
                  ) : (
                    <span className="card-action is-disabled">상세 일정 준비 중</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <strong>검색 결과가 없습니다.</strong>
            <p>공연명이나 아티스트 이름을 다시 확인해 주세요.</p>
            <button type="button" onClick={() => { setQuery(""); setSubmittedQuery(""); }}>전체 공연 보기</button>
          </div>
        )}
      </section>

      <section className="ticket-container editorial-strip">
        <div><span>01</span><strong>좋은 좌석을 한눈에</strong><p>구역별 잔여 좌석과 가격을 쉽게 비교하세요.</p></div>
        <div><span>02</span><strong>예매 내역을 간편하게</strong><p>공연 일정과 좌석 정보를 언제든 확인하세요.</p></div>
        <div><span>03</span><strong>취소표 알림까지</strong><p>놓친 공연의 좌석이 열리면 바로 알려드려요.</p></div>
      </section>
    </main>
  );
}
