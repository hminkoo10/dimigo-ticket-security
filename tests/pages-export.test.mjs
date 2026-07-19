import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const outputRoot = path.join(projectRoot, "out");
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

async function filesBelow(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const target = path.join(directory, entry.name);
      return entry.isDirectory() ? filesBelow(target) : [target];
    }),
  );
  return nested.flat();
}

test("exports direct-entry HTML for the deck and four lab routes", async () => {
  const pages = [
    ["index.html", /AI 코드는 초안이다/],
    ["demo/index.html", /예매 가능한 공연/],
    ["my/reservations/index.html", /예매 내역/],
    ["performances/rent/booking/index.html", /좌석을 선택해 주세요/],
    ["staff/inventory/index.html", /접근 권한이 없습니다/],
  ];

  for (const [relativePath, marker] of pages) {
    const target = path.join(outputRoot, relativePath);
    assert.equal((await stat(target)).isFile(), true, relativePath);
    const html = await readFile(target, "utf8");
    assert.match(html, /<html lang="ko"/);
    assert.match(html, marker);
    if (basePath) {
      assert.match(
        html,
        new RegExp(`${basePath.replaceAll("/", "\\/")}\/(?:_next\/static|assets)\/`),
      );
    }
  }
});

test("bundles the Korean variable font and base-path-aware links", async () => {
  const files = await filesBelow(outputRoot);
  const fontFiles = files.filter((file) => /noto-sans-kr.*\.woff2$/i.test(file));
  assert.ok(fontFiles.length > 0, "Noto Sans KR WOFF2 files must be emitted");

  const cssFiles = files.filter((file) => file.endsWith(".css"));
  const css = (await Promise.all(cssFiles.map((file) => readFile(file, "utf8")))).join("\n");
  assert.match(css, /@font-face/);
  assert.match(css, /Noto Sans KR Variable/);

  const rootHtml = await readFile(path.join(outputRoot, "index.html"), "utf8");
  if (basePath) {
    assert.ok(rootHtml.includes(`href="${basePath}/demo/?lab=1"`));
    assert.ok(rootHtml.includes(`${basePath}/og-cool.png`));
  }
});
