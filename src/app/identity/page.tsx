"use client";

import { useEffect, useState } from "react";
import { IdentityBanner } from "@/components/IdentityBanner";
import { PageIntro } from "@/components/PageIntro";
import { useSession } from "@/components/SessionProvider";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { IdentityStatusResponse } from "@/lib/api/types";

export default function IdentityPage() {
  const { t } = useLanguage();
  const session = useSession();
  const [status, setStatus] = useState<IdentityStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loginState, setLoginState] = useState<string | null>(null);

  useEffect(() => {
    setLoginState(new URLSearchParams(window.location.search).get("login"));
    api
      .identityStatus()
      .then(setStatus)
      .catch((err) => setError(errorText(err, t)));
  }, [t]);

  const ready = Boolean(status?.enabled && status.reachable);

  return (
    <div className="space-y-4">
      <PageIntro title={t.identityTitle} hint={t.identityHint} />
      <IdentityBanner />
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      {loginState === "failed" ? <StatusMessage tone="error">{t.loginFailed}</StatusMessage> : null}
      {loginState === "unavailable" ? <StatusMessage tone="error">{t.loginUnavailable}</StatusMessage> : null}
      <section className="panel space-y-3">
        <p className="text-lg font-semibold">{ready ? t.identityProtected : status?.enabled ? t.identityOffline : t.identityDisabled}</p>
        <p className="text-sm text-[var(--muted)]">
          {status?.worker_login_required ? t.identityLoginRequired : t.identityNoLogin}
        </p>
        {status?.worker_permissions ? (
          <ul className="list-disc space-y-2 pl-5 text-sm">
            <li>
              {t.permissionChat}: {status.worker_permissions.chat}
            </li>
            <li>
              {t.permissionChecks}: {status.worker_permissions.checks}
            </li>
            <li>
              {t.permissionBooking}: {status.worker_permissions.booking}
            </li>
          </ul>
        ) : null}
        {session.signedIn ? (
          <div className="space-y-3">
            <p className="text-sm font-semibold">
              {t.signedInAs} {session.name}
            </p>
            <a className="btn-secondary inline-flex" href="/identity/logout">
              {t.signOut}
            </a>
          </div>
        ) : (
          <a className="btn-primary inline-flex" href="/identity/login">
            {t.signIn}
          </a>
        )}
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>{t.identityCoversChecks}</li>
          <li>{t.identityCoversChat}</li>
          <li>{t.identityCoversBooking}</li>
          <li>{t.identityCoversFacts}</li>
        </ul>
        <a className="btn-secondary inline-flex" href="/identity/agents">
          {t.agentsLink}
        </a>
        <p className="text-sm text-[var(--muted)]">{t.disclaimer}</p>
        <a className="inline-flex min-h-11 items-center font-semibold text-[var(--navy)] underline" href="tel:1989">
          {t.call1989}
        </a>
      </section>
    </div>
  );
}
