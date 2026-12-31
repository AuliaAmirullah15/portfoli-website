"use client";

import { Reveal } from "@/components/reveal";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import profilePhoto from "@/assets/images/profile.jpeg";
import { GmtClock } from "@/components/gmt-clock";
import { contentColumns, PageGrid } from "@/components/page-grid";
import { faqs, type ChatAction, type Faq } from "@/lib/chat";
import { profile } from "@/lib/profile";

type Message = {
  id: string;
  from: "me" | "you";
  text: string;
  actions?: readonly ChatAction[];
};

const line = "border-neutral-200 dark:border-neutral-800";
const greeting: Message[] = [
  { id: "hello", from: "me", text: `Hey, I'm ${profile.name.split(" ")[0]}.` },
  { id: "prompt", from: "me", text: "Ask me anything below." },
];
const farewell: Message = { id: "farewell", from: "me", text: "That's everything. Talk soon." };
type ReplyStage = "idle" | "waiting" | "typing" | "closing" | "farewell" | "done";

function scheduleChatStep(step: () => void, delay: number) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timer = window.setTimeout(step, reduced ? 0 : delay);
  return () => window.clearTimeout(timer);
}

function Avatar({ size }: { size: number }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="relative block shrink-0 overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800"
    >
      <Image
        src={profilePhoto}
        alt=""
        fill
        sizes={`${size}px`}
        className="origin-[53%_50%] scale-[1.3] object-cover"
      />
    </span>
  );
}

function ActionLink({ action }: { action: ChatAction }) {
  const external = action.newTab ?? action.href.startsWith("http");
  return (
    <a
      href={action.href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex min-h-[38px] items-center rounded-xl border px-3.5 text-sm font-medium transition-[translate,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_-14px_rgb(0_0_0/0.45)] motion-reduce:transition-none ${
        action.primary
          ? "border-foreground bg-foreground text-background"
          : `${line} bg-background`
      }`}
    >
      {action.label}
    </a>
  );
}

function Bubble({ message }: { message: Message }) {
  const mine = message.from === "you";
  return (
    <div
      className={`flex animate-chat-in items-end gap-2 motion-reduce:animate-none ${
        mine ? "justify-end" : ""
      }`}
    >
      {!mine && <Avatar size={26} />}
      <div
        className={`max-w-[82%] break-words rounded-[18px] px-3.5 py-2.5 text-[15.5px] leading-[1.4] ${
          mine
            ? "rounded-br-[6px] bg-foreground text-background"
            : `rounded-bl-[6px] border bg-background ${line}`
        }`}
      >
        {message.text}
        {message.actions && (
          <div className="mt-2.5 flex flex-wrap gap-2.5">
            {message.actions.map((action) => (
              <ActionLink key={action.label} action={action} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex animate-chat-in items-end gap-2 motion-reduce:animate-none">
      <Avatar size={26} />
      <div
        aria-label="Typing"
        className={`flex gap-1 rounded-[18px] rounded-bl-[6px] border bg-background p-3.5 ${line}`}
      >
        {[0, 150, 300].map((delay) => (
          <i
            key={delay}
            style={{ animationDelay: `${delay}ms` }}
            className="size-[7px] animate-chat-dot rounded-full bg-neutral-500 motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}

export function AskSection() {
  const [started, setStarted] = useState(false);
  const [greetingCount, setGreetingCount] = useState(0);
  const [asked, setAsked] = useState<Faq[]>([]);
  const [replyStage, setReplyStage] = useState<ReplyStage>("idle");
  const windowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = windowRef.current;
    if (!el || started) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        setStarted(true);
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started || greetingCount === greeting.length) return;
    return scheduleChatStep(() => setGreetingCount(greetingCount + 1), greetingCount === 0 ? 800 : 900);
  }, [started, greetingCount]);

  useEffect(() => {
    // A return to the homepage resumes the current step from its preserved state.
    if (replyStage === "waiting") return scheduleChatStep(() => setReplyStage("typing"), 350);
    if (replyStage === "typing") {
      return scheduleChatStep(() => setReplyStage(asked.length === faqs.length ? "closing" : "idle"), 950);
    }
    if (replyStage === "closing") return scheduleChatStep(() => setReplyStage("farewell"), 400);
    if (replyStage === "farewell") return scheduleChatStep(() => setReplyStage("done"), 900);
  }, [asked.length, replyStage]);

  const ready = greetingCount === greeting.length;
  const awaitingReply = replyStage === "waiting" || replyStage === "typing";
  const typing = (started && !ready) || replyStage === "typing" || replyStage === "farewell";
  const remaining = faqs.filter((faq) => !asked.some((entry) => entry.id === faq.id));
  const messages: Message[] = greeting.slice(0, greetingCount);
  asked.forEach((faq, index) => {
    messages.push({ id: `question-${faq.id}`, from: "you", text: faq.question });
    if (!awaitingReply || index < asked.length - 1) {
      messages.push({ id: `answer-${faq.id}`, from: "me", text: faq.answer, actions: faq.actions });
    }
  });
  if (replyStage === "done") messages.push(farewell);

  const ask = (faq: Faq) => {
    if (!ready || replyStage !== "idle" || asked.some((entry) => entry.id === faq.id)) return;
    setAsked([...asked, faq]);
    setReplyStage("waiting");
  };

  return (
    <section aria-labelledby="ask-title" className="pb-24">
      <PageGrid>
        <div className={`${contentColumns} flex flex-col items-center gap-5`}>
          <Reveal animate>
            <h2
              id="ask-title"
              className="text-balance text-center text-[clamp(28px,4vw,44px)] font-medium leading-[1.05] tracking-[-0.035em]"
            >
              I know you&apos;re busy, so just ask
            </h2>
          </Reveal>

          <div
            ref={windowRef}
            className={`flex w-[min(520px,100%)] flex-col overflow-hidden rounded-3xl border bg-background text-left shadow-[0_24px_60px_-30px_rgb(0_0_0/0.3)] ${line}`}
          >
            <div
              className={`flex items-center gap-2.5 border-b px-4 py-3 ${line}`}
            >
              <Avatar size={40} />
              <span className="flex flex-1 flex-col leading-tight">
                <b className="font-semibold">{profile.name.split(" ")[0]}</b>
                <GmtClock className="font-mono text-[11.5px] font-medium text-neutral-500 tabular-nums dark:text-neutral-400" />
              </span>
              <span
                aria-hidden="true"
                className="size-[9px] rounded-full bg-[#30c062] shadow-[0_0_0_3px_#30c06238]"
              />
            </div>

            <div
              aria-live="polite"
              className="flex min-h-[150px] flex-col gap-2 p-4"
            >
              {messages.map((message) => (
                <Bubble key={message.id} message={message} />
              ))}
              {typing && <TypingBubble />}
            </div>

            {ready && replyStage === "idle" && remaining.length > 0 && (
              <div
                role="group"
                aria-label={`Ask ${profile.name.split(" ")[0]}`}
                className="flex flex-wrap justify-end gap-1.5 px-4 pb-4"
              >
                {remaining.map((faq) => (
                  <button
                    key={faq.id}
                    type="button"
                    onClick={() => ask(faq)}
                    className="cursor-pointer rounded-full border border-foreground px-[13px] py-2 text-sm font-medium transition-colors duration-200 hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    {faq.question}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </PageGrid>
    </section>
  );
}
