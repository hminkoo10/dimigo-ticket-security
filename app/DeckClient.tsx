"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./deck.css";

type Slide = {
  kicker: string;
  title: string;
  nav: string;
  note: string;
  body: React.ReactNode;
};

const slides: Slide[] = [
  {
    kicker: "AI 생성 코드와 보안 검증",
    title: "코드는 빨라졌다.\n검증은 따라왔는가?",
    nav: "발표 시작",
    note: "오늘의 질문은 단순합니다. AI가 코드를 더 빨리 쓰게 됐는데, 우리는 그만큼 더 빠르게 검증하고 있는가? 발표는 취약점의 원인, 대표 유형, 실제 운영에 적용할 검증 루프 순서로 진행합니다.",
    body: (
      <div className="cover-layout">
        <div className="cover-copy">
          <p className="eyebrow">인공지능기초 · 학기말 발표</p>
          <h1>AI가 만든 코드,<br /><em>누가 지킬 것인가</em></h1>
          <p className="lede">AI 생성 코드의 위험과 안전한 검증 흐름을 함께 살펴봅니다.</p>
        </div>
        <div className="cover-assurance" aria-hidden="true">
          <div className="assurance-head"><span>CODE REVIEW</span><b>검증 기준</b></div>
          <div className="assurance-row"><span>01</span><strong>입력 검증</strong><small>입력은 데이터로 처리</small></div>
          <div className="assurance-row"><span>02</span><strong>권한 경계</strong><small>요청마다 다시 판정</small></div>
          <div className="assurance-row"><span>03</span><strong>의존성</strong><small>출처와 버전 확인</small></div>
          <div className="assurance-foot">생성 → 검증 → 수정 → 재검증</div>
        </div>
      </div>
    ),
  },
  {
    kicker: "문제 제기", title: "생산성의 상승선 아래,\n검증 공백이 커진다", nav: "문제 제기",
    note: "AI 코딩 도구는 생성과 수정, 리팩터링의 시간을 줄였습니다. 문제는 보안 검토 시간이 함께 늘지 않았다는 점입니다. 빨라진 커밋 속도가 곧 안전한 배포를 뜻하지 않습니다.",
    body: (
      <div className="split wide-gap">
        <div><p className="section-label">생성과 검증의 간극</p><h2>생성은 <span className="lime">초 단위</span>,<br />검증은 여전히 <span className="coral">사람 단위</span></h2><p className="body-copy">Copilot, ChatGPT, Claude Code가 초안을 밀어낸다. 그러나 입력 경계, 권한 모델, 의존성 신뢰도는 자동으로 완성되지 않는다.</p></div>
        <div className="velocity-chart" aria-label="코드 생성 속도와 보안 검증 속도의 격차">
          <div className="chart-head"><span>개발 흐름</span><span className="status-warn">격차 확대</span></div>
          <div className="chart-grid"><div className="trend trend-fast"><span>생성 속도</span></div><div className="trend trend-safe"><span>검증 속도</span></div><div className="gap-zone"><b>검증 공백</b></div></div>
          <div className="chart-axis"><span>아이디어</span><span>PR</span><span>배포</span></div>
        </div>
      </div>
    ),
  },
  {
    kicker: "AI 생성 코드", title: "AI는 ‘의도’를 추론하고,\n코드의 빈칸을 채운다", nav: "AI 생성 코드",
    note: "AI 생성 코드는 전부 새로 쓴 코드만 뜻하지 않습니다. 자연어 요구를 바탕으로 생성, 수정, 리팩터링, 테스트 코드까지 제안한 결과 전체를 포함합니다. 다음 토큰을 잘 예측하는 것과 보안 요구를 충족하는 것은 다른 목표입니다.",
    body: (
      <div className="generation-flow">
        <div className="prompt-pane"><span className="pane-tag">사용자 요청</span><p>“사용자 검색 API 만들어줘. 빠르게.”</p><div className="cursor-line"><i /> 의도 추론 중</div></div>
        <div className="flow-arrow"><span>코드 생성</span><b>→</b></div>
        <div className="code-pane" aria-label="AI가 생성한 코드 예시">
          <div className="code-head"><span>api/users.ts</span><span className="ai-badge">AI 제안</span></div>
          <pre><code><span className="code-purple">export async function</span> search(req) {'{'}{"\n"}  <span className="code-purple">const</span> q = req.query.q;{"\n"}  <span className="code-purple">return</span> db.query({"\n"}    <span className="code-string">{"`SELECT * FROM users\n     WHERE name LIKE '%${q}%'`"}</span>{"\n"}  );{"\n"}{'}'}</code></pre>
          <div className="code-alert"><span>!</span> 보안 요구사항: 입력되지 않음</div>
        </div>
      </div>
    ),
  },
  {
    kicker: "취약해지는 이유", title: "모델은 안전을 ‘보장’하지 않는다", nav: "취약 원인",
    note: "학습 데이터에는 취약한 코드와 오래된 관행도 섞여 있습니다. 짧은 프롬프트는 보안 요구를 생략하기 쉽고, 모델은 이미 본 패턴을 그럴듯하게 재사용합니다. 결과는 문법적으로 맞아도 운영 환경에서는 틀릴 수 있습니다.",
    body: (
      <div className="cause-matrix">
        <article><span className="cause-no">01</span><div className="cause-icon">DATA</div><h3>취약한 학습 흔적</h3><p>공개 코드의 결함과 오래된 관행까지 함께 학습</p><div className="signal"><i style={{ width: "78%" }} /></div></article>
        <article><span className="cause-no">02</span><div className="cause-icon">REQ</div><h3>요구사항의 생략</h3><p>“기능 구현” 뒤에 인증·검증·로깅 조건이 빠짐</p><div className="signal"><i style={{ width: "61%" }} /></div></article>
        <article><span className="cause-no">03</span><div className="cause-icon">LOOP</div><h3>패턴의 무비판적 재사용</h3><p>그럴듯한 코드가 검증 없이 다음 코드의 문맥이 됨</p><div className="signal"><i style={{ width: "88%" }} /></div></article>
        <div className="matrix-verdict"><span>실행 가능 ≠ 안전 보장</span><strong>“실행된다”와 “안전하다” 사이를 검증해야 한다.</strong></div>
      </div>
    ),
  },
  {
    kicker: "실제 연구 결과", title: "생성 코드에서도\n취약점은 관측됐다", nav: "연구 결과",
    note: "733개 코드 스니펫의 혼합 표본은 GitHub Copilot 672개, CodeWhisperer 38개, Codeium 23개로 구성됐습니다. Python 스니펫 29.5%, JavaScript 스니펫 24.2%에서 보안 약점이 발견됐습니다. 특정 도구 하나의 비율로 오해하지 않도록 표본 구성을 함께 말합니다.",
    body: (
      <div className="research-layout">
        <div className="stat-board">
          <div className="sample-line"><b>733</b><span>개 코드 스니펫 혼합 표본</span><small>COPILOT 672 · CODEWHISPERER 38 · CODEIUM 23</small></div>
          <div className="stat-row"><div><span>PYTHON</span><strong>29.5<small>%</small></strong></div><div className="stat-track"><i style={{ "--bar": "29.5%" } as React.CSSProperties} /></div><b>보안 약점 관측</b></div>
          <div className="stat-row"><div><span>JAVASCRIPT</span><strong>24.2<small>%</small></strong></div><div className="stat-track"><i style={{ "--bar": "24.2%" } as React.CSSProperties} /></div><b>보안 약점 관측</b></div>
        </div>
        <aside className="research-callout"><span className="quote-mark">“</span><p>AI가 생산성을 높인다는 사실과<br />안전한 코드를 만든다는 주장은<br /><em>같지 않다.</em></p><div className="source-stamp">연구 결과</div></aside>
        <p className="footnote">Fu et al., ACM Transactions on Software Engineering and Methodology 34(8), 2025, Article 218. <a href="https://doi.org/10.1145/3716848" target="_blank" rel="noreferrer">doi:10.1145/3716848 ↗</a></p>
      </div>
    ),
  },
  {
    kicker: "디미고 콘서트 · 비즈니스 규칙", title: "예매 종료는 버튼이 아니라\n서버가 결정해야 한다", nav: "예매 기간 검증",
    note: "디미고 콘서트 사례는 예매 기간이 끝났는데도 브라우저가 전달한 판매 상태를 서버가 그대로 믿어 접근이 열리는 상황입니다. 화면에서 버튼을 숨기는 것만으로는 예매 종료를 보장할 수 없습니다. 현재 시각과 판매 상태는 서버가 매 요청마다 다시 확인해야 합니다.",
    body: (
      <div className="ticket-risk-grid">
        <article className="ticket-risk-card">
          <header><span>01 · 정상 정책</span><b>BOOKING CLOSED</b></header>
          <h3>콘서트 예매 기간 종료</h3>
          <div className="ticket-state"><span>판매 상태</span><strong>예매 종료</strong></div>
          <div className="ticket-result"><span>사용자 화면</span><strong className="safe-text">예매 접근 차단</strong></div>
          <p>종료 시각과 판매 가능 여부를 서버 정책으로 관리합니다.</p>
        </article>
        <article className="ticket-risk-card">
          <header><span>02 · 잘못된 신뢰</span><b>CLIENT TRUST</b></header>
          <h3>브라우저 상태만 믿고 접근 허용</h3>
          <div className="ticket-state"><span>판정 위치</span><strong>클라이언트</strong></div>
          <div className="ticket-result"><span>결과</span><strong>종료된 예매 화면 노출</strong></div>
          <p>화면 상태는 바뀔 수 있으므로 접근 권한의 근거가 될 수 없습니다.</p>
        </article>
        <div className="secure-rule"><b>서버 원칙</b><span>현재 시각 · 판매 상태 · 사용자 권한을 요청마다 최종 판정</span></div>
      </div>
    ),
  },
  {
    kicker: "디미고 콘서트 · 신뢰 경계", title: "쿠키·세션·관계자 코드는\n권한의 증거가 아니다", nav: "신뢰 경계",
    note: "브라우저의 쿠키와 세션 값, 클라이언트에서 확인하는 관계자 코드는 모두 사용자가 바꿀 수 있는 주장입니다. 서버가 이 값을 검증 없이 신뢰하면 예매 기간이 끝난 뒤에도 관계자 접근처럼 보일 수 있습니다. 서명, 만료, 역할, 콘서트별 권한을 서버에서 함께 검사해야 합니다.",
    body: (
      <div className="session-risk-grid">
        <div className="member-context"><span>현재 정책</span><strong>콘서트 예매 기간 종료</strong><small>브라우저가 보내는 값은 검증 전까지 신뢰하지 않음</small></div>
        <article className="session-risk-card">
          <header><span>03 · 쿠키와 세션</span><b>UNTRUSTED CLAIM</b></header>
          <div className="session-claim">브라우저가 관계자 세션이라고 주장</div>
          <p>검증 없는 상태값이 종료된 예매 접근으로 이어짐</p>
          <small>서명 · 만료 · 사용자 역할 확인 필요</small>
        </article>
        <article className="session-risk-card">
          <header><span>04 · 관계자 코드</span><b>CLIENT CHECK</b></header>
          <div className="session-claim">클라이언트 판정만으로 관계자 처리</div>
          <p>서버 권한 검사 없이 예매 화면이 다시 열림</p>
          <small>콘서트별 권한과 판매 상태 확인 필요</small>
        </article>
        <div className="secure-rule"><b>신뢰 원칙</b><span>클라이언트 값은 입력일 뿐 · 최종 인가는 서버에서 수행</span></div>
      </div>
    ),
  },
  {
    kicker: "대표 취약점 · 의존성과 공급망", title: "한 줄의 설치가\n신뢰 경계를 확장한다", nav: "의존성 위험",
    note: "AI가 추천한 라이브러리가 실제로 안전하거나 유지보수되는지는 별도 문제입니다. 이름이 비슷한 악성 패키지, 오래된 버전, 검증되지 않은 전이 의존성이 공급망 위험을 만듭니다.",
    body: (
      <div className="supply-layout">
        <div className="install-command"><span>$</span><code>npm install secure-jwt-helper</code><i>실행</i></div>
        <div className="dependency-chain"><div className="dep dep-root"><span>서비스</span><b>portal-api</b><small>검증됨</small></div><i className="chain-link" /><div className="dep"><span>직접 의존성</span><b>secure-jwt-helper</b><small>미확인</small></div><i className="chain-link" /><div className="dep dep-risk"><span>전이 의존성</span><b>fast-decode-x</b><small>⚠ 공개 17일</small></div></div>
        <div className="supply-alerts"><div><span>01</span><b>패키지 실재성</b><em>미확인</em></div><div><span>02</span><b>유지보수 이력</b><em>17일</em></div><div><span>03</span><b>취약점 DB</b><em>조회 안 함</em></div><div><span>04</span><b>Lockfile</b><em>변경됨</em></div></div>
      </div>
    ),
  },
  {
    kicker: "AI 코딩 에이전트의 새 위험", title: "코드를 쓰는 AI에서,\n시스템을 움직이는 AI로", nav: "에이전트 위험",
    note: "에이전트는 파일, 터미널, 네트워크에 접근해 여러 단계를 스스로 실행합니다. OWASP LLM01:2025 Prompt Injection과 LLM06:2025 Excessive Agency가 핵심 위험입니다. 중요한 행동은 범위를 제한하고 사람의 승인을 거쳐야 합니다.",
    body: (
      <div className="agent-layout">
        <div className="agent-core"><div className="core-pulse">AI</div><span>코딩 에이전트</span><small>목표 → 계획 → 실행</small></div>
        <div className="orbit orbit-file"><b>파일</b><span>읽기 / 쓰기</span></div><div className="orbit orbit-shell"><b>터미널</b><span>명령 실행</span></div><div className="orbit orbit-net"><b>네트워크</b><span>수신 / 전송</span></div><div className="orbit orbit-secret"><b>보안 정보</b><span>환경 변수 / 토큰</span></div>
        <div className="injection-tape"><span>LLM01:2025 · 프롬프트 인젝션</span><code>외부 문서의 지시가 시스템 목표를 덮어쓰는 상황</code><small>LLM06:2025 · 과도한 권한</small></div>
        <div className="agency-rule"><b>권한 제어</b><span>최소 도구</span><i /><span>승인 단계</span><i /><span>감사 로그</span></div>
      </div>
    ),
  },
  {
    kicker: "분석 방법론", title: "한 번의 검사보다,\n겹친 방어가 강하다", nav: "분석 방법론",
    note: "단일 도구로 모든 취약점을 찾을 수 없습니다. 정적 분석, 의존성 검사, 시크릿 스캔, 위협 모델링, 사람의 리뷰를 겹쳐야 합니다. 자동화는 넓게 보고, 사람은 맥락을 판단합니다.",
    body: (
      <div className="defense-stack"><div className="stack-row"><span>01</span><b>정적 분석</b><p>소스 코드 패턴·데이터 흐름</p><em>자동</em></div><div className="stack-row"><span>02</span><b>의존성 검사</b><p>알려진 CVE·라이선스·버전</p><em>자동</em></div><div className="stack-row"><span>03</span><b>시크릿 검사</b><p>토큰·키·자격 증명 노출</p><em>자동</em></div><div className="stack-row"><span>04</span><b>위협 모델링</b><p>자산·경계·공격 경로</p><em>맥락</em></div><div className="stack-row"><span>05</span><b>사람의 검토</b><p>의도·권한·비즈니스 규칙</p><em>판단</em></div><div className="coverage-meter"><span>검증 범위</span><div><i /></div><strong>겹친 방어</strong></div></div>
    ),
  },
  {
    kicker: "사례 화면 확인", title: "예매가 끝난 뒤에도\n접근은 다시 검증되어야 한다", nav: "사례 화면",
    note: "디미고 콘서트 사례 화면으로 이동합니다. 예매 기간이 종료된 상태에서 브라우저가 전달한 쿠키, 세션, 관계자 상태를 서버가 그대로 신뢰하면 어떤 경계가 열리는지 확인합니다. 화면은 신뢰 판단의 결과와 서버 검증에 집중합니다.",
    body: (
      <div className="demo-bridge">
        <div className="demo-terminal"><div className="terminal-bar"><span>DIMIGO TICKET</span><b>접근 검증</b></div><div className="terminal-body"><p><span>01</span><b>상태</b> 콘서트 예매 기간 종료</p><p><span>02</span><b>경계</b> 브라우저 상태는 참고값</p><p><span>03</span><b className="danger-text">판정</b> 서버가 접근을 최종 결정</p><div className="terminal-progress"><i /></div></div></div>
        <div className="demo-action"><span className="section-label">디미고 콘서트</span><h2>예매 종료 → 접근 요청 → 서버 판정</h2><p>실제 예매 서비스 형태의 화면에서 클라이언트 신뢰 문제와 서버 검증을 비교합니다.</p><Link className="launch-button" href="/demo/"><span>사례 화면 열기</span><b>↗</b></Link></div>
      </div>
    ),
  },
  {
    kicker: "결론", title: "기초가 없으면\nAI로 개발할 수 없다", nav: "결론",
    note: "결론은 명확합니다. 지식이 있어야 개발할 수 있다. 기초가 없으면 AI로 개발할 수 없다. AI에게 보안 요구를 지시하려면 취약점이 어디서 왜 생기는지 먼저 알아야 합니다. 원리를 모르면 잘못된 신뢰 경계도, 빠진 검증도 발견할 수 없습니다. AI는 기초를 대신하는 도구가 아니라 지식을 가진 개발자의 속도를 높이는 도구입니다.",
    body: (
      <div className="final-layout"><div className="loop-diagram" aria-label="원리, 원인, 요구, 검증의 지식 기반 개발 과정"><div className="loop-step step-1"><span>01</span><b>원리</b><small>어디서</small></div><div className="loop-arrow arrow-1">→</div><div className="loop-step step-2"><span>02</span><b>원인</b><small>왜</small></div><div className="loop-arrow arrow-2">→</div><div className="loop-step step-3"><span>03</span><b>요구</b><small>무엇을</small></div><div className="loop-arrow arrow-3">→</div><div className="loop-step step-4"><span>04</span><b>검증</b><small>막혔는가</small></div><div className="loop-return">지식이 요구를 만든다</div></div><div className="final-manifesto"><p>지식이 있어야<br />개발할 수 있다.</p><p>기초가 없으면 <em>AI로</em><br />개발할 수 없다.</p><small className="final-insight">보안 요구를 지시하려면 취약점이 어디서 왜 생기는지 먼저 알아야 한다.</small><div><Link href="/demo/">사례 화면 다시 열기 ↗</Link><span>질문과 답변</span></div></div></div>
    ),
  },
];

export default function DeckClient() {
  const [current, setCurrent] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    const safe = Math.max(0, Math.min(slides.length - 1, next));
    setCurrent(safe);
    setIndexOpen(false);
    window.history.replaceState(null, "", `#${safe + 1}`);
  }, []);
  const step = useCallback((direction: number) => goTo(current + direction), [current, goTo]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const fromHash = Number(window.location.hash.slice(1));
      if (Number.isInteger(fromHash) && fromHash >= 1 && fromHash <= slides.length) setCurrent(fromHash - 1);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest("a, button, input, textarea, select") && event.key === " ") return;
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) { event.preventDefault(); step(1); }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) { event.preventDefault(); step(-1); }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(slides.length - 1);
      if (event.key.toLowerCase() === "n") setNotesOpen((value) => !value);
      if (event.key.toLowerCase() === "i") setIndexOpen((value) => !value);
      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen();
      }
      if (event.key === "Escape") setIndexOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [goTo, step]);

  useEffect(() => {
    const handleFullscreen = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handleFullscreen);
    return () => document.removeEventListener("fullscreenchange", handleFullscreen);
  }, []);

  const toggleFullscreen = async () => {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  };
  const currentLabel = String(current + 1).padStart(2, "0");

  return (
    <main className="deck-shell" onPointerDown={(event) => { touchStart.current = event.pointerType === "touch" ? event.clientX : null; }} onPointerUp={(event) => { if (touchStart.current === null) return; const delta = event.clientX - touchStart.current; touchStart.current = null; if (Math.abs(delta) > 55) step(delta < 0 ? 1 : -1); }}>
      <header className="deck-header">
        <button className="brand" onClick={() => goTo(0)} aria-label="첫 슬라이드로 이동"><i /><span>AI 생성 코드</span><b>보안 검증</b></button>
        <nav className="utility-nav" aria-label="발표 도구">
          <button className={indexOpen ? "active" : ""} onClick={() => setIndexOpen((value) => !value)} aria-expanded={indexOpen}><kbd>I</kbd> 인덱스</button>
          <button className={notesOpen ? "active" : ""} onClick={() => setNotesOpen((value) => !value)} aria-pressed={notesOpen}><kbd>N</kbd> 발표 노트</button>
          <button onClick={toggleFullscreen} aria-label={fullscreen ? "전체화면 종료" : "전체화면 시작"}><span className="fullscreen-icon" aria-hidden="true" />{fullscreen ? "화면 복귀" : "전체 화면"}</button>
        </nav>
      </header>

      <section className="slides-viewport" aria-label="AI 생성 코드 보안 발표">
        {slides.map((slide, index) => (
          <article className={`slide ${index === current ? "is-active" : index < current ? "is-before" : "is-after"}`} aria-hidden={index !== current} inert={index !== current} key={slide.nav}>
            <div className="slide-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
            <div className="slide-kicker"><span>{slide.kicker}</span><i /></div>
            {index !== 0 && <h1 className="slide-title">{slide.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>}
            <div className="slide-body">{slide.body}</div>
          </article>
        ))}
      </section>

      <footer className="deck-footer">
        <div className="progress-copy"><span>발표 진행</span><b>{Math.round(((current + 1) / slides.length) * 100)}%</b></div>
        <div className="progress-track" aria-hidden="true"><i style={{ width: `${((current + 1) / slides.length) * 100}%` }} /></div>
        <div className="dot-nav" aria-label="슬라이드 바로 이동">{slides.map((slide, index) => <button key={slide.nav} className={index === current ? "active" : ""} onClick={() => goTo(index)} aria-label={`${index + 1}번 ${slide.nav}`}><span>{index + 1}</span></button>)}</div>
        <div className="arrow-nav"><button onClick={() => step(-1)} disabled={current === 0} aria-label="이전 슬라이드">←</button><button onClick={() => step(1)} disabled={current === slides.length - 1} aria-label="다음 슬라이드">→</button></div>
      </footer>

      <aside className={`speaker-notes ${notesOpen ? "is-open" : ""}`} aria-hidden={!notesOpen}><div><span>발표 노트 / {currentLabel}</span><button onClick={() => setNotesOpen(false)} aria-label="발표 노트 닫기">×</button></div><p>{slides[current].note}</p><small>키보드 · ← → 이동 / Space 다음 / F 전체화면 / N 노트 / I 인덱스</small></aside>

      <div className={`slide-index ${indexOpen ? "is-open" : ""}`} aria-hidden={!indexOpen}>
        <button className="index-backdrop" onClick={() => setIndexOpen(false)} aria-label="인덱스 닫기" />
        <div className="index-panel"><div className="index-head"><div><span>발표 구성</span><h2>슬라이드 목록</h2></div><button onClick={() => setIndexOpen(false)} aria-label="인덱스 닫기">×</button></div><div className="index-grid">{slides.map((slide, index) => <button key={slide.nav} className={index === current ? "active" : ""} onClick={() => goTo(index)}><span>{String(index + 1).padStart(2, "0")}</span><b>{slide.nav}</b><i>→</i></button>)}</div></div>
      </div>
    </main>
  );
}
