import Link from "next/link";
import { performances } from "@/app/ticketing/data";

export const dynamic = "force-static";
export const revalidate = false;

export default function PerformancesPage() {
  const published = performances.filter((item) => item.status === "published");

  return (
    <main className="service-main performance-index-page">
      <section className="ticket-container page-heading-block"><p>PERFORMANCES</p><h1>전체 공연</h1><span>지금 디미고에서 만날 수 있는 무대를 확인하세요.</span></section>
      <nav className="genre-filter ticket-container" aria-label="공연 장르"><button type="button" className="is-active">전체</button><button type="button">콘서트</button><button type="button">뮤지컬</button><button type="button">클래식</button><button type="button">무용</button></nav>
      <section className="ticket-container performance-catalog" aria-label="공연 목록">
        {published.map((performance, index) => {
          const content = <>
            <div className={`catalog-poster ${performance.artClass}`} aria-hidden="true"><span>{String(index + 1).padStart(2, "0")}</span><i /></div>
            <div className="catalog-copy"><span>{performance.category}</span><h2>{performance.title}</h2><p>{performance.subtitle}</p><dl><div><dt>기간</dt><dd>{performance.dateLabel}</dd></div><div><dt>장소</dt><dd>{performance.venue}</dd></div></dl><strong>{performance.bookable ? `${performance.priceFrom.toLocaleString("ko-KR")}원부터` : "상세 준비 중"}</strong></div>
          </>;
          return performance.bookable
            ? <Link href="/performances/rent/" className="catalog-card" key={performance.id}>{content}</Link>
            : <article className="catalog-card is-upcoming" key={performance.id}>{content}</article>;
        })}
      </section>
    </main>
  );
}
