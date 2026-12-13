import { Bot, CalendarDays, Check, ChevronDown, Library, Megaphone, Receipt, Users } from "lucide-react";
import { SkoolCheckoutLink } from "@/components/analytics/skool-checkout-link";
import { cn } from "@/lib/utils";

const PILLARS = [
  {
    icon: Bot,
    title: "實戰自動化方案",
    body: "把社交媒體獲客、客戶跟進與日常帳務交給 AI Agent 團隊",
  },
  {
    icon: CalendarDays,
    title: "每月 Live Workshop",
    body: "緊貼最新 AI 工具演進，手把手帶你從零搭建可落地工作流",
  },
  {
    icon: Library,
    title: "完整影片庫 + 社群支援",
    body: "即時重溫過往 9 堂專題課與 8 場 Q&A，隨時於 Skool 提問交流",
  },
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
  "免費參與 12 月 19 日《AI Agent 自動化小企業流程》Live Workshop",
  "即時解鎖過往全部專題課程（Lesson 5 – 13，逾 20 小時錄影）",
  "即時解鎖過往 8 場導師 Live Q&A 答疑完整回放",
  "參與每月最新主題 Live Workshop 與線上交流",
  "加入專屬 Skool 實戰社群與工作流資源庫",
  "無綁約限制，可於 Skool 後台隨時一鍵取消",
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

const orangeCta =
  "inline-flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-5 text-center text-sm font-bold text-white shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-amber-600 sm:text-base";

export function MembershipOffer() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-orange-50/80 via-amber-50/30 to-white dark:from-slate-950 dark:via-slate-950 dark:to-slate-950">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[680px]">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(154,52,18,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute top-0 left-1/2 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-orange-300/30 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="min-w-0 lg:col-span-7">
            <p className="inline-flex max-w-full rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-sm font-semibold text-balance text-orange-700">
              🔥 限時體驗優惠 · 原價 US$299/月 → 現僅 US$59/月
            </p>
            <h1 className="mt-4 max-w-full text-[1.85rem] font-semibold leading-[1.15] tracking-[-0.035em] text-balance text-slate-950 sm:text-4xl xl:text-5xl dark:text-white">
              Tenth Project
              <span className="mt-1 block">
                <span className="bg-gradient-to-r from-orange-600 via-amber-600 to-orange-500 bg-clip-text text-transparent">
                  AI Agent × Vibe Coding
                </span>
                <span> 月費社群</span>
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              無需編程背景，學會用 AI Agent 自動化處理日常業務、用 Vibe Coding 快速打造專屬工具。加入 Skool 實戰社群，一會籍解鎖每月直播工作坊、導師答疑與逾 20 小時實戰課程庫。
            </p>
            <ul className="mt-6 space-y-3">
              {PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex gap-3">
                    <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-600">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-950 dark:text-white">{item.title}</span>
                      <span className="mt-0.5 block text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="rounded-2xl border border-slate-800 bg-slate-950 px-5 py-6 text-white shadow-2xl sm:px-6 sm:py-7 lg:col-span-5">
            <p className="inline-flex max-w-full rounded-full border border-orange-400/40 bg-orange-500/15 px-3 py-1 text-sm font-semibold text-orange-200">
              🔥 體驗會員價 · 隨時可取消
            </p>
            <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em]">Tenth Project 月費社群會員</h2>
            <p className="mt-4 text-sm text-slate-400 line-through">原價 US$299/月</p>
            <p className="mt-1 flex items-end gap-2">
              <span className="text-5xl font-bold tracking-[-0.04em] text-orange-400">US$59</span>
              <span className="mb-1.5 text-lg text-slate-300">/ 月</span>
            </p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-slate-200">
              {INCLUDED.map((item) => (
                <li key={item} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-orange-400" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <SkoolCheckoutLink className={cn(orangeCta, "mt-6")}>前往 Skool 立即加入（US$59 / 月）↗</SkoolCheckoutLink>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              點擊將跳轉至 Skool 官方社群完成訂閱，開通後立即可看全部內容。
            </p>
          </aside>
        </section>

        <section id="upcoming-workshop" className="mt-16 scroll-mt-24">
          <p className="text-sm font-semibold text-orange-600">本月會員專屬直播 · 加入社群即可免費參與</p>
          <div className="mt-4 overflow-hidden rounded-3xl border border-orange-200/80 bg-white shadow-[0_24px_60px_-36px_rgba(234,88,12,0.35)] dark:border-orange-900/50 dark:bg-slate-950">
            <div className="border-b border-slate-200/80 bg-gradient-to-r from-orange-50 via-white to-amber-50/60 px-5 py-6 sm:px-8 sm:py-8 dark:border-slate-800 dark:from-orange-950/30 dark:via-slate-950 dark:to-amber-950/20">
              <p className="inline-flex max-w-full rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-700">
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
                  <article key={item.title} className="rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/40">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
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
              <SkoolCheckoutLink className={cn(orangeCta, "shrink-0 sm:w-auto")}>加入會員鎖定席位 →</SkoolCheckoutLink>
            </div>
          </div>
        </section>

        <section className="mt-16">
          <p className="text-sm font-semibold text-orange-600">加入即刻解鎖完整影片庫</p>
          <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-[-0.03em] text-balance text-slate-950 sm:text-3xl dark:text-white">
            除了每月最新直播，立即解鎖過往全部專題課程（Lesson 5 – 13）及 8 場 Q&A 回放
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            成為月費會員後，登入 Skool「Classroom」即可隨時點播重溫以下所有實戰錄影（廣東話授課）：
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LESSONS.map((lesson) => (
              <article key={lesson.label} className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-5 dark:border-slate-800 dark:bg-slate-950">
                <p className="inline-flex w-fit rounded-full border border-orange-200 bg-orange-50 px-2.5 py-1 text-xs font-semibold text-orange-700">
                  {lesson.label}
                </p>
                <h3 className="mt-3 text-base font-semibold text-slate-950 dark:text-white">{lesson.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{lesson.body}</p>
              </article>
            ))}
          </div>
          <article className="mt-4 rounded-2xl border border-orange-200 bg-orange-50/70 p-5 sm:p-6">
            <p className="inline-flex rounded-full bg-orange-600 px-2.5 py-1 text-xs font-semibold text-white">額外收錄</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-950 dark:text-white">過往 8 場 Live Q&A 導師答疑直播完整回放</h3>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              涵蓋真實專案卡點排錯、AI 工具選型對比、一人公司獲客與變現實戰問答，隨時按需重溫。
            </p>
          </article>
          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            註：Lesson 1 – 4 為年費及 Lifetime 會員專屬基礎課；月費會員可完整觀看以上 Lesson 5 – 13 全部進階專題及每月新增直播。
          </p>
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
          <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-950 px-5 py-8 text-center text-white sm:px-8">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-balance">準備好用 AI Agent 升級你的工作與業務流程？</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
              立即以體驗優惠價 US$59/月 加入 Tenth Project Skool 社群，鎖定 12 月 19 日直播席位並解鎖全部重溫課程。
            </p>
            <SkoolCheckoutLink className={cn(orangeCta, "mt-6 sm:w-auto sm:px-8")}>
              立即加入 Tenth Project 月費社群（US$59 / 月）↗
            </SkoolCheckoutLink>
          </div>
        </section>
      </div>
    </div>
  );
}
