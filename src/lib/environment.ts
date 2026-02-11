export type Environment = "local" | "staging" | "production";

export function getEnvironment(): Environment {
  if (typeof window !== "undefined") {
    const host = window.location.host;

    if (host.includes("localhost")) return "local";
    if (host.includes("supabase.co") || host.includes("supabase.in")) return "staging";
    return "production";
  }

  return "production";
}
