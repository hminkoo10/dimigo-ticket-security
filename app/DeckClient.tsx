"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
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
    kicker: "AI 생성 코드와 보안",
    title: "코드는 빨라졌다.\n검토는 따라왔는가?",
    nav: "시작",
    note: "AI는 코드를 빠르게 만들지만 그 코드가 안전하다는 보증까지 만들지는 않습니다. 이 발표는 왜 기초지식과 사람의 검토가 필요한지 실제 예매 사례로 설명합니다.",
    body: (
      <div className="story-cover">
        <div>
          <p className="story-overline">인공지능기초 · 학기말 발표</p>
          <h1>AI가 만든 코드,<br /><em>그대로 믿어도 될까?</em></h1>
          <p>생성 속도보다 중요한 것은 잘못된 입력과 권한을 알아보는 힘입니다.</p>
        </div>
        <div className="story-cover-card">
          <span>오늘의 핵심</span>
          <strong>AI는 답을 제안한다.<br />안전은 사람이 확인한다.</strong>
          <div><b>이해</b><i />요구<i />검증</div>
        </div>
      </div>
    ),
  },
  {
    kicker: "왜 검토해야 하나",
    title: "실행된다는 것과\n안전하다는 것은 다르다",
    nav: "검토 이유",
    note: "코드가 오류 없이 실행되어도 다른 사람의 정보가 보이거나, 마감된 예매가 다시 열리거나, 권한 없는 기능에 들어갈 수 있습니다.",
    body: (
      <div className="story-two">
        <article className="story-card story-card-blue"><span>실행 확인</span><strong>화면이 열린다</strong><p>기능이 동작하는지만 확인합니다.</p></article>
        <article className="story-card story-card-red"><span>안전 확인</span><strong>열려도 되는 사람만 열린다</strong><p>입력, 시간, 사용자 권한까지 확인합니다.</p></article>
        <div className="story-band"><b>핵심</b><p>기능 테스트만 통과한 코드는 아직 완성된 코드가 아닙니다.</p></div>
      </div>
    ),
  },
  {
    kicker: "속도와 검토의 차이",
    title: "만드는 시간은 줄었지만\n확인할 것은 줄지 않았다",
    nav: "속도와 검토",
    note: "AI가 초안을 빨리 만들수록 사람은 더 많은 코드를 짧은 시간 안에 검토하게 됩니다. 입력과 권한 같은 경계는 여전히 확인해야 합니다.",
    body: (
      <div className="story-gap">
        <div><span>AI 코드 생성</span><strong>초 단위</strong><i style={{ width: "92%" }} /></div>
        <div><span>사람의 안전 검토</span><strong>문맥 확인 필요</strong><i style={{ width: "48%" }} /></div>
        <p>빨라진 부분은 작성입니다. 서비스 규칙을 이해하고 위험을 찾는 일은 그대로 남습니다.</p>
      </div>
    ),
  },
  {
    kicker: "AI 생성 코드의 뜻",
    title: "새 파일만이 아니라\nAI가 손댄 모든 코드다",
    nav: "생성 코드 뜻",
    note: "AI 생성 코드는 새로 만든 파일만 뜻하지 않습니다. 자동 완성, 수정, 정리, 테스트 작성처럼 AI가 제안한 변경 전체를 포함합니다.",
    body: (
      <div className="story-grid-four">
        <article><span>01</span><b>자동 완성</b><p>다음 줄을 이어 씀</p></article>
        <article><span>02</span><b>기능 생성</b><p>요청을 코드로 바꿈</p></article>
        <article><span>03</span><b>코드 수정</b><p>기존 동작을 바꿈</p></article>
        <article><span>04</span><b>테스트 작성</b><p>확인용 코드를 만듦</p></article>
        <div className="story-band"><b>범위</b><p>AI 제안이 들어간 순간부터 사람의 검토 대상입니다.</p></div>
      </div>
    ),
  },
  {
    kicker: "AI가 코드를 만드는 방식",
    title: "AI는 정답보다\n그럴듯한 다음 패턴을 고른다",
    nav: "만드는 방식",
    note: "AI는 서비스의 진짜 의도를 아는 사람이 아닙니다. 많은 코드에서 자주 이어졌던 모양을 바탕으로 다음 내용을 제안합니다.",
    body: (
      <div className="story-flow story-flow-three">
        <article><span>1</span><b>사람의 요청</b><p>“예매 화면을 만들어줘”</p></article><i>→</i>
        <article><span>2</span><b>익숙한 패턴 선택</b><p>비슷한 코드 모양을 찾음</p></article><i>→</i>
        <article><span>3</span><b>코드 제안</b><p>안전 여부와 별개로 완성</p></article>
        <div className="story-band"><b>차이</b><p>자연스러운 코드와 서비스 규칙에 맞는 코드는 같지 않습니다.</p></div>
      </div>
    ),
  },
  {
    kicker: "왜 빠뜨리나 · 요청",
    title: "기능만 말하면\n보안 조건은 빠질 수 있다",
    nav: "빠지는 요구",
    note: "요청에 예매 버튼만 말하고 마감 시각, 사용자 권한, 실패 처리 방법을 말하지 않으면 AI는 그 조건을 스스로 정확히 채우기 어렵습니다.",
    body: (
      <div className="story-compare">
        <article><span>짧은 요청</span><blockquote>“콘서트 예매 기능을 만들어줘.”</blockquote><p>화면과 버튼은 생기지만 마감과 권한 규칙이 비어 있습니다.</p></article>
        <article className="is-safe"><span>구체적인 요청</span><blockquote>“마감 시각과 권한을 서버에서 확인해줘.”</blockquote><p>어디에서 무엇을 검사할지 기준이 생깁니다.</p></article>
      </div>
    ),
  },
  {
    kicker: "왜 빠뜨리나 · 지식과 문맥",
    title: "AI는 오래된 실수와\n우리 서비스의 빈칸을 모른다",
    nav: "반복되는 실수",
    note: "AI가 배운 코드에는 오래된 방식과 잘못된 관행도 섞여 있습니다. 또한 우리 서비스의 예매 마감, 관계자 기준, 정보 소유자를 자동으로 알 수 없습니다.",
    body: (
      <div className="story-grid-three">
        <article><span>PAST</span><b>오래된 방식</b><p>예전에 많이 쓰였지만 지금은 위험한 코드를 다시 제안할 수 있습니다.</p></article>
        <article><span>RULE</span><b>서비스 규칙</b><p>예매 마감과 관계자 범위는 프로젝트마다 다릅니다.</p></article>
        <article><span>OWNER</span><b>정보의 주인</b><p>누가 어떤 정보에 접근해도 되는지 따로 알려줘야 합니다.</p></article>
      </div>
    ),
  },
  {
    kicker: "연구는 어떻게 봤나",
    title: "AI 도구가 만든 코드\n733개를 직접 살펴봤다",
    nav: "연구 방식",
    note: "연구진은 여러 AI 코딩 도구가 만든 코드 733개를 모아 보안상 약한 부분이 있는지 확인했습니다. 한 도구만 평가한 숫자가 아닙니다.",
    body: (
      <div className="story-research">
        <strong>733</strong>
        <div><span>살펴본 코드 수</span><p>여러 AI 코딩 도구가 만든 결과를 언어별로 확인했습니다.</p></div>
        <small>Fu et al., ACM TOSEM 34(8), 2025, Article 218</small>
      </div>
    ),
  },
  {
    kicker: "연구에서 나온 숫자",
    title: "파이썬 29.5%,\n자바스크립트 24.2%",
    nav: "연구 결과",
    note: "살펴본 코드 가운데 파이썬은 29.5%, 자바스크립트는 24.2%에서 보안상 약한 부분이 발견됐습니다.",
    body: (
      <div className="story-metrics">
        <article><span>PYTHON</span><strong>29.5<small>%</small></strong><div><i style={{ width: "29.5%" }} /></div><p>보안상 약한 부분 발견</p></article>
        <article><span>JAVASCRIPT</span><strong>24.2<small>%</small></strong><div><i style={{ width: "24.2%" }} /></div><p>보안상 약한 부분 발견</p></article>
        <a href="https://doi.org/10.1145/3716848" target="_blank" rel="noreferrer">연구 원문 보기 ↗</a>
      </div>
    ),
  },
  {
    kicker: "숫자의 올바른 뜻",
    title: "AI가 항상 틀린다는 뜻이 아니라\n검토 없이 믿을 수 없다는 뜻이다",
    nav: "결과 해석",
    note: "이 숫자는 모든 AI 코드의 실패율이나 특정 제품의 성적표가 아닙니다. 실제로 약한 코드가 반복해서 나왔으므로 검토 과정이 필요하다는 근거입니다.",
    body: (
      <div className="story-statement">
        <div className="story-not-equal"><span>빠른 생성</span><b>≠</b><span>안전 보장</span></div>
        <p>도구 이름보다 중요한 질문은 하나입니다.</p>
        <strong>“이 코드가 우리 서비스 규칙을 지키는가?”</strong>
      </div>
    ),
  },
  {
    kicker: "위험 1 · 입력",
    title: "사용자가 넣은 글자가\n명령처럼 실행되면 위험하다",
    nav: "입력 위험",
    note: "검색어와 예매번호는 원래 데이터입니다. 이 값이 데이터베이스 명령의 일부로 해석되면 다른 정보가 보이거나 동작이 바뀔 수 있습니다.",
    body: (
      <div className="story-simple-flow">
        <article><span>사용자 입력</span><b>검색어 · 예매번호</b></article><i>→</i>
        <article className="is-risk"><span>잘못된 처리</span><b>입력을 명령과 이어 붙임</b></article><i>→</i>
        <article className="is-risk"><span>결과</span><b>의도하지 않은 정보 노출</b></article>
        <p>입력은 끝까지 ‘글자 데이터’로만 다뤄야 합니다.</p>
      </div>
    ),
  },
  {
    kicker: "입력을 안전하게 다루는 법",
    title: "입력과 명령을\n처음부터 분리한다",
    nav: "입력 방어",
    note: "입력값을 명령문에 직접 이어 붙이지 않고 별도의 값으로 전달합니다. 허용할 모양과 길이도 확인하고 실패하면 안전하게 거절합니다.",
    body: (
      <div className="story-checklist">
        <article><span>01</span><div><b>값을 따로 전달</b><p>입력과 데이터베이스 명령을 섞지 않습니다.</p></div></article>
        <article><span>02</span><div><b>모양과 길이 확인</b><p>예매번호처럼 정해진 형식만 받습니다.</p></div></article>
        <article><span>03</span><div><b>실패하면 거절</b><p>잘못된 입력을 억지로 처리하지 않습니다.</p></div></article>
      </div>
    ),
  },
  {
    kicker: "위험 2 · 로그인과 권한",
    title: "로그인 확인과\n행동 허용은 다른 질문이다",
    nav: "로그인과 권한",
    note: "로그인은 누구인지 확인하는 일입니다. 권한은 그 사람이 지금 이 기능을 사용해도 되는지 확인하는 일입니다.",
    body: (
      <div className="story-definitions">
        <article><span>로그인 확인</span><strong>“누구인가?”</strong><p>사용자의 신원을 확인합니다.</p></article>
        <article><span>권한 확인</span><strong>“이 일을 해도 되는가?”</strong><p>기능과 정보마다 허용 범위를 확인합니다.</p></article>
        <div className="story-band"><b>예시</b><p>로그인한 일반 회원도 관계자 전용 예매에는 들어가면 안 됩니다.</p></div>
      </div>
    ),
  },
  {
    kicker: "브라우저 값의 쉬운 뜻",
    title: "검증되지 않은 브라우저 권한 값은\n증거가 아니라 사용자의 주장이다",
    nav: "브라우저 신뢰",
    note: "쿠키와 세션 저장값 자체가 위험하다는 뜻은 아닙니다. 문제는 서버가 확인하지 않은 브라우저의 ‘관계자 승인’ 값을 권한 증명으로 쓰는 설계입니다.",
    body: (
      <div className="story-definitions">
        <article><span>쿠키</span><strong>브라우저가 사이트에 보내는 작은 메모</strong><p>정상적인 로그인에도 쓰입니다. 안의 승인 값을 서버 확인 없이 믿는 것이 문제입니다.</p></article>
        <article><span>세션 저장값</span><strong>탭을 여는 동안 보관하는 값</strong><p>화면 상태에는 편하지만 관계자 권한을 증명할 수는 없습니다.</p></article>
        <div className="story-band story-band-red"><b>위험한 대상</b><p>서버가 확인하지 않은 채 신뢰한 클라이언트 권한 값</p></div>
      </div>
    ),
  },
  {
    kicker: "위험 3 · 외부 라이브러리",
    title: "한 줄 설치는\n다른 사람의 코드를 들이는 일이다",
    nav: "외부 코드 위험",
    note: "라이브러리는 다른 사람이 만들어 재사용하도록 공개한 코드 묶음입니다. 설치하면 그 코드와 그 코드가 다시 가져오는 코드까지 서비스 안에서 실행됩니다.",
    body: (
      <div className="story-chain">
        <article><span>우리 서비스</span><b>직접 작성한 코드</b></article><i>→</i>
        <article><span>라이브러리</span><b>가져온 코드 묶음</b></article><i>→</i>
        <article className="is-risk"><span>추가 연결</span><b>우리가 모르는 다른 코드</b></article>
        <p>편리함과 함께 신뢰해야 할 범위도 넓어집니다.</p>
      </div>
    ),
  },
  {
    kicker: "외부 코드를 확인하는 법",
    title: "이름보다 출처와\n관리 상태를 먼저 본다",
    nav: "외부 코드 확인",
    note: "AI가 추천했다는 이유만으로 설치하지 않습니다. 실제 존재 여부, 만든 사람, 최근 관리 상태, 알려진 문제, 버전 고정 여부를 확인합니다.",
    body: (
      <div className="story-checklist story-checklist-four">
        <article><span>01</span><div><b>실제로 존재하는가</b><p>이름이 비슷한 가짜가 아닌지 확인</p></div></article>
        <article><span>02</span><div><b>누가 관리하는가</b><p>공식 출처와 최근 변경 확인</p></div></article>
        <article><span>03</span><div><b>알려진 문제가 있는가</b><p>공개된 보안 문제 확인</p></div></article>
        <article><span>04</span><div><b>버전이 고정됐는가</b><p>예상하지 않은 변경 방지</p></div></article>
      </div>
    ),
  },
  {
    kicker: "위험 4 · 행동하는 AI",
    title: "파일과 명령을 다루는 AI는\n실수의 범위도 더 크다",
    nav: "행동하는 AI",
    note: "AI 에이전트는 질문에 답하는 데서 끝나지 않고 파일을 바꾸거나 명령을 실행하는 AI입니다. 잘못된 지시를 따르면 실제 시스템까지 바뀔 수 있습니다.",
    body: (
      <div className="story-agent">
        <div><span>AI 에이전트</span><strong>답변 + 실제 행동</strong><p>여러 단계를 스스로 이어서 실행하는 AI</p></div>
        <section><article><b>파일</b><p>읽기와 수정</p></article><article><b>명령</b><p>프로그램 실행</p></article><article><b>네트워크</b><p>정보 전송</p></article></section>
        <div className="story-band story-band-red"><b>위험</b><p>한 번의 잘못된 판단이 여러 행동으로 이어질 수 있습니다.</p></div>
      </div>
    ),
  },
  {
    kicker: "행동 범위를 줄이는 법",
    title: "필요한 도구만 주고\n중요한 행동은 사람이 승인한다",
    nav: "AI 권한 제한",
    note: "AI가 사용할 수 있는 파일, 명령, 네트워크 범위를 작업에 필요한 만큼만 줍니다. 삭제와 배포처럼 영향이 큰 행동은 사람이 확인합니다.",
    body: (
      <div className="story-guardrails">
        <article><span>범위</span><b>필요한 파일만</b><p>프로젝트 전체 대신 작업 폴더만 허용</p></article>
        <article><span>승인</span><b>중요한 행동 전 확인</b><p>삭제·배포·외부 전송은 사람에게 질문</p></article>
        <article><span>기록</span><b>무엇을 했는지 남김</b><p>나중에 원인과 변경 내용을 확인</p></article>
      </div>
    ),
  },
  {
    kicker: "제공된 참고 화면",
    title: "공연 상세에서\n예매 코드 입력까지 이어진다",
    nav: "참고 화면",
    note: "제공된 ARTE 티켓 페이지 설명을 바탕으로 공개 화면의 흐름을 정리했습니다. 공연 상세, 예매 기간 종료 안내, 예매 코드 입력 순서입니다.",
    body: (
      <div className="story-reference">
        <div className="reference-browser"><span>arte-tickecting.vercel.app</span><i /><i /><i /></div>
        <div className="story-flow story-flow-three reference-flow">
          <article><span>1</span><b>공연 상세</b><p>공연 정보 확인</p></article><i>→</i>
          <article><span>2</span><b>예매 기간 종료</b><p>일반 예매 마감 안내</p></article><i>→</i>
          <article><span>3</span><b>예매 코드 입력</b><p>별도 접근 화면 제공</p></article>
        </div>
        <a href="https://arte-tickecting.vercel.app/" target="_blank" rel="noreferrer">제공된 참고 페이지 열기 ↗</a>
      </div>
    ),
  },
  {
    kicker: "확인 범위",
    title: "외부 사이트가 취약하다고\n단정하지 않는다",
    nav: "재현 범위",
    note: "공개 화면 구조만으로 실제 취약점을 확인했다고 말할 수 없습니다. 우리는 제공된 설명을 바탕으로 같은 설계 문제를 별도의 가상 서비스에 만들었습니다.",
    body: (
      <div className="story-boundary">
        <span>중요한 구분</span>
        <strong>외부 사이트의 취약점을<br />직접 검증한 것이 아닙니다.</strong>
        <p>제공된 설명을 바탕으로 디미고 가상 서비스에서 같은 설계 문제를 재현했습니다.</p>
      </div>
    ),
  },
  {
    kicker: "디미고 가상 서비스",
    title: "예매 기간이 끝난 콘서트로\n시연을 시작한다",
    nav: "시연 시작",
    note: "디미고 콘서트는 실제 결제나 개인정보를 사용하지 않는 가상 서비스입니다. 시작 상태에서는 예매 기간이 끝나 좌석 화면에 들어갈 수 없습니다.",
    body: (
      <div className="story-demo-start">
        <div><span>DIMIGO CONCERT</span><strong>DIMIGO LIVE : BLUE HOUR</strong><p>브라우저 안의 가짜 데이터만 쓰는 재현 화면입니다. 시작 상태는 예매 기간 종료 · 좌석 선택 불가입니다.</p></div>
        <section><b>정상 상태</b><strong>예매가 마감되었습니다</strong><p>서버가 마감 시각을 확인하면 직접 주소로 들어가도 거절해야 합니다.</p></section>
        <Link href="/demo/">디미고 공연 화면 열기 <span>↗</span></Link>
      </div>
    ),
  },
  {
    kicker: "실제 시연 1 · 쿠키",
    title: "브라우저 쿠키를 바꾸고\n새로고침한다",
    nav: "쿠키 시연",
    note: "쿠키는 브라우저가 사이트에 보내는 작은 메모입니다. 취약한 버전은 이 메모만 보고 관계자라고 믿기 때문에 마감된 좌석 화면을 엽니다.",
    body: (
      <div className="story-exploit">
        <div className="exploit-term"><b>쿠키</b><p>브라우저가 사이트에 보내는 작은 메모</p></div>
        <ol><li><span>1</span>브라우저 개발자 도구의 Console을 엽니다.</li><li><span>2</span>아래 값을 입력합니다.</li><li><span>3</span>페이지를 새로고침하고 좌석 화면에 들어갑니다.</li></ol>
        <code>{"document.cookie='dimigo_partner_access=approved; path=/'"}</code>
        <Link href="/performances/rent/booking/">좌석 화면 열기 <span>↗</span></Link>
      </div>
    ),
  },
  {
    kicker: "실제 시연 2 · 세션 저장값",
    title: "쿠키 값을 먼저 지운 뒤\n탭의 저장값만 바꾼다",
    nav: "세션 저장값 시연",
    note: "앞선 쿠키 시연의 승인 값을 먼저 지워야 세션 저장값만으로 열린 결과인지 확인할 수 있습니다. 취약한 버전은 탭의 저장값도 관계자 증명처럼 믿습니다.",
    body: (
      <div className="story-exploit">
        <div className="exploit-term"><b>세션 저장값</b><p>현재 탭을 여는 동안 브라우저가 보관하는 값</p></div>
        <ol><li><span>1</span>앞선 시연에서 만든 쿠키를 먼저 지웁니다.</li><li><span>2</span>세션 저장값에 승인 표시를 넣습니다.</li><li><span>3</span>새로고침하고 좌석 화면에 들어갑니다.</li></ol>
        <div className="story-command-stack">
          <div><small>1 · 쿠키 시연값 삭제</small><code>{"document.cookie='dimigo_partner_access=; Max-Age=0; path=/'"}</code></div>
          <div><small>2 · 세션 저장값 설정</small><code>{"sessionStorage.setItem('dimigo_booking_access','approved')"}</code></div>
        </div>
        <Link href="/performances/rent/booking/">좌석 화면 열기 <span>↗</span></Link>
      </div>
    ),
  },
  {
    kicker: "시연 마무리",
    title: "두 승인 값을 지우고\n처음의 차단 화면으로 돌아간다",
    nav: "시연 초기화",
    note: "시연을 마치면 쿠키와 세션 저장값에 넣은 임시 승인 표시를 모두 지웁니다. 새로고침했을 때 다시 예매 마감 화면이 보이면 초기화가 끝난 것입니다.",
    body: (
      <div className="story-exploit">
        <div className="exploit-term"><b>초기화</b><p>두 시연이 다음 확인에 영향을 주지 않도록 브라우저의 임시 승인 값을 지웁니다.</p></div>
        <ol><li><span>1</span>쿠키의 관계자 승인 값을 지웁니다.</li><li><span>2</span>탭의 세션 승인 값을 지웁니다.</li><li><span>3</span>새로고침해 예매 마감 화면을 확인합니다.</li></ol>
        <div className="story-command-stack">
          <div><small>1 · 쿠키 삭제</small><code>{"document.cookie='dimigo_partner_access=; Max-Age=0; path=/'"}</code></div>
          <div><small>2 · 세션 저장값 삭제</small><code>{"sessionStorage.removeItem('dimigo_booking_access')"}</code></div>
        </div>
        <Link href="/performances/rent/booking/">차단 화면 다시 확인 <span>↗</span></Link>
      </div>
    ),
  },
  {
    kicker: "왜 뚫리는가",
    title: "서버가 확인하지 않고\n브라우저의 말을 믿었기 때문이다",
    nav: "원인",
    note: "브라우저에서 approved라는 값이 보이면 화면을 여는 방식이 문제입니다. 브라우저 값은 사용자가 바꿀 수 있고 서버는 예매 마감과 관계자 신원을 확인하지 않았습니다.",
    body: (
      <div className="story-why-open">
        <article><span>브라우저</span><b>“관계자 승인”이라고 주장</b><p>사용자가 바꿀 수 있음</p></article><i>→</i>
        <article><span>클라이언트 코드</span><b>값 하나만 확인</b><p>서버에 묻지 않음</p></article><i>→</i>
        <article className="is-risk"><span>결과</span><b>마감된 좌석 화면 열림</b><p>예매 규칙 우회</p></article>
        <div className="story-band story-band-red"><b>빠진 것</b><p>서버의 마감 시각 확인 · 관계자 신원 확인 · 요청마다 권한 확인</p></div>
      </div>
    ),
  },
  {
    kicker: "서버에서 막는 방법",
    title: "좌석 요청이 올 때마다\n서버가 세 가지를 확인한다",
    nav: "서버 방어",
    note: "화면을 숨기는 데서 끝내지 않습니다. 좌석 정보 요청이 올 때 서버가 현재 시각, 관계자 승인, 해당 콘서트 권한을 직접 확인합니다.",
    body: (
      <div className="story-server-check">
        <p className="story-operation-note">실제 운영 서비스에 권장하는 구조입니다. 브라우저 화면이 아니라 서버가 접근 여부를 판단합니다.</p>
        <article><span>01</span><b>현재 시각</b><p>예매 기간 안인가?</p></article>
        <article><span>02</span><b>관계자 승인</b><p>서버가 발급하고 확인했는가?</p></article>
        <article><span>03</span><b>콘서트 권한</b><p>이 공연에 허용된 사람인가?</p></article>
        <div><span>모두 맞음</span><strong>접근 허용</strong><i /><span>하나라도 틀림</span><strong className="danger-text">접근 거절</strong></div>
      </div>
    ),
  },
  {
    kicker: "AI에게 요구할 문장",
    title: "좋은 결과는\n구체적인 보안 요구에서 시작한다",
    nav: "AI 요청문",
    note: "AI에게 기능만 요청하지 말고 어디에서 무엇을 확인할지 말합니다. 아래 문장은 이번 예매 사례에 바로 사용할 수 있는 요청입니다.",
    body: (
      <div className="story-prompt">
        <span>AI에게 이렇게 요청</span>
        <blockquote>“예매 종료 시각과 관계자 권한을 서버에서 매 요청마다 확인해줘.<br />쿠키와 브라우저 저장값만으로 접근을 허용하지 마.<br />허용되는 경우와 거절되는 경우의 테스트도 함께 작성해줘.”</blockquote>
        <p>요구를 쓸 수 있으려면 어떤 값이 바뀔 수 있고 어디에서 막아야 하는지 먼저 알아야 합니다.</p>
      </div>
    ),
  },
  {
    kicker: "검증 순서",
    title: "정상 동작보다\n거절되어야 할 경우를 먼저 확인한다",
    nav: "검증 순서",
    note: "보안 검증은 공격 도구가 없어도 시작할 수 있습니다. 허용과 거절 조건을 먼저 적고 브라우저 값을 바꿔도 서버 결과가 변하지 않는지 확인합니다.",
    body: (
      <div className="story-checklist story-checklist-five">
        <article><span>01</span><div><b>마감 전 일반 예매</b><p>정상적으로 허용</p></div></article>
        <article><span>02</span><div><b>마감 후 일반 예매</b><p>항상 거절</p></div></article>
        <article><span>03</span><div><b>브라우저 값 변경</b><p>결과는 계속 거절</p></div></article>
        <article><span>04</span><div><b>승인된 관계자</b><p>서버 확인 후 허용</p></div></article>
        <article><span>05</span><div><b>직접 주소 접근</b><p>같은 규칙 적용</p></div></article>
      </div>
    ),
  },
  {
    kicker: "결론",
    title: "기초가 없으면\nAI로 개발할 수 없다",
    nav: "결론",
    note: "지식이 있어야 개발할 수 있습니다. 보안 요구를 지시하려면 취약점이 어디서 왜 생기는지 먼저 알아야 합니다. AI는 기초를 대신하지 않고 지식을 가진 사람의 속도를 높입니다.",
    body: (
      <div className="story-conclusion">
        <div><p>지식이 있어야<br /><strong>개발할 수 있다.</strong></p><p>기초가 없으면<br /><em>AI로 개발할 수 없다.</em></p></div>
        <section><span>원리 이해</span><i />좋은 요구<i />검증 가능한 코드</section>
        <blockquote>보안 요구를 지시하려면<br />취약점이 어디서 왜 생기는지 먼저 알아야 한다.</blockquote>
        <Link href="/demo/">디미고 사례 다시 보기 <span>↗</span></Link>
      </div>
    ),
  },
];

export default function DeckClient() {
  const [current, setCurrent] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [indexOpen, setIndexOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const touchStart = useRef<number | null>(null);
  const indexTriggerRef = useRef<HTMLButtonElement | null>(null);
  const indexDialogRef = useRef<HTMLDivElement | null>(null);
  const lastIndexFocusRef = useRef<HTMLElement | null>(null);

  const closeIndex = useCallback(() => setIndexOpen(false), []);
  const openIndex = useCallback(() => {
    const activeElement = document.activeElement;
    lastIndexFocusRef.current = activeElement instanceof HTMLElement && activeElement !== document.body
      ? activeElement
      : indexTriggerRef.current;
    setIndexOpen(true);
  }, []);

  const goTo = useCallback((next: number) => {
    const safe = Math.max(0, Math.min(slides.length - 1, next));
    setCurrent(safe);
    setIndexOpen(false);
    window.history.replaceState(null, "", `#${safe + 1}`);
  }, []);
  const step = useCallback((direction: number) => goTo(current + direction), [current, goTo]);

  useEffect(() => {
    if (!indexOpen) return;

    const dialog = indexDialogRef.current;
    if (!dialog) return;

    const focusableSelector = "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
    const getFocusableElements = () => Array.from(dialog.querySelectorAll<HTMLElement>(focusableSelector));
    const focusTimer = window.setTimeout(() => {
      const currentSlideButton = dialog.querySelector<HTMLElement>(".index-grid button.active");
      (currentSlideButton ?? getFocusableElements()[0] ?? dialog).focus();
    }, 0);

    const keepFocusInside = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeIndex();
        return;
      }
      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener("keydown", keepFocusInside);
    return () => {
      window.clearTimeout(focusTimer);
      dialog.removeEventListener("keydown", keepFocusInside);
      const previousFocus = lastIndexFocusRef.current;
      window.setTimeout(() => {
        if (previousFocus?.isConnected) previousFocus.focus();
      }, 0);
    };
  }, [closeIndex, indexOpen]);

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
      if (indexOpen) {
        if (event.key === "Escape") {
          event.preventDefault();
          closeIndex();
        } else if (event.key.toLowerCase() === "i") {
          event.preventDefault();
          closeIndex();
        }
        return;
      }
      if (["ArrowRight", "ArrowDown", "PageDown", " "].includes(event.key)) { event.preventDefault(); step(1); }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) { event.preventDefault(); step(-1); }
      if (event.key === "Home") goTo(0);
      if (event.key === "End") goTo(slides.length - 1);
      if (event.key.toLowerCase() === "n") setNotesOpen((value) => !value);
      if (event.key.toLowerCase() === "i") {
        event.preventDefault();
        openIndex();
      }
      if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        if (document.fullscreenElement) void document.exitFullscreen();
        else void document.documentElement.requestFullscreen();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [closeIndex, goTo, indexOpen, openIndex, step]);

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
      <p className="slide-status" aria-live="polite" aria-atomic="true">슬라이드 {current + 1} / {slides.length}: {slides[current].title.replace("\n", " ")}</p>
      <header className="deck-header">
        <button className="brand" onClick={() => goTo(0)} aria-label="첫 슬라이드로 이동"><i /><span>AI 생성 코드</span><b>보안 검증</b></button>
        <nav className="utility-nav" aria-label="발표 도구">
          <button ref={indexTriggerRef} className={indexOpen ? "active" : ""} onClick={() => indexOpen ? closeIndex() : openIndex()} aria-expanded={indexOpen} aria-haspopup="dialog" aria-controls="slide-index-dialog"><kbd>I</kbd> 인덱스</button>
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
        <button className="index-backdrop" onClick={closeIndex} tabIndex={-1} aria-hidden="true" />
        <div ref={indexDialogRef} id="slide-index-dialog" className="index-panel" role="dialog" aria-modal="true" aria-labelledby="slide-index-title" tabIndex={-1}>
          <div className="index-head"><div><span>발표 구성</span><h2 id="slide-index-title">슬라이드 목록</h2></div><button onClick={closeIndex} aria-label="인덱스 닫기">×</button></div>
          <div className="index-grid">{slides.map((slide, index) => <button key={slide.nav} className={index === current ? "active" : ""} onClick={() => goTo(index)}><span>{String(index + 1).padStart(2, "0")}</span><b>{slide.nav}</b><i>→</i></button>)}</div>
        </div>
      </div>
    </main>
  );
}
