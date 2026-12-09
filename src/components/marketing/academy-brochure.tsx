"use client";

import { CreditCard, Repeat, Rocket, Store } from "lucide-react";
import { JoinLifetimeButton } from "@/components/membership/join-lifetime-button";
import { MembershipSyllabus } from "@/components/membership/membership-syllabus";
import { cn } from "@/lib/utils";

const STACK = ["Cursor", "Vercel", "OpenAI/Deepseek API", "Supabase", "Stripe", "Figma", "MCP", "RAG", "Flutter"];

const BUILD_STEPS = [
  { name: "Cursor", note: "用 Prompt 寫出第一版" },
  { name: "MCP", note: "把路線圖同步回專案" },
  { name: "Supabase", note: "接上用戶與資料" },
  { name: "Stripe", note: "打開收款閉環" },
];

const OUTCOMES = [
  {
    icon: Rocket,
    index: "01",
    title: "獨立交付完整 AI 工具",
    body: "從需求洞察到產品發佈，全程實戰復刻如 StealthWriter 等高頻需求的 AI SaaS 產品，含完整用戶體系與線上支付。",
  },
  {
    icon: Store,
    index: "02",
    title: "具備商業營運能力的線上產品",
    body: "在雙導師帶領下完成真實產品上線，具備收取訂閱費與點數付費機制。",
  },
  {
    icon: CreditCard,
    index: "03",
    title: "完整端到端變現閉環",
    body: "掌握從免費體驗（Freemium）到付費轉化（Stripe Integration）的產品設計架構。",
  },
  {
    icon: Repeat,
    index: "04",
    title: "可重複套用的敏捷開發 SOP",
    body: "建立語言無關的編程思維與 Prompt 驅動開發流程，為日後獨立開發第二、第三個 AI 產品奠定堅實基礎。",
  },
];

function Section({ title, children, className }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <section
      className={cn(
        "mb-6 rounded-2xl border border-slate-200/90 bg-white/90 p-6 shadow-[0_18px_50px_-36px_rgba(15,23,42,0.45)] backdrop-blur-sm sm:p-8 dark:border-slate-800 dark:bg-slate-950/90",
        className,
      )}
    >
      <h2 className="mb-6 border-b border-slate-200/80 pb-3 text-xl font-semibold tracking-[-0.02em] dark:border-slate-800">
        {title}
      </h2>
      {children}
    </section>
  );
}

function InnerCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-5 last:mb-0 dark:border-slate-800 dark:bg-slate-900/40">
      {children}
    </div>
  );
}

const TESTIMONIALS = [
  {
    name: "Eugene",
    role: "AI Startup 創辦人，估值超 500 萬美元",
    quote:
      "The clearest starting point if you want to ship SaaS without fighting syntax. You learn to scope small and iterate fast, and you can be building within two hours.",
  },
  {
    name: "Cody",
    role: "外貿企業負責人，年營收過千萬港元",
    quote:
      "It shows what happens under the hood: how a model calls a tool, keeps state, and recovers from errors. Clear structure, real depth, and a project you can show.",
  },
  {
    name: "Mike",
    role: "Secured a job offer from J.P. Morgan",
    quote:
      "Built for non-coders who want Monday-morning time back, not more theory. Automate admin work, summarize long documents safely, and keep company data secure.",
  },
];

const FORMAT = [
  "學生在付款後的24小時內，將會被加入 Skool 社群，並可即時瀏覽所有 On-Demand 影片及教學內容。(廣東話教學)",
  "建議同學在 Q&A 與 Live Session 前先完成所有影片教學，以便更有效參與討論。",
  "Q&A 及 Live Session 均以 Zoom 進行，報名後將透過電郵發送 Zoom 連結。",
  "若未能即時參加 Zoom Live，可在稍後於 Skool 平台上重溫錄影內容。",
  "所有教學材料均可終身存取，讓你隨時重溫學習內容。",
];

function WorkflowPreview() {
  return (
    <aside className="course-rise relative hidden overflow-hidden rounded-3xl border border-white/80 bg-white/80 p-5 shadow-[0_28px_70px_-36px_rgba(79,70,229,0.55)] ring-1 ring-indigo-100 backdrop-blur-xl lg:block dark:border-slate-800 dark:bg-slate-950/80 dark:ring-slate-800" style={{ animationDelay: "120ms" }}>
      <div className="mb-4 flex items-center justify-between text-xs font-medium text-slate-500">
        <span>AI agent workflow</span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
          live build
        </span>
      </div>
      <ol className="space-y-2.5">
        {BUILD_STEPS.map((step, index) => (
          <li
            key={step.name}
            className="course-rise flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-3 py-3 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            style={{ animationDelay: `${180 + index * 80}ms` }}
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-slate-950 text-xs font-semibold text-white dark:bg-indigo-400 dark:text-slate-950">
              {index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">{step.name}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{step.note}</p>
            </div>
          </li>
        ))}
      </ol>
    </aside>
  );
}

export function AcademyBrochure() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[760px]">
        <div className="absolute left-1/2 top-[-220px] h-[520px] w-[min(880px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.28),rgba(139,92,246,0.14)_38%,transparent_70%)] blur-2xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(15,23,42,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.16)_1px,transparent_1px)]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <header className="mb-14 grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <div>
          <p className="course-rise inline-flex max-w-full flex-wrap rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5 text-sm font-semibold text-amber-950 shadow-sm dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100">
            🔥 限時 Lifetime 終身會員優惠 · Tenth Project Club 會員
          </p>
          <h1
            className="course-rise mt-5 text-[1.7rem] font-semibold leading-[1.18] tracking-[-0.035em] text-balance text-slate-950 sm:text-4xl lg:text-[2.7rem] dark:text-white"
            style={{ animationDelay: "60ms" }}
          >
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">
              Vibe Coding 與 AI Agent
            </span>{" "}
            從零到工具創作高手 MasterClass
          </h1>
          <p className="course-rise mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300" style={{ animationDelay: "120ms" }}>
            一次加入，永久享用所有核心主修課、高階實戰 Workshop、AI 專案規劃工具與導師社群支援。
          </p>
          <div className="course-rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "180ms" }}>
            <JoinLifetimeButton size="lg" />
            <a
              href="#outline"
              className="inline-flex h-14 w-full items-center justify-center rounded-full border border-slate-200 bg-white/80 px-8 text-base font-semibold text-slate-900 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white sm:w-auto dark:border-slate-700 dark:bg-slate-900/70 dark:text-white dark:hover:border-indigo-400"
            >
              查看課程大綱
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">前阿里技術專家 Felix Zhu 親授 · 實戰專案導向</p>
        </div>
        <WorkflowPreview />
      </header>

      <Section title="🎯 核心理念" className="course-rise">
        <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
          採納「項目導向學習（PBL）」機制，由<strong className="font-semibold text-slate-950 dark:text-white">前阿里技術專家 Felix Zhu</strong>帶領，結合現代 AI 開發工具鏈（Cursor、Vercel、OpenAI/Deepseek API、Supabase、Stripe、Figma、MCP、RAG、Flutter 等）。我們不講空洞理論，專注於帶領會員在實戰中從 0 到 1 獨立開發並上線具備完整商業變現能力的海外級 AI 工具產品。
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {STACK.map((item) => (
            <span
              key={item}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-200"
            >
              {item}
            </span>
          ))}
        </div>
      </Section>

      <Section title="學習成果保證" className="course-rise">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {OUTCOMES.map((item) => (
            <article
              key={item.index}
              className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white hover:shadow-[0_18px_40px_-28px_rgba(79,70,229,0.45)] dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-indigo-500 dark:hover:bg-slate-900"
            >
              <div className="mb-3 flex items-start gap-3">
                <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200 dark:bg-slate-950 dark:text-indigo-300 dark:ring-slate-700">
                  <item.icon className="size-4" aria-hidden />
                </span>
                <h3 className="text-base font-semibold leading-snug text-slate-950 dark:text-white">
                  <span className="mr-1.5 text-indigo-600 dark:text-indigo-300">{item.index}</span>
                  {item.title}
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="🎁 成品：您將獲得什麼？">
        <InnerCard>
          <h3 className="mb-3 font-semibold">1. 一個具備完整商業能力的線上 AI 產品</h3>
          <ul className="space-y-2 text-[15px] text-slate-600 dark:text-slate-300">
            <li>✅ <strong className="text-slate-900 dark:text-white">線上收款能力：</strong>已完成 Stripe 支付與 Webhook 訂閱計費串接。</li>
            <li>✅ <strong className="text-slate-900 dark:text-white">作品集展示與營運：</strong>具備完整的用戶註冊、登入與資料庫認證架構。</li>
            <li>✅ <strong className="text-slate-900 dark:text-white">100% 程式碼自主權：</strong>擁有完整源碼與部署權限，可隨時自主迭代與擴充功能。</li>
          </ul>
        </InnerCard>
        <InnerCard>
          <h3 className="mb-3 font-semibold">2. 一套可持續複刻的 AI 開發方法論</h3>
          <ul className="space-y-2 text-[15px] text-slate-600 dark:text-slate-300">
            <li>🔍 <strong className="text-slate-900 dark:text-white">商業需求驗證框架：</strong>精準找到市場切入點與 MVP 功能範疇。</li>
            <li>💻 <strong className="text-slate-900 dark:text-white">Prompt 驅動開發 SOP：</strong>靈活運用 Cursor 與 Master Prompt 進行敏捷開發。</li>
            <li>💳 <strong className="text-slate-900 dark:text-white">自動化變現部署流程：</strong>掌握資料庫、API 與支付網關的實戰整合。</li>
          </ul>
        </InnerCard>
      </Section>

      <Section title="📚 課程內容與導師背景">
        <InnerCard>
          <h3 className="mb-2 font-semibold">🎯 課程如何設計</h3>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            基於<strong className="text-slate-900 dark:text-white">項目導向學習（PBL）</strong>
            優勢設計，確保您不只是學習理論，而是真正能夠
            <strong className="text-slate-900 dark:text-white">在 21 天內完成一個可收款的完整產品</strong>。
          </p>
        </InnerCard>
        <InnerCard>
          <h3 className="mb-2 font-semibold">👨‍💼 導師背景：Felix Zhu</h3>
          <p className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            知名學府計算機科學學士 + 阿里巴巴集團技術專家 + 10年程序員經驗。朱Sir 不是純講師，而是真正在企業規模系統開發中實踐過的工程師。他將自己在大型互聯網平台的架構設計經驗，轉化為適合初學者的教學方法。
          </p>
        </InnerCard>
      </Section>

      <MembershipSyllabus />

      <Section title="課程形式">
        <ol className="space-y-5">
          {FORMAT.map((item, index) => (
            <li key={item} className="text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">{index + 1}. </strong>
              {item}
            </li>
          ))}
        </ol>
      </Section>

      <Section title="教學團隊">
        <div className="mb-4 rounded-xl border border-slate-200/80 bg-slate-950 p-6 text-slate-200">
          <h3 className="text-lg font-semibold text-white">導師：朱Sir</h3>
          <h4 className="mt-5 mb-2 font-semibold text-slate-300">🎓 核心背景</h4>
          <p className="text-[15px] leading-relaxed text-slate-300">
            華南理工大學計算機科學學士 + 阿里巴巴集團技術專家 + 10年一線程序員經驗，2018年全面轉入編程教育領域，將企業級開發經驗轉化為突破性教學方法。
          </p>
          <h4 className="mt-5 mb-2 font-semibold text-slate-300">💼 專業實力</h4>
          <ul className="space-y-2 text-[15px] text-slate-300">
            <li>✓ 阿里巴巴集團技術專家（2011.9-2015.6）- 大型互聯網平台架構設計</li>
            <li>✓ 10年職業程序員（2007.7-2017.7）- 完整技術成長路徑，從初級到資深專家</li>
            <li>✓ 7年編程教育專家（2018.5-至今）- 課程研發與教學實踐並重</li>
          </ul>
          <h4 className="mt-5 mb-2 font-semibold text-slate-300">📋 權威認證</h4>
          <ul className="space-y-2 text-[15px] text-slate-300">
            <li>✓ 初中信息技術教師資格證</li>
            <li>✓ CCF PTA 證書（C++）</li>
            <li>✓ 雙重教學資質保障</li>
          </ul>
          <h4 className="mt-5 mb-2 font-semibold text-slate-300">🎯 教學特色</h4>
          <p className="mb-2 text-[15px] text-slate-300">
            <strong className="text-white">核心理念：語言無關的編程思維</strong>
          </p>
          <p className="mb-4 text-[15px] text-slate-300">
            摒棄傳統「教語法」模式，專注培養基本概念理解與邏輯結構掌握，讓學生具備可遷移的編程能力。
          </p>
          <p className="mb-2 text-[15px] text-slate-300">
            <strong className="text-white">🚀 項目導向學習（PBL）</strong>
          </p>
          <ul className="space-y-2 text-[15px] text-slate-300">
            <li>✓ 真實項目驅動學習，學生在解決實際問題中掌握技能</li>
            <li>✓ 培養主動學習與獨立思考能力</li>
            <li>✓ 為合適學生提供信息學競賽（OI）進階培訓</li>
          </ul>
          <h4 className="mt-5 mb-2 font-semibold text-slate-300">🏆 近期成果</h4>
          <ul className="space-y-2 text-[15px] text-slate-300">
            <li>✓ 微信小程序教育平台 - 外聘培訓師 + 官方課程研發，結合最新技術趨勢</li>
            <li>✓ 騰訊 mini 鵝營地導師 - 青少年編程夏令營，遊戲化教學激發學習熱情</li>
          </ul>
          <div className="mt-5 rounded-lg bg-white/10 px-4 py-3 text-[14px] text-slate-200">
            <strong className="text-white">✅ 教學成效：</strong>
            將阿里巴巴企業實戰經驗融入課程設計，培養學生具備獨立分析問題與設計解決方案的核心能力，多名學生在競賽與實際項目中取得優異成果。
          </div>
        </div>
        <div className="rounded-xl border border-slate-200/80 bg-slate-950 p-6 text-slate-200">
          <h3 className="text-lg font-semibold text-white">班長：Chris Lau</h3>
          <ul className="mt-4 space-y-2 text-[15px] text-slate-300">
            <li>✓ 前投資銀行副董事級專業人士</li>
            <li>✓ Imperial College London 量化金融碩士</li>
            <li>✓ 豐富的數位創業與項目管理經驗</li>
            <li>✓ 曾與頂級企業合作：</li>
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Alibaba", "JP Morgan", "Goldman Sachs", "UBS", "Morgan Stanley"].map((name) => (
              <span key={name} className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-slate-200">
                {name}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-950 px-6 py-10 text-center text-white dark:border-slate-800">
        <p className="text-xl font-semibold">立即加入 Lifetime 會員</p>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
          一次加入，永久享用所有核心主修課、高階實戰 Workshop、AI 專案規劃工具與導師社群支援。
        </p>
        <div className="mt-6 flex justify-center">
          <JoinLifetimeButton variant="dark" size="lg">
            立即加入 Lifetime 會員
          </JoinLifetimeButton>
        </div>
      </section>

      <section className="course-rise mt-14">
        <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">會員的話</h2>
        <div className="mt-6 grid items-stretch gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.name}
              className="flex h-full flex-col rounded-2xl border border-indigo-100 bg-white p-6 shadow-[0_20px_46px_-32px_rgba(79,70,229,0.55)] ring-1 ring-slate-200/80 dark:border-slate-700 dark:bg-slate-950 dark:ring-slate-800"
            >
              <span className="text-4xl leading-none font-serif text-indigo-400" aria-hidden>
                “
              </span>
              <blockquote className="mt-3 flex-1 text-[15px] leading-7 text-slate-800 dark:text-slate-100">{item.quote}</blockquote>
              <figcaption className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
                <p className="font-semibold text-slate-950 dark:text-white">{item.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
}
