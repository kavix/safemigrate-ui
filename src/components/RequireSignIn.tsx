"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import { useSession } from "./SessionProvider";
import { StatusMessage } from "./StatusMessage";

type Permission = "chat" | "checks" | "booking";

export function RequireSignIn({
  permission,
  returnTo,
  children,
}: {
  permission: Permission;
  returnTo?: string;
  children: ReactNode;
}) {
  const { t } = useLanguage();
  const session = useSession();
  const [required, setRequired] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    api
      .identityStatus()
      .then((status) => {
        if (!cancelled) {
          setRequired(Boolean(status.worker_login_required));
          setReady(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRequired(false);
          setReady(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!ready) {
    return <StatusMessage tone="info">{t.loading}</StatusMessage>;
  }
  if (required && !session.signedIn) {
    const nextPath =
      returnTo ||
      (permission === "chat" ? "/agent/chat" : permission === "booking" ? "/book/flight" : "/check/full");
    return (
      <section className="panel space-y-3">
        <p className="text-lg font-semibold">{t.signInToContinue}</p>
        <p className="text-sm text-[var(--muted)]">{t.loginRequired}</p>
        <a className="btn-primary inline-flex" href={`/identity/login?returnTo=${encodeURIComponent(nextPath)}`}>
          {t.signIn}
        </a>
        <a className="inline-flex min-h-11 items-center font-semibold text-[var(--navy)] underline" href="tel:1989">
          {t.call1989}
        </a>
      </section>
    );
  }
  return <>{children}</>;
}
