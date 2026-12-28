"use client";

import { useEffect, useState } from "react";
import { IdentityBanner } from "@/components/IdentityBanner";
import { PageIntro } from "@/components/PageIntro";
import { errorText, StatusMessage } from "@/components/StatusMessage";
import { useLanguage } from "@/i18n/LanguageProvider";
import { api } from "@/lib/api/client";
import type { IdentityAgentRole, IdentityAgentStatus, IdentityAgentsResponse } from "@/lib/api/types";

export default function IdentityAgentsPage() {
  const { t } = useLanguage();
  const [status, setStatus] = useState<IdentityAgentsResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .identityAgents()
      .then(setStatus)
      .catch((err) => setError(errorText(err, t)));
  }, [t]);

  function roleLabel(role: IdentityAgentRole): string {
    if (role === "coordinator") return t.agentsRoleCoordinator;
    if (role === "agency") return t.agentsRoleAgency;
    if (role === "flight") return t.agentsRoleFlight;
    if (role === "telegram") return t.agentsRoleTelegram;
    return t.agentsRoleApi;
  }

  function protectionLines(agent: IdentityAgentStatus): string[] {
    if (agent.role === "telegram") return [t.agentsNoA2a];
    const lines: string[] = [];
    if (agent.card_public) lines.push(t.agentsCardPublic);
    else lines.push(t.agentsCardUnreachable);
    if (agent.tasks_require_token) lines.push(t.agentsTasksProtected);
    else lines.push(t.agentsTasksOpen);
    return lines;
  }

  return (
    <div className="space-y-4">
      <PageIntro title={t.agentsTitle} hint={t.agentsHint} />
      <IdentityBanner />
      {error ? <StatusMessage tone="error">{error}</StatusMessage> : null}
      <p>
        <a className="inline-flex min-h-11 items-center font-semibold text-[var(--navy)] underline" href="/identity">
          {t.identityNav}
        </a>
      </p>
      {status?.agents.map((agent) => (
        <section key={agent.name} className="panel space-y-2">
          <h2 className="text-lg font-semibold">{roleLabel(agent.role)}</h2>
          <p className="text-sm text-[var(--muted)]">{agent.name}</p>
          {agent.a2a_url ? <p className="text-sm text-[var(--muted)]">{agent.a2a_url}</p> : null}
          <p className="text-sm">
            {agent.credentials_configured ? t.agentsCredentialsReady : t.agentsCredentialsMissing}
          </p>
          {protectionLines(agent).map((line) => (
            <p key={line} className="text-sm">
              {line}
            </p>
          ))}
        </section>
      ))}
      <p className="text-sm text-[var(--muted)]">{t.disclaimer}</p>
    </div>
  );
}
