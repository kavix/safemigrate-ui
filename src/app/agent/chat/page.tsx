"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import { IdentityBanner } from "@/components/IdentityBanner";
import { OfficialFacts } from "@/components/OfficialFacts";
import { PageIntro } from "@/components/PageIntro";
import { RequireSignIn } from "@/components/RequireSignIn";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { AgentTraceStep, GuidanceHit, VerdictLabel } from "@/lib/api/types";
import { getOrCreateSessionId, loadChat, resetSessionId, saveChat } from "@/lib/session";
import { containsSensitiveId, redactSensitiveText } from "@/lib/privacy";

type ChatItem = { role: "user" | "assistant"; text: string };

function looksUrgent(text: string): boolean {
  return /1989|passport|danger|traffick|abuse|held/i.test(text);
}

function renderPlainText(text: string) {
  const parts = text.split(/(https:\/\/[^\s]+)/g);
  return parts.map((part, index) =>
    part.startsWith("https://") ? (
      <a key={index} className="underline" href={part} rel="noreferrer" target="_blank">
        {part}
      </a>
    ) : (
      <span key={index}>{part}</span>
    ),
  );
}

export default function ChatPage() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [facts, setFacts] = useState<GuidanceHit[]>([]);
  const [traces, setTraces] = useState<AgentTraceStep[]>([]);
  const [verdict, setVerdict] = useState<VerdictLabel | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages(loadChat());
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  async function send(text: string) {
    const cleaned = redactSensitiveText(text).text.trim();
    if (!cleaned || busy) return;
    if (containsSensitiveId(text)) {
      setError(t.noPassport);
      return;
    }
    const next = [...messages, { role: "user" as const, text: cleaned }];
    setMessages(next);
    saveChat(next);
    setInput("");
    setBusy(true);
    setError(null);
    try {
      const [reply, guidance] = await Promise.all([
        api.chat({
          message: cleaned,
          session_id: getOrCreateSessionId(),
          user_id: "web-user",
        }),
        api.searchGuidance({ query: cleaned, limit: 3 }).catch(() => ({ hits: [] as GuidanceHit[], backend: "", disclaimer: "" })),
      ]);
      setFacts(guidance.hits);
      setTraces(reply.traces || []);
      setVerdict(reply.verdict || null);
      window.sessionStorage.setItem("safemigrate.session_id", reply.session_id);
      const withReply = [...next, { role: "assistant" as const, text: reply.reply }];
      setMessages(withReply);
      saveChat(withReply);
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send(input);
  }

  const starters = [
    t.starterAgency,
    t.starterFee,
    t.starterVacancy,
    t.starterContract,
    t.starterFlight,
  ];

  return (
    <RequireSignIn permission="chat">
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PageIntro title={t.startChat} hint={t.chatHint} />
        <button
          className="btn-secondary"
          type="button"
          onClick={() => {
            resetSessionId();
            setMessages([]);
            setFacts([]);
            setTraces([]);
            setVerdict(null);
            setError(null);
          }}
        >
          {t.newSession}
        </button>
      </div>
      <IdentityBanner />
      <div className="flex flex-wrap gap-2">
        {starters.map((starter) => (
          <button
            key={starter}
            className="min-h-11 rounded-full border border-black/10 bg-white px-4 py-2 text-sm"
            type="button"
            disabled={busy}
            onClick={() => void send(starter)}
          >
            {starter}
          </button>
        ))}
        <a className="inline-flex min-h-11 items-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-semibold" href="tel:1989">
          {t.call1989}
        </a>
        <Link className="inline-flex min-h-11 items-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm" href="/check/full">
          {t.startFull}
        </Link>
      </div>
      <div className="panel min-h-56 space-y-3" aria-live="polite">
        {messages.length === 0 && !busy ? (
          <p className="text-sm text-[var(--muted)]">{t.chatEmpty}</p>
        ) : null}
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm ${
              message.role === "user" ? "ml-auto bg-[var(--navy)] text-white" : "bg-white"
            }`}
          >
            <p className="mb-1 text-xs font-semibold opacity-80">
              {message.role === "user" ? t.youLabel : t.chatTitle}
            </p>
            <p className="whitespace-pre-wrap">{renderPlainText(message.text)}</p>
            {message.role === "assistant" && looksUrgent(message.text) ? (
              <a className="mt-2 inline-flex min-h-11 items-center font-semibold text-[var(--danger)]" href="tel:1989">
                {t.call1989}
              </a>
            ) : null}
          </div>
        ))}
        {busy ? <StatusMessage tone="info">{t.chatLoading}</StatusMessage> : null}
        {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
        <div ref={endRef} />
      </div>
      {verdict ? (
        <p className="rounded-2xl bg-white px-4 py-3 text-sm font-semibold">
          {t.deterministicVerdict}: {verdict}
        </p>
      ) : null}
      {traces.length ? (
        <section className="panel space-y-3">
          <h2 className="text-lg font-semibold">{t.tracesTitle}</h2>
          <p className="text-sm text-[var(--muted)]">{t.tracesHint}</p>
          <ul className="space-y-2 text-sm">
            {traces.map((step, index) => (
              <li key={`${step.specialist}-${step.tool || "run"}-${index}`} className="rounded-2xl bg-white px-4 py-3">
                <p>
                  <span className="font-semibold">{t.specialistLabel}:</span> {step.specialist}
                </p>
                {step.tool ? (
                  <p>
                    <span className="font-semibold">{t.toolLabel}:</span> {step.tool}
                  </p>
                ) : null}
                {step.source_urls.length ? (
                  <p>
                    <span className="font-semibold">{t.source}:</span>{" "}
                    {step.source_urls.map((url) => (
                      <a key={url} className="mr-2 underline" href={url} rel="noreferrer" target="_blank">
                        {url}
                      </a>
                    ))}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <OfficialFacts hits={facts} />
      <form className="flex flex-col gap-2 sm:flex-row" onSubmit={onSubmit}>
        <label className="sr-only" htmlFor="chat-input">
          {t.chatPlaceholder}
        </label>
        <input
          id="chat-input"
          className="control mt-0 flex-1"
          placeholder={t.chatPlaceholder}
          value={input}
          onChange={(event) => setInput(event.target.value)}
        />
        <button className="btn-primary sm:min-w-28" disabled={busy || !input.trim()} type="submit" aria-busy={busy}>
          {t.send}
        </button>
      </form>
    </div>
    </RequireSignIn>
  );
}
