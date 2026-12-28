"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { IdentityStatusResponse } from "@/lib/api/types";
import { useSession } from "./SessionProvider";

export function IdentityBanner() {
  const { t } = useLanguage();
  const session = useSession();
  const [status, setStatus] = useState<IdentityStatusResponse | null>(null);

  useEffect(() => {
    let cancelled = false;
    api
      .identityStatus()
      .then((value) => {
        if (!cancelled) setStatus(value);
      })
      .catch(() => {
        if (!cancelled) setStatus(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const protectedNow = Boolean(status?.enabled && status.reachable);
  return (
    <p className="rounded-2xl bg-teal-50 px-4 py-3 text-sm text-[var(--navy)]">
      {protectedNow ? t.identityBannerOn : t.identityBannerOff}{" "}
      {session.signedIn ? t.signedInWithThunderId : status?.worker_login_required ? t.loginRequired : t.loginOptional}{" "}
      <Link className="font-semibold underline" href="/identity">
        {t.identityNav}
      </Link>
    </p>
  );
}
