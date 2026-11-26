// evidenced = traceable to a source below; confirmed = Neil signed it off; todo = hidden draft
export type Confidence = "evidenced" | "confirmed" | "todo";
export type SourceKind = "readme" | "commit" | "code" | "doc" | "neil";
export type Source = { kind: SourceKind; ref: string };
export type LensItem = {
  text: string;
  confidence: Confidence;
  sources: Source[];
};
export type Decision = LensItem & { tradeoff?: string };

export type ProductLens = {
  problem?: LensItem;
  audience?: LensItem;
  decisions: Decision[]; // render max 3
  differently?: LensItem[]; // render max 2
  claude?: LensItem;
  drawnFrom: string;
};

export type Project = {
  title: string;
  category: string;
  tools: string[];
  href: string;
  wip?: boolean;
  lens?: ProductLens;
};

export type CaseStudyCard = {
  slug:
    | "aesop-rituals"
    | "connflix"
    | "synthetic-users"
    | "ai-feature-decision"
    | "reverse-prds"
    | "experiment-decision-card";
  kicker: string;
  title: string;
  summary: string;
  role: string;
  disclosureBadge: string;
  disclosure: string; // required: what was simulated
  href: string;
  links: { label: string; href: string }[];
};
