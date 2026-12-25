"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { OfficialContact } from "@/lib/api/types";
import { safeHttpsUrl, telHref } from "@/lib/links";
import { Citation } from "./Citation";

export function EmergencyHelp({ contacts }: { contacts: OfficialContact[] }) {
  const { t } = useLanguage();
  return (
    <section className="rounded-2xl border-2 border-[var(--danger)] bg-red-50 p-5" aria-live="assertive">
      <h1 className="text-2xl font-semibold text-[var(--danger)]">{t.emergencyTitle}</h1>
      <p className="mt-2">{t.emergencyBody}</p>
      <a className="mt-4 inline-flex rounded-full bg-[var(--danger)] px-4 py-2 font-semibold text-white" href="tel:1989">
        {t.call1989}
      </a>
      <ul className="mt-4 space-y-3">
        {contacts.map((contact) => (
          <li key={contact.id} className="rounded-xl bg-white p-4">
            <p className="font-semibold">{contact.body}</p>
            <p className="text-sm text-[var(--muted)]">{contact.purpose}</p>
            <a className="mt-2 inline-block font-medium text-[var(--teal)]" href={telHref(contact.phone)}>
              {contact.phone}
            </a>
            <div className="mt-2">
              <Citation url={safeHttpsUrl(contact.url)} label={t.source} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
