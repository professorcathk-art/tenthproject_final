import type { Metadata } from "next";
import { MembershipOffer } from "@/components/marketing/membership-offer";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "一人公司（OPC）× AI Agent 實戰月費社群 | Tenth Project",
  description:
    "每月僅需 US$59（原價 US$299），加入 Tenth Project Skool 實戰社群，參與 12 月 19 日 AI Agent 自動化小企業流程 Live Workshop，並即時解鎖 Lesson 5–13 專題課程及 8 場 Live Q&A 完整回放。",
  path: "/membership",
});

export default function MembershipPage() {
  return <MembershipOffer />;
}
