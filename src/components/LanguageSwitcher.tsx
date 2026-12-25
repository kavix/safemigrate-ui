"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import type { LanguageCode } from "@/lib/api/types";

const OPTIONS: { code: LanguageCode; label: string }[] = [
  { code: "en", label: "English" },
  { code: "si", label: "සිංහල" },
  { code: "ta", label: "தமிழ்" },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="sr-only">{t.language}</span>
      <select
        className="rounded-md border border-white/30 bg-transparent px-2 py-1"
        value={language}
        onChange={(event) => setLanguage(event.target.value as LanguageCode)}
      >
        {OPTIONS.map((option) => (
          <option key={option.code} value={option.code} className="text-[var(--ink)]">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
