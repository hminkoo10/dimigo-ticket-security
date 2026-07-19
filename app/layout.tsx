import "@fontsource-variable/noto-sans-kr/wght.css";
import type { Metadata, Viewport } from "next";
import "./globals.css";

const description =
  "AI 생성 코드의 검증 흐름과 디미고 콘서트 예매 서비스의 관계자 접근 경계를 살펴봅니다.";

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
const localAssetPath = (path: string) => `${basePath}${path}`;

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "지식이 있어야 개발할 수 있다 | DIMIGO TICKET",
    template: "%s | DIMIGO TICKET",
  },
  description,
  applicationName: "DIMIGO TICKET",
  keywords: ["AI 생성 코드", "디미고", "콘서트 예매", "인증 보안", "세션 보안"],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "지식이 있어야 개발할 수 있다",
    description,
    siteName: "DIMIGO TICKET",
    locale: "ko_KR",
    images: [
      {
        url: publicAssetUrl("/og-dimigo.png"),
        width: 1536,
        height: 1024,
        alt: "디미고 티켓 콘서트와 AI 개발 기초 지식 발표",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "지식이 있어야 개발할 수 있다",
    description,
    images: [publicAssetUrl("/og-dimigo.png")],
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
      <head>
        <link rel="icon" href={localAssetPath("/favicon.svg")} />
        <link rel="shortcut icon" href={localAssetPath("/favicon.svg")} />
      </head>
      <body>{children}</body>
    </html>
  );
}
