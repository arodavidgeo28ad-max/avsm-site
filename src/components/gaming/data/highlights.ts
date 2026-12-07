export type HighlightIconName =
  | "gamepad"
  | "gauge"
  | "snowflake"
  | "armchair";

export interface ArenaHighlight {
  id: string;
  label: string;
  descriptor: string;
  icon: HighlightIconName;
}

export const ARENA_HIGHLIGHTS: readonly ArenaHighlight[] = [
  {
    id: "latest-games",
    label: "Latest Games",
    descriptor: "Console titles across PS2, PS4, and PS5 Pro stations.",
    icon: "gamepad",
  },
  {
    id: "racing-simulator",
    label: "Racing Simulator",
    descriptor: "Dedicated PS4 cockpit driving simulator rig.",
    icon: "gauge",
  },
  {
    id: "ac-gaming-zone",
    label: "A/C Gaming Zone",
    descriptor: "Air-conditioned indoor gaming arena.",
    icon: "snowflake",
  },
  {
    id: "comfortable-seating",
    label: "Comfortable Seating",
    descriptor: "Sofa and lounge seating for solo and squad play.",
    icon: "armchair",
  },
] as const;
