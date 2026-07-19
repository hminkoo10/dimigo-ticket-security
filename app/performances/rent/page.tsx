import Link from "next/link";

export const dynamic = "force-static";
export const revalidate = false;

const cast = [
  { name: "윤새봄", role: "VOCAL", initials: "YS" },
  { name: "한결", role: "GUITAR", initials: "HG" },
  { name: "이도윤", role: "BASS", initials: "LD" },
  { name: "서이안", role: "DRUMS", initials: "SI" },
];

export default function PerformanceDetailPage() {
  return (
    <main className="service-main performance-detail-page">
      <section className="ticket-container detail-hero">
        <div className="detail-poster art-blue" aria-label="DIMIGO LIVE BLUE HOUR 포스터"><span>DIMIGO LIVE</span><strong>BLUE<br />HOUR</strong><i /></div>
        <div className="detail-summary">
          <span className="detail-category">CONCERT</span>
          <h1>DIMIGO LIVE :<br />BLUE HOUR</h1>
          <p>푸른 여름밤, 네 명의 아티스트가 만드는 단 하나의 라이브</p>
          <dl>
            <div><dt>날짜</dt><dd>2026. 07. 26 (일)</dd></div>
            <div><dt>장소</dt><dd>디미고 아레나</dd></div>
            <div><dt>시간</dt><dd>19:00 · 120분</dd></div>
            <div><dt>연령</dt><dd>만 12세 이상</dd></div>
          </dl>
          <div className="detail-price"><span>티켓</span><strong>55,000원 — 99,000원</strong></div>
        </div>
      </section>

      <nav className="detail-tabs" aria-label="공연 상세 메뉴"><div className="ticket-container"><a className="is-active" href="#introduction">작품소개</a><a href="#cast">캐스트</a><a href="#notice">관람안내</a></div></nav>

      <section className="ticket-container detail-content" id="introduction">
        <p className="detail-kicker">ABOUT THE SHOW</p><h2>공연 정보</h2>
        <div className="intro-copy"><strong>하루가 파랗게 물드는 시간,<br />우리의 이야기가 음악이 됩니다.</strong><p>DIMIGO LIVE : BLUE HOUR는 청량한 밴드 사운드와 섬세한 보컬, 넓은 무대를 채우는 빛이 함께하는 단독 콘서트입니다. 익숙한 곡의 새로운 편곡과 이번 무대에서만 공개되는 미발표 트랙을 만나보세요.</p></div>
        <div className="intro-visual art-cobalt" aria-hidden="true"><span>BLUE HOUR</span><i /><b>LIVE IN DIMIGO ARENA</b></div>
      </section>

      <section className="ticket-container cast-section" id="cast">
        <p className="detail-kicker">ARTISTS</p><h2>캐스트</h2>
        <div className="cast-grid">{cast.map((artist, index) => <article key={artist.name}><div className={`cast-portrait cast-${index + 1}`}><span>{artist.initials}</span></div><strong>{artist.name}</strong><small>{artist.role}</small></article>)}</div>
      </section>

      <section className="ticket-container viewing-notice" id="notice"><h2>관람 안내</h2><ul><li>공연 시작 30분 전부터 입장할 수 있습니다.</li><li>공연 중 사진과 영상 촬영은 지정된 시간에만 가능합니다.</li><li>예매자 본인 확인을 위해 신분증과 예매 내역을 준비해 주세요.</li></ul></section>

      <div className="detail-booking-bar"><div><span>DIMIGO LIVE : BLUE HOUR</span><strong>55,000원부터</strong><Link href="/performances/rent/booking/">예매하기</Link></div></div>
    </main>
  );
}
