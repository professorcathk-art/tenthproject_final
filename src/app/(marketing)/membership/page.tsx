import type { Metadata } from "next";
import { MembershipOffer } from "@/components/marketing/membership-offer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tenth Project AI Agent × Vibe Coding 月費社群會員 | Skool 實戰社群",
  description:
    "每月僅需 US$59（原價 US$299），加入 Tenth Project AI Agent × Vibe Coding 月費社群，免費參與 12 月 19 日《AI Agent 自動化小企業流程》Live Zoom Workshop，並即時解鎖 Lesson 5–13 專題課程及 8 場 Live Q&A 完整回放。",
  path: "/membership",
});

export default function MembershipPage() {
  return <MembershipOffer />;
}
