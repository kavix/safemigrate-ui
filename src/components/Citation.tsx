import { safeHttpsUrl } from "@/lib/links";

export function Citation({ url, label }: { url?: string | null; label: string }) {
  const href = safeHttpsUrl(url);
  if (!href) return null;
  return (
    <a className="text-sm font-medium text-[var(--teal)] underline" href={href} rel="noreferrer" target="_blank">
      {label}
    </a>
  );
}
