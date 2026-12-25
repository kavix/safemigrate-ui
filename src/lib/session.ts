const SESSION_KEY = "safemigrate.session_id";
const CHAT_KEY = "safemigrate.chat";

export function getOrCreateSessionId(): string {
  const existing = window.sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;
  const created = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, created);
  return created;
}

export function resetSessionId(): string {
  const created = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, created);
  window.sessionStorage.removeItem(CHAT_KEY);
  return created;
}

export function loadChat(): { role: "user" | "assistant"; text: string }[] {
  const raw = window.sessionStorage.getItem(CHAT_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as { role: "user" | "assistant"; text: string }[];
  } catch {
    return [];
  }
}

export function saveChat(messages: { role: "user" | "assistant"; text: string }[]) {
  window.sessionStorage.setItem(CHAT_KEY, JSON.stringify(messages));
}
