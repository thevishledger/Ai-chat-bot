"use client";
import { generateTextAction } from "@/app/actions/aiAction";
import { useEffect, useRef, useState } from "react";
import ReactMarkDown from "react-markdown";

// one chat message - either mine or Gemini's
type Message = {
  role: "user" | "ai";
  text: string;
};

// first screen par dikhne wale ready sawaal
const readyQuestions = [
  {
    title: "Explain React hooks",
    question: "Explain React hooks in simple words with one small example.",
  },
  {
    title: "Dry run binary search",
    question: "Explain binary search with a dry run on a small array.",
  },
  {
    title: "Write a leave application",
    question: "Write a short, professional leave application for one day.",
  },
  {
    title: "Plan a Jaipur trip",
    question: "Plan a 3-day budget trip to Jaipur for two people.",
  },
];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [chat, setChat] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(-1);
  const chatBoxRef = useRef<HTMLElement>(null);

  // new message aaye to neeche scroll kar do
  useEffect(() => {
    const box = chatBoxRef.current;
    if (box) {
      box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
    }
  }, [chat, loading]);

  async function askGemini(question?: string) {
    const finalQuestion = (question || prompt).trim();
    if (!finalQuestion || loading) return;

    setChat((old) => [...old, { role: "user", text: finalQuestion }]);
    setPrompt("");
    setLoading(true);

    try {
      const answer = await generateTextAction(finalQuestion);
      setChat((old) => [...old, { role: "ai", text: answer }]);
    } catch (err) {
      setChat((old) => [
        ...old,
        {
          role: "ai",
          text: "Something went wrong. Please try again after some time.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function copyAnswer(text: string, index: number) {
    await navigator.clipboard.writeText(text);
    setCopied(index);
    setTimeout(() => setCopied(-1), 2000);
  }

  return (
    <main className="relative flex h-dvh flex-col overflow-hidden bg-[#05050f] text-white">
      {/* peeche wali aurora roshni */}
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float-slow absolute -top-40 left-[8%] h-[28rem] w-[28rem] rounded-full bg-blue-600/35 blur-[110px]" />
        <div className="animate-float-slow absolute top-[30%] right-[2%] h-[24rem] w-[24rem] rounded-full bg-fuchsia-600/30 blur-[110px] [animation-delay:3s]" />
        <div className="animate-float-slow absolute -bottom-48 left-[38%] h-[26rem] w-[26rem] rounded-full bg-violet-700/35 blur-[120px] [animation-delay:6s]" />
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      </div>

      {/* upar wali patti */}
      <header className="relative z-10 border-b border-white/10 bg-white/[0.03] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 text-lg font-black shadow-lg shadow-violet-500/40">
              ✦
            </span>
            <div>
              <h1 className="leading-tight font-bold tracking-tight">
                Gemini AI Q&amp;A
              </h1>
              <p className="font-mono text-[11px] tracking-widest whitespace-nowrap text-white/50 uppercase">
                gemini-3.5-flash · live
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/thevishledger/Ai-chat-bot"
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white sm:block"
            >
              GitHub
            </a>
            <button
              onClick={() => setChat([])}
              disabled={chat.length === 0}
              className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold whitespace-nowrap backdrop-blur transition hover:border-violet-400/60 hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-40"
            >
              + New chat
            </button>
          </div>
        </div>
      </header>

      {/* chat wali jagah */}
      <section
        ref={chatBoxRef}
        className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6"
      >
        <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col py-8">
          {chat.length === 0 && !loading && (
            <div className="animate-fade-up pt-8 text-center sm:pt-16">
              <p className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1.5 font-mono text-[11px] font-bold tracking-[0.2em] text-violet-300 uppercase">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Powered by Google Gemini
              </p>
              <h2 className="mt-7 text-5xl leading-[1.05] font-black tracking-tight sm:text-7xl">
                Ask anything.
                <span className="animate-shine block bg-gradient-to-r from-blue-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(167,139,250,0.45)]">
                  Know everything.
                </span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/60">
                Code, DSA, concepts, writing, trip plans — one question is all
                it takes.
              </p>

              <div className="mt-10 grid gap-3 text-left sm:grid-cols-2">
                {readyQuestions.map((item, i) => (
                  <button
                    key={item.title}
                    onClick={() => askGemini(item.question)}
                    className="group rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-400/50 hover:bg-white/[0.07] hover:shadow-[0_18px_50px_-12px_rgba(139,92,246,0.55)]"
                  >
                    <span className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-violet-300">
                        0{i + 1}
                      </span>
                      <span className="text-white/30 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fuchsia-300">
                        ↗
                      </span>
                    </span>
                    <span className="mt-3 block text-lg font-bold">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-white/50">
                      {item.question}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-auto flex flex-col gap-6">
            {chat.map((message, index) =>
              message.role === "user" ? (
                <div key={index} className="animate-fade-up flex justify-end">
                  <p className="max-w-[85%] rounded-3xl rounded-br-lg bg-gradient-to-br from-blue-600 to-violet-600 px-5 py-3.5 leading-relaxed shadow-lg shadow-violet-600/30 sm:max-w-[75%]">
                    {message.text}
                  </p>
                </div>
              ) : (
                <div key={index} className="animate-fade-up flex gap-3.5">
                  <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-black shadow-lg shadow-violet-500/40">
                    ✦
                  </span>
                  <div className="min-w-0 flex-1 rounded-3xl rounded-tl-lg border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur-xl">
                    <ReactMarkDown
                      components={{
                        p: ({ children }) => (
                          <p className="mb-3 leading-relaxed text-white/90 last:mb-0">
                            {children}
                          </p>
                        ),
                        h2: ({ children }) => (
                          <h2 className="mt-4 mb-2 text-xl font-bold first:mt-0">
                            {children}
                          </h2>
                        ),
                        ul: ({ children }) => (
                          <ul className="mb-3 list-disc pl-6 text-white/90">
                            {children}
                          </ul>
                        ),
                        ol: ({ children }) => (
                          <ol className="mb-3 list-decimal pl-6 text-white/90">
                            {children}
                          </ol>
                        ),
                        pre: ({ children }) => (
                          <pre className="my-3 overflow-x-auto rounded-2xl border border-white/10 bg-black/60 p-4 text-sm text-emerald-300">
                            {children}
                          </pre>
                        ),
                        code: ({ children }) => (
                          <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-fuchsia-300">
                            {children}
                          </code>
                        ),
                      }}
                    >
                      {message.text}
                    </ReactMarkDown>
                    <button
                      onClick={() => copyAnswer(message.text, index)}
                      className="mt-3 font-mono text-[11px] font-bold tracking-widest text-white/50 uppercase transition hover:text-fuchsia-300"
                    >
                      {copied === index ? "Copied ✓" : "Copy answer"}
                    </button>
                  </div>
                </div>
              ),
            )}

            {loading && (
              <div className="animate-fade-up flex gap-3.5">
                <span className="mt-1 flex h-9 w-9 shrink-0 animate-pulse items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 font-black shadow-lg shadow-violet-500/40">
                  ✦
                </span>
                <div className="flex items-center gap-1.5 rounded-3xl rounded-tl-lg border border-white/10 bg-white/[0.05] px-5 py-4 backdrop-blur-xl">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-blue-400 [animation-delay:0ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:150ms]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-fuchsia-400 [animation-delay:300ms]" />
                  <span className="ml-2 text-sm text-white/60">
                    Gemini is thinking...
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* neeche sawaal likhne ki jagah */}
      <footer className="relative z-10 px-4 pb-5 sm:px-6">
        <div className="mx-auto w-full max-w-3xl">
          <div className="rounded-[2rem] bg-gradient-to-r from-blue-500/70 via-violet-500/70 to-fuchsia-500/70 p-[1.5px] shadow-[0_0_45px_-8px_rgba(139,92,246,0.7)]">
            <div className="flex items-center gap-2 rounded-[2rem] bg-[#0b0b1c]/95 p-2 backdrop-blur-xl">
              <input
                className="flex-1 bg-transparent px-4 py-2.5 outline-none placeholder:text-white/35"
                placeholder="Ask Gemini anything..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && askGemini()}
              />
              <button
                onClick={() => askGemini()}
                disabled={loading || !prompt.trim()}
                aria-label="Send question"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-violet-500 to-fuchsia-500 text-lg font-black shadow-lg shadow-violet-500/50 transition hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
              >
                {loading ? "…" : "↑"}
              </button>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-white/40">
            Gemini can make mistakes, so double-check important answers. Built
            by Vishesh Srivastava with Next.js and TypeScript.
          </p>
        </div>
      </footer>
    </main>
  );
}
