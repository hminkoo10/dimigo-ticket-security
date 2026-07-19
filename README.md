# AI 생성 코드 보안 발표 + DIMIGO TICKET

AI 생성 코드의 검증 필요성을 설명하는 HTML 발표와 실제 콘서트 예매 서비스 형태의 시연 화면입니다. 예매 종료 상태와 관계자 접근 경계를 브라우저 안에서 결정적으로 재현하며, 모든 공연·회원·좌석·결제 정보는 합성 데이터입니다.

## 서비스 구조

- `/`: AI 생성 코드 보안 발표
- `/demo/`: 디미고 티켓 홈과 공연 검색
- `/performances/`: 전체 공연 목록
- `/performances/rent/`: 콘서트 상세와 관람 안내
- `/performances/rent/booking/`: 공연 예매 상태와 좌석 정보
- `/club/`: 팬클럽·멤버십 안내
- `/my/reservations/`: 로그인 사용자의 예매 내역 조회
- `/staff/inventory/`: 관계자 좌석 재고 화면

시연 상태는 쿠키와 브라우저 저장소 안에서만 처리됩니다. 실제 데이터베이스, 결제, 외부 API, 운영체제 명령 또는 외부 네트워크를 사용하지 않습니다.

## 실행

Node.js 22 이상에서 실행합니다.

```bash
npm ci
npm run dev
```

브라우저에서 발표 <http://localhost:3000/>과 서비스 <http://localhost:3000/demo/>를 엽니다. Windows에서는 `실행하기.bat`를 더블클릭하면 두 화면이 함께 열립니다.

## 검사

```bash
npm run lint
npm test
```

GitHub Pages 조건을 로컬에서 확인하려면 PowerShell에서 정적 빌드를 실행합니다.

```powershell
$env:GITHUB_PAGES = "true"
$env:NEXT_PUBLIC_BASE_PATH = "/sample-repo"
$env:NEXT_PUBLIC_SITE_URL = "https://example.github.io/sample-repo"
npm run build:pages
node --test tests/pages-export.test.mjs
```

## GitHub Pages 배포

저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 선택합니다. `main` 브랜치에 push하거나 `Deploy to GitHub Pages` 워크플로를 수동 실행하면 `.github/workflows/deploy-pages.yml`이 `out/` 정적 사이트를 배포합니다.

워크플로는 GitHub가 제공하는 사이트 URL과 저장소 하위 경로를 빌드에 자동 반영합니다. 모든 공개 경로와 내부 링크도 해당 하위 경로 아래에 정적으로 생성됩니다. 일반 `npm run build`는 기존 Sites/Cloudflare 구성을 유지하고, `npm run build:pages`만 Next.js 정적 export를 사용합니다.
