import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Security Operations",
  description:
    "NOVA Commerce 릴리스의 입력, 권한, 공급망, AI 에이전트 통제를 비교 실행하는 Aegis Control 운영 콘솔.",
};

export default function DemoLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}

