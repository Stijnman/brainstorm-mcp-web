/** A failed debate never exposes internal/provider diagnostics to the client. */
export function serializeDebateFailure(): string {
  return JSON.stringify({ type: "error", data: "Debate failed" });
}
