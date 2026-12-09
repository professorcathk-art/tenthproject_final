import type { Metadata } from "next";
import { WebinarTutorial } from "@/components/marketing/webinar-tutorial";

export const metadata: Metadata = {
  title: { absolute: "1,000 萬港幣，在香港究竟可以維持多久？｜Tenth Project" },
  description:
    "你是不想過奢華的生活，還是根本不敢去想？本次練習不談艱深理論，我們直接運用 AI 親手打造專屬你的「退休資金計算機」，以真實數據推算理想生活所需的財務底氣。",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function TutorialPage() {
  return <WebinarTutorial />;
}
