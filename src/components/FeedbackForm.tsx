"use client";

import { FormEvent, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import { containsSensitiveId, redactSensitiveText } from "@/lib/privacy";
import { Field } from "./Field";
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
      className="panel space-y-3"
      onSubmit={onSubmit}
      toolname="safemigrate_form_feedback"
      tooldescription="Submit helpfulness feedback for a completed check_id"
    >
      <h2 className="font-semibold">{t.feedbackTitle}</h2>
      <Field label={t.comment} hint={t.commentHint}>
        <textarea
          className="control min-h-24"
          name="comment"
          toolparamdescription="Optional comment without passport, NIC, or contact details"
          value={comment}
          onChange={(event) => setComment(event.target.value)}
        />
      </Field>
      {containsSensitiveId(comment) ? (
        <p className="text-sm text-[var(--danger)]">{t.noPassport}</p>
      ) : null}
      <div className="flex flex-wrap gap-2">
        <button className="btn-primary" disabled={busy} value="yes" type="submit" aria-busy={busy}>
          {t.helpful}
        </button>
        <button className="btn-secondary" disabled={busy} value="no" type="submit">
          {t.notHelpful}
        </button>
      </div>
      {status ? <StatusMessage tone="success">{status}</StatusMessage> : null}
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
    </form>
  );
}
