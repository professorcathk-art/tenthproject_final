import { ChevronDown, Megaphone, Receipt, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export const SKOOL_URL = "https://www.skool.com/second-life-lab-6495/about";

const HIGHLIGHTS = [
  "📅 含 12 月 19 日最新 Live Zoom Workshop",
  "🎬 即時解鎖過往 9 堂專題課 + 8 場 Q&A 回放",
  "💬 Skool 實戰社群交流與每月直播答疑",
] as const;

const DEMOS = [
  {
    icon: Megaphone,
    title: "社交媒體與廣告自動化",
    body: "自動生成貼文與廣告文案、排程發佈並追蹤互動數據，維持穩定品牌曝光。",
  },
  {
    icon: Users,
    title: "自動發掘與篩選潛在客戶",
    body: "主動蒐集精準受眾線索、自動分類客戶意向並觸發初步跟進流程。",
  },
  {
    icon: Receipt,
    title: "日常帳務與單據自動紀錄",
    body: "自動解析收據與交易明細、分類入帳並生成清晰財務報表，告別繁瑣人手對數。",
  },
] as const;

const LOCKED_LESSONS = [
  {
    label: "第 1 課",
    title: "需求挖掘 + 產品設計",
    body: "明確目標受眾痛點和商業邏輯",
  },
  {
    label: "第 2 課",
    title: "MVP 構建 - Humanizer 及用戶體系",
    body: "一個基於 Supabase 的用戶管理系統 + LLM Wrapper",
  },
  {
    label: "第 3 課",
    title: "產品擴展 - 構建完整 Stealth Writer",
    body: "功能完整的 Stealth Writer MVP",
  },
  {
    label: "第 4 課",
    title: "商業化閉環 - 支付與數據觀測",
    body: "完整可用且可線上收款的 LLM 產品原型",
  },
] as const;

const LESSONS = [
  {
    label: "Lesson 5",
    title: "如何用 Coze 知識庫建立你的 SaaS 產品",
    body: "深度掌握 RAG 私有知識庫技術與商業應用（4 小時實戰錄影）",
  },
  {
    label: "Lesson 6",
    title: "Mobile APP Vibe Coding 實戰 Workshop",
    body: "從零動手打造可運行的 Expense Tracking 記帳 App（2 小時實戰錄影）",
  },
  {
    label: "Lesson 7",
    title: "平台網站 Vibe Coding 實戰 Workshop",
    body: "全流程實戰開發具備完整功能的線上買賣平台（2 小時實戰錄影）",
  },
  {
    label: "Lesson 8",
    title: "投資分析網站 Vibe Coding 實戰 Workshop",
    body: "親手建立追蹤投資組合（Portfolio）表現的數據分析網站（2 小時實戰錄影）",
  },
  {
    label: "Lesson 9",
    title: "高效 Vibe Coding 開發 Mobile App Workshop",
    body: "快速構建並部署實用型食譜管理 App（1.5 小時實戰錄影）",
  },
  {
    label: "Lesson 10",
    title: "OpenClaw 龍蝦 Agent 實戰教學",
    body: "從環境安裝到自定義訓練 OpenClaw 自動化智能體（4 小時深度錄影）",
  },
  {
    label: "Lesson 11",
    title: "Tencent Workbuddy AI Agent 實戰 Workshop",
    body: "實戰應用騰訊企業級 AI Agent 提升辦公與業務效率（2 小時實戰錄影）",
  },
  {
    label: "Lesson 12",
    title: "Grok AI Agent 實戰 Workshop",
    body: "探索 Grok Bot 在資訊檢索與多步驟業務流程中的實戰應用（1.5 小時實戰錄影）",
  },
  {
    label: "Lesson 13",
    title: "最新 AI Agent 專題進階實戰 Workshop",
    body: "持續更新前沿 AI Agent 與 Vibe Coding 企業自動化實戰錄影",
  },
] as const;

const INCLUDED = [
  "免費參與 12 月 19 日《AI Agent 自動化小企業流程》Live Zoom Workshop",
  "完整重溫過往全部專題 Workshop（Lesson 5 – 13，總計逾 20 小時實戰內容）",
  "完整重溫過往 8 場導師 Live Q&A 答疑錄影",
  "參與每月最新主題 Live Workshop 與線上 Q&A 交流",
  "加入 Tenth Project 專屬 Skool 實戰社群與資源庫",
  "彈性月費制，無長期合約捆綁，可於 Skool 後台隨時取消",
] as const;

const FAQS = [
  {
    q: "沒有編程背景適合嗎？",
    a: "完全適合。我們的課程與 Workshop 專為非技術背景創業者及一人公司設計，全程透過自然語言（Vibe Coding）與視覺化工作流操作，無需手寫傳統程式碼。",
  },
  {
    q: "12 月 19 日無法準時出席怎麼辦？",
    a: "無需擔心！所有 Live Workshop 均會完整錄影，並於課後上傳至 Skool 社群影片庫，你可以隨時按自己的時間重溫。",
  },
  {
    q: "如何取消訂閱？",
    a: "沒有任何綁約限制。你可以隨時在 Skool 個人帳號的「Memberships」設定中一鍵取消續訂，取消後在當期帳單結束前仍可繼續使用所有權限。",
  },
  {
    q: "加入後如何觀看回放？",
    a: "於 Skool 完成加入後，點擊社群頂部的「Classroom」分頁，即可立即觀看所有已收錄的專題 Workshop 與 Live Q&A 完整錄影。",
  },
] as const;

function SkoolLink({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a href={SKOOL_URL} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

const primaryCta =
  "inline-flex h-12 w-full items-center justify-center rounded-full bg-white px-5 text-center text-sm font-semibold text-slate-950 shadow-[0_16px_36px_-14px_rgba(15,23,42,0.75)] hover:bg-amber-100 sm:text-base dark:bg-amber-300 dark:text-slate-950 dark:hover:bg-amber-200";

export function MembershipOffer() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[720px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(15,23,42,0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)]" />
        <div className="absolute top-0 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-indigo-400/25 blur-3xl" />
        <div className="absolute top-24 right-[8%] h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="inline-flex max-w-full rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5 text-sm font-semibold text-balance text-amber-950 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
              🔥 限時創始月費優惠 · 原價 US$299/月 → 現僅 US$59/月
            </p>
            <h1 className="mt-4 text-[1.65rem] font-semibold leading-[1.18] tracking-[-0.035em] text-balance text-slate-950 sm:text-4xl lg:text-[2.55rem] dark:text-white">
              Tenth Project{" "}
              <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
                AI Agent × Vibe Coding
              </span>{" "}
              月費社群會員
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              加入 Tenth Project 專屬 Skool 實戰社群，成為月費會員即可享有每月最新 AI 實戰 Live Workshop、線上 Q&A 導師答疑，並即時解鎖過往全部專題課程與直播錄影庫——不用單次逐堂購買，一會籍全包。
            </p>
            <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-slate-950 px-5 py-6 text-white shadow-[0_24px_70px_-36px_rgba(15,23,42,0.8)] sm:px-6 sm:py-7 lg:col-span-5 dark:border-slate-700">
            <p className="inline-flex max-w-full rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-sm font-semibold text-amber-100">
              🔥 限時創始會員價 · 隨時可取消
            </p>
            <h2 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-balance sm:text-xl">
              Tenth Project · AI Agent × Vibe Coding 月費會員
            </h2>
            <p className="mt-4 text-sm text-slate-400 line-through">原價 US$299 / 月</p>
            <p className="mt-1 flex items-end gap-2">
              <span className="text-5xl font-semibold tracking-[-0.04em]">US$59</span>
              <span className="mb-1.5 text-lg text-slate-300">/ 月</span>
            </p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-200">
              {INCLUDED.map((item) => (
                <li key={item}>✅ {item}</li>
              ))}
            </ul>
            <SkoolLink className={cn(primaryCta, "mt-6")}>前往 Skool 立即加入（US$59 / 月）↗</SkoolLink>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              點擊將跳轉至 Skool 官方社群完成訂閱，開通後立即解鎖全部課程與直播連結。
            </p>
          </aside>
        </section>

        <section id="upcoming-workshop" className="mt-16 scroll-mt-24">
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">本月會員專屬直播 · 加入社群即可免費參與</p>
          <div className="mt-4 overflow-hidden rounded-3xl border border-indigo-200/80 bg-white shadow-[0_24px_60px_-36px_rgba(79,70,229,0.45)] dark:border-indigo-900/60 dark:bg-slate-950">
            <div className="border-b border-slate-200/80 bg-gradient-to-r from-indigo-50/80 via-white to-emerald-50/50 px-5 py-6 sm:px-8 sm:py-8 dark:border-slate-800 dark:from-indigo-950/40 dark:via-slate-950 dark:to-emerald-950/20">
              <p className="inline-flex max-w-full rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-sm font-semibold text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/50 dark:text-rose-100">
                🔴 12 月份 Live Zoom Workshop · 12 月 19 日（週六）上午 10:00 HKT
              </p>
              <h2 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-balance text-slate-950 sm:text-3xl dark:text-white">
                AI Agent 自動化小企業流程 Live Zoom Workshop
              </h2>
              <p className="mt-3 max-w-3xl text-[15px] leading-7 text-slate-600 dark:text-slate-300">
                作為 12 月份的社群月度實戰直播，我們將以一間真實營運的小企業為例，現場搭建一套完整的「一人公司（OPC）AI Agent 團隊」工作流，示範如何用 DeepSeek Bot（DS Bot）自動化處理日常營運：
              </p>
            </div>
            <div className="grid gap-4 p-5 sm:p-8 md:grid-cols-3">
              {DEMOS.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm dark:bg-slate-950 dark:text-indigo-300">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
                  </article>
                );
              })}
            </div>
            <div className="flex flex-col gap-4 border-t border-slate-200/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 dark:border-slate-800">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                💡 所有月費會員無需額外付費，即可參與 12 月 19 日 Zoom 直播互動；課後亦可於 Skool 隨時重溫完整錄影。
              </p>
              <SkoolLink className="inline-flex h-12 w-full shrink-0 items-center justify-center rounded-full bg-slate-950 px-5 text-center text-sm font-semibold text-white hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200">
                加入會員鎖定席位 →
              </SkoolLink>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-300">加入即刻解鎖完整影片庫</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.03em] text-balance text-slate-950 sm:text-3xl dark:text-white">
            除了每月最新直播，立即解鎖過往全部專題課程（Lesson 5 – 13）及 8 場 Q&A 回放
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            成為月費會員後，登入 Skool「Classroom」即可隨時點播重溫以下所有實戰錄影（廣東話授課）：
          </p>
          <p className="mt-8 text-sm font-medium text-slate-400 dark:text-slate-500">第 1 – 4 課只供年費或 Lifetime 會員，月費社群不包括。</p>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {LOCKED_LESSONS.map((lesson) => (
              <article
                key={lesson.label}
                aria-disabled="true"
                className="flex h-full flex-col rounded-2xl border border-dashed border-slate-200 bg-slate-100/80 p-5 text-slate-400 dark:border-slate-800 dark:bg-slate-900/40 dark:text-slate-500"
              >
                <p className="text-xs font-semibold tracking-wide">{lesson.label}</p>
                <h3 className="mt-2 text-base font-semibold">{lesson.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{lesson.body}</p>
                <p className="mt-4 text-xs font-semibold">僅限年費或 Lifetime 會員</p>
              </article>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson) => (
              <article key={lesson.label} className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-xs font-semibold tracking-wide text-indigo-600 dark:text-indigo-300">{lesson.label}</p>
                <h3 className="mt-2 text-base font-semibold text-slate-950 dark:text-white">{lesson.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{lesson.body}</p>
              </article>
            ))}
          </div>
          <article className="mt-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5 sm:p-6 dark:border-indigo-900/60 dark:bg-indigo-950/30">
            <p className="inline-flex rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white">額外收錄</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">過往 8 場 Live Q&A 導師答疑直播完整回放</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              涵蓋真實專案卡點排錯、AI 工具選型對比、一人公司獲客與變現實戰問答，隨時按需重溫。
            </p>
          </article>
        </section>

        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-3xl dark:text-white">常見問題</h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white px-5 sm:px-6 dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-1">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 text-left text-base font-semibold text-slate-950 marker:content-none dark:text-white [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown className="mt-0.5 size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="pb-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-950 px-5 py-8 text-center text-white sm:px-8 dark:border-slate-700">
            <SkoolLink className={cn(primaryCta, "sm:w-auto sm:px-8")}>立即加入 Tenth Project 月費社群（US$59 / 月）↗</SkoolLink>
          </div>
        </section>
      </div>
    </div>
  );
}
