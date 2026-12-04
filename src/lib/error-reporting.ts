export function reportRuntimeError(error: unknown, context: Record<string, unknown> = {}) {
  const details = {
    route: typeof window !== "undefined" ? window.location.pathname : "server",
    ...context,
  };

  console.error("Runtime error captured", details, error);
}
