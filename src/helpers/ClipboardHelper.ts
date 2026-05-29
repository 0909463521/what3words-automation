/**
 * ClipboardHelper
 * Reusable helper to read clipboard with retries and Base64 decoding fallback.
 */
export async function readClipboardWithRetry(
  expected: string[] = [],
  timeoutMs = 5000,
  intervalMs = 300
): Promise<string> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    let clip: any = "";
    try {
      if (typeof (driver as any).getClipboard === "function") {
        try {
          clip = await (driver as any).getClipboard("plaintext");
        } catch {
          clip = await (driver as any).getClipboard();
        }
      }
    } catch {
      clip = "";
    }

    const raw = String(clip ?? "").trim();
    if (raw.length === 0) {
      await new Promise((r) => setTimeout(r, intervalMs));
      continue;
    }

    // If the raw clipboard already contains any expected snippet, return it
    if (expected && expected.length > 0) {
      for (const exp of expected) {
        if (raw.includes(exp)) return raw;
      }
    } else {
      // No expected provided — return raw (after decode attempt below may still return decoded)
    }

    // Try Base64 decode (Appium sometimes returns clipboard as Base64)
    try {
      const decoded = Buffer.from(raw, "base64").toString("utf8");
      if (expected && expected.length > 0) {
        for (const exp of expected) {
          if (decoded.includes(exp)) return decoded.trim();
        }
      }
      // If decoded looks like printable ASCII text, prefer it
      if (/^[\x20-\x7E\n\r\t]+$/.test(decoded)) return decoded.trim();
    } catch {
      // not valid Base64 — ignore
    }

    return raw;
  }
  return "";
}
