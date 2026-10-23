import type {
  Decision,
  LensItem,
  ProductLens,
} from "../types/portfolio";

// Only evidenced or confirmed items render. Anything else stays in the data file.
export const visible = <T extends LensItem>(item?: T): item is T =>
  !!item && item.confidence !== "todo";

export type VisibleLens = {
  problem?: LensItem;
  audience?: LensItem;
  decisions: Decision[];
  differently: LensItem[];
  claude?: LensItem;
  drawnFrom: string;
};

// A lens with no visible decision renders nothing at all.
export const visibleLens = (lens?: ProductLens): VisibleLens | null => {
  if (!lens) return null;
  const decisions = lens.decisions.filter(visible).slice(0, 3);
  if (decisions.length === 0) return null;
  return {
    problem: visible(lens.problem) ? lens.problem : undefined,
    audience: visible(lens.audience) ? lens.audience : undefined,
    decisions,
    differently: (lens.differently ?? []).filter(visible).slice(0, 2),
    claude: visible(lens.claude) ? lens.claude : undefined,
    drawnFrom: lens.drawnFrom,
  };
};
