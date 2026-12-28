"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type SessionState = { signedIn: boolean; name: string | null };

const SessionContext = createContext<SessionState>({ signedIn: false, name: null });

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<SessionState>({ signedIn: false, name: null });

  useEffect(() => {
    let cancelled = false;
    fetch("/identity/session")
      .then((response) => response.json())
      .then((payload: SessionState) => {
        if (!cancelled) setSession({ signedIn: Boolean(payload.signedIn), name: payload.name || null });
      })
      .catch(() => {
        if (!cancelled) setSession({ signedIn: false, name: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionState {
  return useContext(SessionContext);
}
