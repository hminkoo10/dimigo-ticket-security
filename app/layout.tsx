import "@fontsource-variable/noto-sans-kr/wght.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "AI 생성 코드의 위험과 검증 흐름을 살펴보고, 루미나 티켓에서 네 가지 보안 취약점을 안전하게 실습합니다.";

function normalizeBasePath(value: string | undefined) {
  const trimmed = value?.trim().replace(/^\/+|\/+$/g, "") ?? "";
  return trimmed ? `/${trimmed}` : "";
}

const basePath = normalizeBasePath(process.env.NEXT_PUBLIC_BASE_PATH);
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    "https://aegis-ai-code-security.gpt-class3-5.chatgpt.site",
);
const publicAssetUrl = (path: string) =>
  new URL(`${basePath}${path}`, siteUrl.origin);

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "AI 코드는 초안이다 | 루미나 티켓 보안 실습",
    template: "%s | 루미나 티켓",
  },
  description,
  applicationName: "루미나 티켓 보안 실습",
  keywords: ["AI 생성 코드", "SQL Injection", "쿠키 보안", "세션 보안"],
  icons: {
    icon: publicAssetUrl("/favicon.svg"),
    shortcut: publicAssetUrl("/favicon.svg"),
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "AI 코드는 초안이다",
    description,
    siteName: "루미나 티켓 보안 실습",
    locale: "ko_KR",
    images: [
      {
        url: publicAssetUrl("/og-cool.png"),
        width: 1536,
        height: 1024,
        alt: "AI 코드는 초안이다 — 루미나 티켓 보안 실습",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI 코드는 초안이다",
    description,
    images: [publicAssetUrl("/og-cool.png")],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f8fafc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
