"use client";

import { FormEvent, useState } from "react";
import { EmergencyHelp } from "@/components/EmergencyHelp";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { OfficialContact } from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";

const FALLBACK_CONTACTS: OfficialContact[] = [
  {
    id: "contact-slbfe-1989",
    body: "Sri Lanka Bureau of Foreign Employment (SLBFE)",
    purpose: "24-hour hotline for agency verification, fee checks, and complaints",
    situations: ["abroad_distress", "passport_held_abroad"],
    phone: "1989",
    url: "https://www.slbfe.lk/complaint-management/",
    language_support: ["si", "ta", "en"],
  },
];

export default function HelpPage() {
  const { language, t } = useLanguage();
  const [country, setCountry] = useState("UAE");
  const [contacts, setContacts] = useState<OfficialContact[]>(FALLBACK_CONTACTS);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await api.checkFull({
        message_text: "I need urgent help. My passport is held and I am in danger.",
        country,
        channel: "web",
        language,
      });
      if (isEmergencyHelp(result)) setContacts(result.contacts);
    } catch (err) {
      setError(errorText(err, t));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <EmergencyHelp contacts={contacts} />
      <form className="rounded-xl border border-black/10 bg-[var(--card)] p-4" onSubmit={onSubmit}>
        <label className="block text-sm">
          {t.country}
          <input
            className="mt-1 w-full rounded-md border border-black/15 p-2"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          />
        </label>
        <button className="mt-3 rounded-md bg-[var(--navy)] px-4 py-2 text-white" disabled={busy} type="submit">
          {busy ? t.loading : t.retry}
        </button>
      </form>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
    </div>
  );
}
