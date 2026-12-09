import type { Metadata } from "next";
import { WebinarTutorial } from "@/components/marketing/webinar-tutorial";

export const metadata: Metadata = {
  title: { absolute: "1,000 萬港幣，在香港究竟可以維持多久？｜Tenth Project" },
  description: "1,000 萬港幣，在香港究竟可以維持多久？",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function TutorialPage() {
  return <WebinarTutorial />;
}
