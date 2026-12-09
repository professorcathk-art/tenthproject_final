import type { Metadata } from "next";
import { WebinarTutorial } from "@/components/marketing/webinar-tutorial";

export const metadata: Metadata = {
  title: { absolute: "1,000 萬港幣，在香港究竟可以維持多久？｜Tenth Project" },
  description:
    "你是不想過奢華生活，還是不敢去想？現在就用 AI 親手寫一個計算機，直接把這筆數算出來。",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function TutorialPage() {
  return <WebinarTutorial />;
}
