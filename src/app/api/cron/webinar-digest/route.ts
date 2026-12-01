import { NextResponse } from "next/server";
import { notifyAdmin } from "@/lib/email/notify-admin";
import { getWebinarSignups } from "@/lib/db/platform-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EVENT = "2026-12-10";
const EVENT_ENDS = new Date("2026-12-10T12:00:00.000Z");

function authorized(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  return request.headers.get("authorization") === `Bearer ${secret}`;
}

function hongKongDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function startOfTodayHongKong() {
  return new Date(`${hongKongDate()}T00:00:00+08:00`);
}

export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (new Date() > EVENT_ENDS) {
    return NextResponse.json({ skipped: true, reason: "event ended" });
  }

  const decemberStarts = new Date("2026-12-01T00:00:00+08:00");
  const signups = (await getWebinarSignups()).filter((row) =>
    row.event ? row.event === EVENT : new Date(row.created_at) >= decemberStarts,
  );
  const todayStart = startOfTodayHongKong();
  const fresh = signups.filter((row) => new Date(row.created_at) >= todayStart);
  const lines = fresh.map(
    (row, index) =>
      `${index + 1}. ${row.name}｜${row.email}｜${row.whatsapp}｜${new Date(row.created_at).toLocaleString("zh-HK", { timeZone: "Asia/Hong_Kong" })}`,
  );
  const text = [
    `12月分享會報名日報｜${hongKongDate()}`,
    "場次：2026年12月10日（星期四）晚上 8 時（香港時間）",
    "",
    `今日新增：${fresh.length}`,
    `目前總人數：${signups.length}`,
    "",
    fresh.length ? ["今日新報名：", ...lines].join("\n") : "今日沒有新報名。",
  ].join("\n");

  const notice = await notifyAdmin(`12月分享會報名日報｜${hongKongDate()}｜新增 ${fresh.length} 人`, text);
  if (process.env.RESEND_API_KEY && !notice.sent) {
    return NextResponse.json({ error: "Failed to send webinar digest" }, { status: 500 });
  }
  return NextResponse.json({ sent: notice.sent, fresh: fresh.length, total: signups.length });
}
