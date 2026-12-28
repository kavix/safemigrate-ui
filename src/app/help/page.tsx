"use client";

import { FormEvent, useState } from "react";
import { EmergencyHelp } from "@/components/EmergencyHelp";
import { Field } from "@/components/Field";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { OfficialContact } from "@/lib/api/types";
import { isEmergencyHelp } from "@/lib/api/types";

const COUNTRIES = ["UAE", "Saudi Arabia", "Kuwait", "Qatar"];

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
      <h1 className="sr-only">{t.helpTitle}</h1>
      <EmergencyHelp contacts={contacts} />
      <form className="panel space-y-4" onSubmit={onSubmit}>
        <h2 className="text-lg font-semibold">{t.findContacts}</h2>
        <Field label={t.helpCountry} hint={t.helpCountryHint}>
          <select
            className="control"
            name="country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
          >
            {COUNTRIES.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
        <button className="btn-primary" disabled={busy} type="submit" aria-busy={busy}>
          {busy ? t.loading : t.findContacts}
        </button>
      </form>
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
    </div>
  );
}
