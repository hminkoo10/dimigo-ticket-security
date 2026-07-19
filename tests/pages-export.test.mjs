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

test("exports direct-entry HTML for the DIMIGO service", async () => {
  const pages = [
    ["index.html", /DIMIGO TICKET|디미고 콘서트/],
    ["demo/index.html", /인기 티켓/],
    ["performances/index.html", /전체 공연/],
    ["performances/rent/index.html", /공연 정보[\s\S]*DIMIGO LIVE : BLUE HOUR/],
    ["performances/rent/booking/index.html", /예매 기간이 종료되었습니다/],
    ["club/index.html", /DIMIGO CLUB/],
    ["my/reservations/index.html", /예매 확인/],
    ["staff/inventory/index.html", /접근 권한이 없습니다/],
  ];

  for (const [relativePath, marker] of pages) {
    const target = path.join(outputRoot, relativePath);
    assert.equal((await stat(target)).isFile(), true, relativePath);
    const html = await readFile(target, "utf8");
    assert.match(html, /<html lang="ko"/);
    assert.match(html, marker);
    if (relativePath !== "index.html") {
      assert.match(html, /보안 교육용 가상 서비스[\s\S]*합성 데이터/);
    }
    if (basePath) {
      assert.match(
        html,
        new RegExp(`${basePath.replaceAll("/", "\\/")}\/(?:_next\/static|assets)\/`),
      );
      const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      assert.doesNotMatch(
        html,
        new RegExp(`\\b(?:href|src)="\\/(?!${escapedBasePath.slice(1)}(?:\\/|"))`),
        `${relativePath} contains a root-relative asset or link outside ${basePath}`,
      );
    }
  }
});

test("bundles the Korean font and base-path-aware DIMIGO assets", async () => {
  const files = await filesBelow(outputRoot);
  const fontFiles = files.filter((file) => /noto-sans-kr.*\.woff2$/i.test(file));
  assert.ok(fontFiles.length > 0, "Noto Sans KR WOFF2 files must be emitted");

  const cssFiles = files.filter((file) => file.endsWith(".css"));
  const css = (await Promise.all(cssFiles.map((file) => readFile(file, "utf8")))).join("\n");
  assert.match(css, /@font-face/);
  assert.match(css, /Noto Sans KR Variable/);

  const rootHtml = await readFile(path.join(outputRoot, "index.html"), "utf8");
  if (basePath) {
    assert.ok(rootHtml.includes(`href="${basePath}/demo/"`));
    assert.ok(rootHtml.includes(`href="${basePath}/favicon.svg"`));
    assert.ok(rootHtml.includes(`${basePath}/og-dimigo.png`));

    const demoHtml = await readFile(path.join(outputRoot, "demo", "index.html"), "utf8");
    for (const route of [
      "/performances/",
      "/performances/rent/",
      "/club/",
      "/my/reservations/",
    ]) {
      assert.ok(
        demoHtml.includes(`href="${basePath}${route}"`),
        `missing base-path-aware link to ${route}`,
      );
    }
  }
});
