# AI 생성 코드 보안 발표 + 루미나 티켓 실습

AI 생성 코드의 보안 공백을 설명하는 인터랙티브 HTML 발표와, 네 가지 취약점을 브라우저 안에서 안전하게 실습하는 가상 공연 예매 서비스입니다. 모든 회원·공연·좌석·결제 정보는 합성 데이터이며 실제 데이터베이스나 외부 API를 사용하지 않습니다.

## 실행

Node.js 22 이상에서 실행합니다.

```bash
npm ci
npm run dev
```

- 발표: <http://localhost:3000/>
- 루미나 티켓: <http://localhost:3000/demo/>
- 실습 가이드: <http://localhost:3000/demo/?lab=1>

## 실습 경로

| 경로 | 일반 기능 | 교육용 취약점 |
|---|---|---|
| `/demo/` | 공연 목록·검색 | 고정 SQLi 패턴으로 비공개 공연 노출 |
| `/my/reservations/` | 예매번호 조회 | 고정 UNION 패턴으로 합성 예매 목록 노출 |
| `/performances/rent/booking/` | 좌석 선택·예매 요약 | `lumina_session` 쿠키의 합성 회원 ID 신뢰 |
| `/staff/inventory/` | 좌석·재고 운영 화면 | `sessionStorage["lumina_role"]` 역할 신뢰 |

`?lab=1`을 붙이면 실습 안내, payload 복사, 취약/보호 모드 비교, 전체 초기화가 나타납니다. SQL 문자열은 서버에 전송하거나 실행하지 않고 교육용 고정 패턴만 판별합니다.

## 발표 조작

- `←` / `→`, `Space`: 이전·다음 슬라이드
- `Home` / `End`: 처음·마지막 슬라이드
- `F`: 전체 화면
- `N`: 발표자 노트

## 한글 폰트

`@fontsource-variable/noto-sans-kr`의 WOFF2를 빌드 결과에 자체 번들링합니다. 한글 본문은 `Noto Sans KR Variable`, payload·쿠키·세션 값은 시스템 고정폭 글꼴을 사용합니다.

## 검사

```bash
npm run lint
npm test
```

GitHub Pages 조건을 로컬에서 확인하려면 PowerShell에서 다음처럼 빌드합니다.

```powershell
$env:GITHUB_PAGES = "true"
$env:NEXT_PUBLIC_BASE_PATH = "/sample-repo"
$env:NEXT_PUBLIC_SITE_URL = "https://example.github.io/sample-repo"
npm run build:pages
node --test tests/pages-export.test.mjs
```

## GitHub Pages 배포

저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 선택합니다. 이후 `main` 브랜치 push 또는 `Deploy to GitHub Pages` 수동 실행으로 `.github/workflows/deploy-pages.yml`이 정적 사이트를 배포합니다.

공개 환경변수 인터페이스는 아래 세 개로 고정되어 있습니다.

- `GITHUB_PAGES=true`
- `NEXT_PUBLIC_BASE_PATH=/저장소명`
- `NEXT_PUBLIC_SITE_URL=https://사용자명.github.io/저장소명`

일반 `npm run build`는 기존 Sites/Cloudflare 구성을 유지합니다. GitHub Pages의 `npm run build:pages`는 Next.js 정적 export를 사용하며, `GITHUB_PAGES=true`일 때만 하위 경로, trailing slash, 비최적화 이미지 설정이 적용됩니다.
