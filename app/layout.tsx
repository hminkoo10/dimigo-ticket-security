import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

const description =
  "AI 생성 코드의 보안 위험을 발표하고 직접 검증하는 인터랙티브 브리핑과 운영형 보안 콘솔.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  const origin = new URL(`${protocol}://${host}`);

  return {
    metadataBase: origin,
    title: {
      default: "AI 코드는 초안이다 | Aegis Control",
      template: "%s | Aegis Control",
    },
    description,
    applicationName: "Aegis Control",
    keywords: ["AI 생성 코드", "애플리케이션 보안", "OWASP", "보안 발표"],
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
    openGraph: {
      type: "website",
      url: origin,
      title: "AI 코드는 초안이다",
      description,
      siteName: "Aegis Control",
      locale: "ko_KR",
      images: [
        {
          url: new URL("/og-light.png", origin),
          width: 1536,
          height: 1024,
          alt: "AI 코드는 초안이다 — 생성, 검증, 수정, 재검증",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "AI 코드는 초안이다",
      description,
      images: [new URL("/og-light.png", origin)],
    },
  };
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f7f5ef",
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
