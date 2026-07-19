import Link from "next/link";

export const dynamic = "force-static";
export const revalidate = false;

export default function ClubPage() {
  return (
    <main className="service-main club-page">
      <section className="club-hero">
        <div className="ticket-container"><p>MEMBERSHIP</p><h1>DIMIGO<br />CLUB</h1><span>좋아하는 무대를 누구보다 먼저 만나는 방법</span><div className="club-membership-card"><small>DIMIGO TICKET</small><strong>SCENE MEMBER</strong><p>NO. 2026 — 0719</p><i>D</i></div></div>
      </section>

      <section className="ticket-container club-intro"><p>WELCOME TO THE CLUB</p><h2>공연을 기다리는 시간까지<br />특별해집니다</h2><span>선예매, 관심 아티스트 알림, 회원 전용 콘텐츠를 하나의 멤버십으로 만나보세요.</span></section>

      <section className="ticket-container benefit-grid" aria-label="클럽 혜택">
        <article><span>01</span><div aria-hidden="true">⌁</div><strong>회원 선예매</strong><p>일반 예매보다 먼저 원하는 좌석을 선택하세요.</p></article>
        <article><span>02</span><div aria-hidden="true">♬</div><strong>아티스트 알림</strong><p>관심 아티스트의 공연과 티켓 오픈을 알려드려요.</p></article>
        <article><span>03</span><div aria-hidden="true">◇</div><strong>클럽 콘텐츠</strong><p>비하인드 영상과 인터뷰를 회원 전용으로 공개합니다.</p></article>
      </section>

      <section className="ticket-container club-upcoming"><div><p>CLUB PRE-SALE</p><h2>다음 선예매</h2></div><article><div className="club-show-art art-cobalt"><span>DAYBREAK</span><i /></div><div><small>2026. 07. 30 14:00 OPEN</small><strong>DIMIGO LIVE : DAYBREAK</strong><p>디미고 아레나 · 2026. 08. 22</p><Link href="/performances/">공연 보기 →</Link></div></article></section>

      <section className="club-join"><div className="ticket-container"><div><p>SCENE MEMBERSHIP</p><h2>월 4,900원으로<br />클럽의 모든 혜택을 시작하세요</h2></div><button type="button">DIMIGO CLUB 가입하기</button></div></section>
    </main>
  );
}
