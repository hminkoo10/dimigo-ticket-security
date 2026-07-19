import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: {
        accept: "text/html",
        host: "localhost",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function collectSourceFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      if (entry.isDirectory()) return collectSourceFiles(target);
      return /\.(?:ts|tsx|js|mjs)$/.test(entry.name) ? [target] : [];
    }),
  );
  return files.flat();
}

const retiredContent =
  /LUMINA|루미나|실습\s*(?:가이드|모드|패널)|보호\s*모드|[?&]lab=1|useTicketLab|ticket-lab/i;

test("renders the DIMIGO briefing and its conclusion", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /DIMIGO TICKET|디미고 콘서트/);
  assert.match(html, /지식이 있어야[\s\S]*개발할 수 있다/);
  assert.match(html, /기초가 없으면[\s\S]*AI로 개발할 수 없다/);
  assert.match(
    html,
    /제공된 설명을 바탕으로 디미고 가상 서비스에서 같은 설계 문제를 재현했습니다/,
  );
  const slideCount = html.match(/<article class="slide /g)?.length ?? 0;
  assert.ok(slideCount >= 22, `expected at least 22 slides, found ${slideCount}`);
  assert.match(html, /href="\/demo\/"/);
  assert.doesNotMatch(html, retiredContent);
});

test("renders every public service route directly", async () => {
  const expectations = [
    ["/demo", /인기 티켓/],
    ["/performances", /전체 공연/],
    ["/performances/rent", /공연 정보[\s\S]*DIMIGO LIVE : BLUE HOUR/],
    ["/performances/rent/booking", /예매 기간이 종료되었습니다/],
    ["/club", /DIMIGO CLUB/],
    ["/my/reservations", /예매 확인/],
    ["/staff/inventory", /접근 권한이 없습니다/],
  ];

  for (const [pathname, marker] of expectations) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, /DIMIGO TICKET/);
    assert.match(html, marker);
    assert.match(html, /보안 교육용 가상 서비스[\s\S]*합성 데이터/);
    assert.doesNotMatch(html, retiredContent);
  }
});

test("keeps local icons same-origin and unfinished shows out of the shared detail", async () => {
  const rootResponse = await render("/");
  const rootHtml = await rootResponse.text();
  assert.match(rootHtml, /(?:rel="icon"|rel="shortcut icon")[^>]*href="\/favicon\.svg"/);
  assert.doesNotMatch(
    rootHtml,
    /(?:rel="icon"|rel="shortcut icon")[^>]*aegis-ai-code-security/,
  );

  const demoResponse = await render("/demo");
  const demoHtml = await demoResponse.text();
  assert.match(demoHtml, /블루 랩소디[\s\S]*상세 준비 중/);
  assert.match(demoHtml, /움직이는 선[\s\S]*상세 준비 중/);
  assert.match(demoHtml, /우리의 여름[\s\S]*준비 중/);
});

test("ships the exact demonstration commands", async () => {
  const deckSource = await readFile(
    path.join(projectRoot, "app", "DeckClient.tsx"),
    "utf8",
  );

  assert.ok(
    deckSource.includes(
      "document.cookie='dimigo_partner_access=approved; path=/'",
    ),
  );
  assert.ok(
    deckSource.includes(
      "sessionStorage.setItem('dimigo_booking_access','approved')",
    ),
  );
  const cookieReset = deckSource.indexOf(
    "document.cookie='dimigo_partner_access=; Max-Age=0; path=/'",
  );
  const sessionApproval = deckSource.indexOf(
    "sessionStorage.setItem('dimigo_booking_access','approved')",
  );
  assert.ok(cookieReset >= 0 && cookieReset < sessionApproval);
});

test("keeps the browser-only service free of retired attack helpers", async () => {
  const sourceFiles = await collectSourceFiles(path.join(projectRoot, "app"));
  const source = (
    await Promise.all(sourceFiles.map((file) => readFile(file, "utf8")))
  ).join("\n");

  assert.match(source, /dimigo_partner_access/);
  assert.match(source, /dimigo_booking_access/);
  assert.doesNotMatch(source, retiredContent);
  assert.doesNotMatch(source, /스니펫|혼합\s*표본/);
  assert.doesNotMatch(source, /SEARCH_INJECTION_PAYLOAD|RESERVATION_INJECTION_PAYLOAD/);
  assert.doesNotMatch(source, /UNION\s+SELECT|OR\s+1\s*=\s*1/i);
  assert.doesNotMatch(source, /dangerouslySetInnerHTML|child_process|node:child_process/);
  assert.doesNotMatch(source, /\beval\s*\(|\bFunction\s*\(|new\s+Function\b/);
  assert.doesNotMatch(source, /\bfetch\s*\(/);

  const deckCss = await readFile(path.join(projectRoot, "app", "deck.css"), "utf8");
  assert.doesNotMatch(
    deckCss,
    /(?:^|\n)\s*(?:html\s*,\s*body|body)\s*\{[^}]*overflow\s*:\s*hidden/i,
  );
});
