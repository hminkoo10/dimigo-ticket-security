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

const retiredContent = /LUMINA|루미나|실습\s*가이드|보호\s*모드|lab=1/i;

test("renders the DIMIGO briefing and its conclusion", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /DIMIGO TICKET|디미고 콘서트/);
  assert.match(html, /기초가 없으면[\s\S]*AI로 개발할 수 없다/);
  assert.match(html, /보안 요구를 지시하려면 취약점이 어디서 왜 생기는지 먼저 알아야 한다/);
  assert.match(html, /href="\/demo\/"/);
  assert.doesNotMatch(html, retiredContent);
});

test("renders the service routes with booking closed by default", async () => {
  const expectations = [
    ["/demo", /주간 예매 랭킹/],
    ["/my/reservations", /예매 내역/],
    ["/performances/rent/booking", /예매 기간이 종료되었습니다/],
    ["/staff/inventory", /접근 권한이 없습니다/],
  ];

  for (const [pathname, marker] of expectations) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, /DIMIGO TICKET/);
    assert.match(html, marker);
    assert.doesNotMatch(html, retiredContent);
  }
});

test("keeps the browser-only service free of retired attack helpers", async () => {
  const sourceFiles = await collectSourceFiles(path.join(projectRoot, "app"));
  const source = (
    await Promise.all(sourceFiles.map((file) => readFile(file, "utf8")))
  ).join("\n");

  assert.match(source, /dimigo_partner_access/);
  assert.match(source, /dimigo_booking_access/);
  assert.doesNotMatch(source, retiredContent);
  assert.doesNotMatch(source, /SEARCH_INJECTION_PAYLOAD|RESERVATION_INJECTION_PAYLOAD/);
  assert.doesNotMatch(source, /UNION\s+SELECT|OR\s+1\s*=\s*1/i);
  assert.doesNotMatch(source, /dangerouslySetInnerHTML|child_process|node:child_process/);
  assert.doesNotMatch(source, /\beval\s*\(|\bFunction\s*\(|new\s+Function\b/);
  assert.doesNotMatch(source, /\bfetch\s*\(/);
});
