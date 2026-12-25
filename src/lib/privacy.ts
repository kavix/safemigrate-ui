const NIC_OLD = /\b\d{9}[vVxX]\b/g;
const NIC_NEW = /\b\d{12}\b/g;
const PASSPORT = /\b[A-Z]{1,2}\d{6,8}\b/g;

export interface RedactionResult {
  text: string;
  redacted: boolean;
}

export function redactSensitiveText(input: string): RedactionResult {
  let text = input;
  const before = text;
  text = text.replace(NIC_OLD, "[redacted-id]");
  text = text.replace(NIC_NEW, "[redacted-id]");
  text = text.replace(PASSPORT, "[redacted-id]");
  return { text, redacted: text !== before };
}

export function containsSensitiveId(input: string): boolean {
  return redactSensitiveText(input).redacted;
}
