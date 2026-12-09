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

const FACTS = ["初始資金：HK$10,000,000", "每月開支：HK$30,000", "每年通脹：5%", "每年回報：2%"];

const STEPS = [
  {
    index: "01",
    title: "準備 AI 工具（推薦免費下載 Cursor，或選用你習慣的 AI）",
    description:
      "手邊有電腦的話，歡迎前往 cursor.com 免費下載並註冊（純教學推薦，無任何轉介分潤）。你亦可直接使用 ChatGPT、Gemini、Perplexity 等任何熟悉的 AI 工具；若現場不便操作，課後隨時回來練習即可。",
  },
  {
    index: "02",
    title: "建立新資料夾並開啟對話框",
    description:
      "在桌面新增一個空白資料夾並用 Cursor 開啟，按 Cmd + I（Mac）或 Ctrl + I（Windows）開啟 AI 對話框。（若用網頁版 AI，直接開啟新對話即可。）",
  },
  {
    index: "03",
    title: "複製以下指令（Prompt）貼上並執行",
    description: "點擊下方按鈕複製指令，貼上發送，約 30 秒即可生成你的退休資金計算機。",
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
          <p className="inline-flex max-w-full flex-wrap justify-center rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
            Webinar 實戰練習
          </p>
          <h1 className="mx-auto mt-6 max-w-2xl text-[1.75rem] leading-[1.25] font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
            <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">1,000 萬港幣</span>
            ，在香港究竟可以維持多久？
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            你是不想過奢華生活，還是不敢去想？現在就用 AI 親手寫一個計算機，直接把這筆數算出來。
          </p>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
            {FACTS.map((item) => (
              <li
                key={item}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium whitespace-nowrap text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
              >
                {item}
              </li>
            ))}
          </ul>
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
                  下載 Cursor (cursor.com) ↗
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
