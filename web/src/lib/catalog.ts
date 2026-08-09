/**
 * Site surface registry — expand without rewriting the homepage.
 * Only `live: true` items should be mounted in nav / landing.
 */
export type AgentId = "ads" | "sourcing" | "market";

export const AGENTS: readonly {
  id: AgentId;
  live: boolean;
  href: string;
}[] = [
  { id: "ads", live: true, href: "/analyze/?plan=trial" },
  { id: "sourcing", live: false, href: "/agents/sourcing/" },
  { id: "market", live: false, href: "/agents/market/" },
] as const;

export const CONTENT_SECTIONS: readonly {
  id: "playbooks";
  live: boolean;
  href: string;
}[] = [{ id: "playbooks", live: false, href: "/playbooks/" }] as const;

export function liveAgents() {
  return AGENTS.filter((a) => a.live);
}
