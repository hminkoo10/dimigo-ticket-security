import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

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

test("renders the interactive AI security briefing", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /AI 코드는 초안이다/);
  assert.match(html, /AI가 만든 코드/);
  assert.match(html, /29\.5/);
  assert.match(html, /24\.2/);
  assert.match(html, /href="\/demo"/);
  assert.doesNotMatch(html, /codex-preview|SkeletonPreview|react-loading-skeleton/);
});

test("renders all four operational control scenarios", async () => {
  const response = await render("/demo");
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Aegis Control/);
  assert.match(html, /NOVA Commerce/);
  assert.match(html, /입력 검증/);
  assert.match(html, /인증 · 권한/);
  assert.match(html, /Dependency Trust/);
  assert.match(html, /AI Agent/);
  assert.match(html, /Production Mirror/);
});

test("keeps attack demonstrations inside deterministic UI state", async () => {
  const [deck, demo] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/demo/page.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(deck, /ArrowLeft/);
  assert.match(deck, /ArrowRight/);
  assert.match(deck, /requestFullscreen/);
  assert.doesNotMatch(
    deck,
    /12 SCENES|15 MIN|15MIN|LIVE DEMO|LIVE OPERATION|PROD MIRROR/i,
  );
  assert.match(demo, /CVE-2024-42461/);
  assert.match(demo, /LIVE SBOM/);
  assert.match(demo, /LLM01:2025/);
  assert.match(demo, /LLM06:2025/);
  assert.doesNotMatch(demo, /dangerouslySetInnerHTML|child_process|node:child_process/);
  assert.doesNotMatch(demo, /\beval\s*\(|\bFunction\s*\(/);
});
