"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import { containsSensitiveId, redactSensitiveText } from "@/lib/privacy";
import { errorText, StatusMessage } from "./StatusMessage";

export function FeedbackForm({ checkId }: { checkId: number }) {
  const { t } = useLanguage();
  const [comment, setComment] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(helpful: boolean) {
    setBusy(true);
    setError(null);
    try {
      const cleaned = redactSensitiveText(comment).text;
      await api.feedback({
        check_id: checkId,
        helpful,
        comment: cleaned || undefined,
      });
      setStatus(t.feedbackRecorded);
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    void submit(submitter?.value === "yes");
    const native = event.nativeEvent as SubmitEvent & {
      agentInvoked?: boolean;
      respondWith?: (value: Promise<unknown>) => void;
    };
    if (native.agentInvoked && native.respondWith) {
      native.respondWith(Promise.resolve({ status: "awaiting_user_confirmation" }));
    }
  }

  return (
    <form
      className="rounded-xl border border-black/10 bg-[var(--card)] p-4"
      onSubmit={onSubmit}
      toolname="safemigrate_form_feedback"
      tooldescription="Submit helpfulness feedback for a completed check_id"
    >
      <h2 className="font-semibold">{t.feedbackTitle}</h2>
      <label className="mt-3 block text-sm">
        {t.comment}
        <textarea
          className="mt-1 w-full rounded-md border border-black/15 p-2"
          name="comment"
          toolparamdescription="Optional comment without passport, NIC, or contact details"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </label>
      <p className="mt-1 text-xs text-[var(--muted)]">{t.commentHint}</p>
      {containsSensitiveId(comment) ? (
        <p className="mt-2 text-sm text-[var(--danger)]">{t.noPassport}</p>
      ) : null}
      <div className="mt-3 flex gap-2">
        <button className="rounded-md bg-[var(--teal)] px-4 py-2 text-white" disabled={busy} value="yes" type="submit">
          {t.helpful}
        </button>
        <button className="rounded-md border border-black/15 px-4 py-2" disabled={busy} value="no" type="submit">
          {t.notHelpful}
        </button>
      </div>
      {status ? <div className="mt-3"><StatusMessage tone="success">{status}</StatusMessage></div> : null}
      {error ? <div className="mt-3"><StatusMessage tone="error">{error}</StatusMessage></div> : null}
    </form>
  );
}
