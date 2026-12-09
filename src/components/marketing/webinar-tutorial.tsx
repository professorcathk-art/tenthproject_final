"use client";

import { useEffect, useState } from "react";

const PROMPT = `請使用現有專案技術棧，建立一個現代、簡潔、響應式的繁體中文退休資金計算網站。
主標題：「你的積蓄在香港可以維持多久？」
提供可調整的數字輸入欄位：
- 初始資金：預設 HK$10,000,000
- 每月開支：預設 HK$30,000
- 每年通脹率：預設 5%
- 每年利息回報：預設 2%
加入「開始計算」按鈕。點擊後，以逐月方式計算：資金每月先按等效月利率增值，再扣除當月開支；每月開支按等效月通脹率增加，直至資金耗盡。
結果清楚顯示：
「你的退休資金預計可維持 X 年 X 個月」
並顯示資金耗盡時的預計日期及簡短假設說明。
要求：
- 港幣格式及千位分隔符
- 輸入驗證，不接受負數或空值
- 手機及桌面版均易用
- 現代金融科技風格，使用卡片、柔和漸層、清晰字體及適量動畫
- 純前端運算，不需要後端
- 程式碼結構清晰，可直接執行`;

const STEPS = [
  {
    index: "01",
    title: "下載 AI 編程工具 Cursor（完全免費）",
    description:
      "若你手邊正好有電腦，歡迎即時跟著操作！前往 cursor.com 下載並免費註冊登入即可開始使用（純屬教學工具推薦，絕無任何轉介分潤）。若你平日習慣使用 ChatGPT、Gemini 或 Perplexity 等其他 AI 工具，亦完全適用。倘若現場環境不便操作，亦可於 Webinar 結束後再依照本頁步驟逐步練習。",
  },
  {
    index: "02",
    title: "建立空白資料夾並開啟 AI 對話視窗",
    description:
      "在電腦桌面建立一個全新的空白資料夾（例如命名為 retirement-calc），使用 Cursor 開啟該資料夾，接著按下快捷鍵 Cmd + I（Mac）或 Ctrl + I（Windows）喚出 AI 對話視窗。",
  },
  {
    index: "03",
    title: "一鍵複製下方指令（Prompt），交由 AI 生成網站",
    description:
      "直接點擊下方「一鍵複製 Prompt」按鈕，貼上至 Cursor 對話視窗並發送，靜候約 30 秒，你親手打造的第一個 Vibe Coding 退休資金計算機便會自動誕生！",
  },
];

export function WebinarTutorial() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(PROMPT);
    } catch {
      const area = document.createElement("textarea");
      area.value = PROMPT;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-slate-950 dark:bg-slate-950 dark:text-white">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[640px]">
        <div className="absolute left-1/2 top-[-160px] h-[380px] w-[min(760px,100%)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),rgba(59,130,246,0.08)_42%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(15,23,42,0.16)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.14)_1px,transparent_1px)]" />
      </div>

      <header className="relative mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <a href="/" className="text-sm font-semibold tracking-[-0.02em]">
          Tenth Project
        </a>
        <span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
          Webinar 專屬實戰練習
        </span>
      </header>

      <main className="relative mx-auto max-w-3xl px-4 pb-20 sm:px-6">
        <section className="course-rise pt-8 text-center sm:pt-14">
          <p className="inline-flex max-w-full flex-wrap justify-center rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-sm font-semibold text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-100">
            🎯 Webinar 課堂實戰練習 · Vibe Coding 初體驗
          </p>
          <h1 className="mx-auto mt-6 max-w-2xl text-[1.75rem] leading-[1.25] font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-blue-600 bg-clip-text text-transparent">1,000 萬港幣</span>
            ，在香港究竟可以維持多久？
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            你是不想過奢華的生活，還是根本不敢去想？本次練習不談艱深理論，我們直接運用 AI 親手打造專屬你的「退休資金計算機」，以真實數據推算理想生活所需的財務底氣。
          </p>
        </section>

        <section className="course-rise mt-10 rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50 to-indigo-50/70 p-5 text-left shadow-[0_18px_40px_-32px_rgba(79,70,229,0.45)] sm:p-6 dark:border-amber-900/50 dark:from-amber-950/30 dark:to-indigo-950/20">
          <h2 className="text-lg font-semibold">💡 財務情境假設</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-[15px] dark:text-slate-200">
            這其實是一道非常現實的財務數學題：假設你目前擁有 HK$10,000,000 積蓄，每月維持簡樸生活，僅花費 HK$30,000；同時設定每年通脹率為 5%、銀行定期或穩健投資回報率為 2%。在通脹持續蠶食購買力的情況下，這筆資金究竟能夠支撐多少年？與其手動按計算機，不如直接透過 AI 建構一個互動網頁來精準測算！
          </p>
        </section>

        <section className="mt-8 space-y-4">
          {STEPS.map((step) => (
            <article
              key={step.index}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_16px_40px_-32px_rgba(15,23,42,0.4)] sm:p-6 dark:border-slate-800 dark:bg-slate-950"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-indigo-600 dark:text-indigo-300">{step.index}</p>
              <h2 className="mt-2 text-lg font-semibold leading-snug">{step.title}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-slate-300">{step.description}</p>
              {step.index === "01" ? (
                <a
                  href="https://cursor.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  前往下載 Cursor (cursor.com) ↗
                </a>
              ) : null}
            </article>
          ))}
        </section>

        <section className="mt-8 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-slate-100 shadow-[0_24px_50px_-32px_rgba(15,23,42,0.7)]">
          <div className="flex flex-col gap-3 border-b border-white/10 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <p className="text-sm leading-relaxed text-slate-300">📋 複製以下指令（Prompt）貼上至 Cursor 或 ChatGPT / Gemini</p>
            <button
              type="button"
              onClick={copyPrompt}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-white px-4 text-sm font-semibold text-slate-950 transition hover:bg-indigo-50"
            >
              {copied ? "✅ 已複製！" : "一鍵複製 Prompt"}
            </button>
          </div>
          <pre className="overflow-x-auto px-4 py-5 text-left font-mono text-[13px] leading-7 whitespace-pre-wrap text-slate-200 sm:px-5">
            {PROMPT}
          </pre>
        </section>
      </main>
    </div>
  );
}
