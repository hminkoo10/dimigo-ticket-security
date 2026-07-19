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

test("renders the interactive AI security briefing in Korean", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /AI 코드는 초안이다/);
  assert.match(html, /루미나 티켓/);
  assert.match(html, /29\.5/);
  assert.match(html, /24\.2/);
  assert.match(html, /href="\/demo\/\?lab=1"/);
  assert.doesNotMatch(html, /12 SCENES|15 MIN|15MIN|LIVE DEMO/i);
});

test("renders every ticketing route through a direct request", async () => {
  const expectations = [
    ["/demo", /예매 가능한 공연/],
    ["/my/reservations", /예매 내역/],
    ["/performances/rent/booking", /좌석을 선택해 주세요/],
    ["/staff/inventory", /접근 권한이 없습니다/],
  ];

  for (const [pathname, marker] of expectations) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, /LUMINA/);
    assert.match(html, marker);
    assert.match(html, /보안 교육용 가상 서비스/);
  }
});

test("keeps the lab deterministic and free of executable attack primitives", async () => {
  const sourceFiles = await collectSourceFiles(path.join(projectRoot, "app"));
  const source = (
    await Promise.all(sourceFiles.map((file) => readFile(file, "utf8")))
  ).join("\n");

  assert.match(source, /' OR 1=1 --/);
  assert.match(source, /UNION SELECT \* FROM reservations/);
  assert.match(source, /lumina_session/);
  assert.match(source, /lumina_role/);
  assert.doesNotMatch(source, /dangerouslySetInnerHTML|child_process|node:child_process/);
  assert.doesNotMatch(source, /\beval\s*\(|\bFunction\s*\(|new\s+Function\b/);
  assert.doesNotMatch(source, /\bfetch\s*\(/);
});
