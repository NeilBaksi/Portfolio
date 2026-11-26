import type { CaseStudyCard } from "../types/portfolio";

const FIVE_DAYS = "https://neilbaksi.github.io/five-days-of-product/";

export const CASE_STUDIES: CaseStudyCard[] = [
  {
    slug: "aesop-rituals",
    kicker: "Individual PRD · Mock exam",
    title: "Rituals: orientation before diagnosis on aesop.com.au",
    summary:
      "A homepage module that lets a first-time visitor open an everyday ritual in place, with a candid case for why it closes about 5 of the 16.6 points of abandonment gap, not all of them.",
    role: "Sole author, written in role as the homepage product manager.",
    disclosureBadge: "Simulated research",
    disclosure:
      "All primary research was run with AI agents playing synthetic personas. Nothing was built or launched. Targets and the A/B test are plans. Academic coursework, not affiliated with Aesop or L'Oréal.",
    href: `${FIVE_DAYS}#/case-studies/aesop-rituals`,
    links: [
      {
        label: "Prototype (tested in simulation only)",
        href: "https://neilbaksi.github.io/rituals-prototype/",
      },
    ],
  },
  {
    slug: "connflix",
    kicker: "Team project · Six-person syndicate",
    title: "Connflix: a social club inside Netflix",
    summary:
      "Private, invitation-only clubs first, synchronised watch parties second, drawing on a survey of 65 people and seven interviews.",
    role: "I was involved in every stage; “we” means the team.",
    disclosureBadge: "Partly simulated",
    disclosure:
      "The press-release quotes, build costs and 200-persona panel were simulated. The 65-person survey was real. Academic coursework, not affiliated with Netflix.",
    href: `${FIVE_DAYS}#/case-studies/connflix`,
    links: [
      { label: "Team prototype", href: "https://yadavsaloni7.github.io/DPM/" },
    ],
  },
];

const LAB = "https://lab.snbaksi.com";

export const LAB_CARDS: CaseStudyCard[] = [
  {
    slug: "synthetic-users",
    kicker: "Evidence scorecard",
    title: "How wrong are synthetic users? A scorecard",
    summary:
      "My own comparison of an AI persona panel with a real survey, set beside published research, plus a checker for when a synthetic panel can be trusted.",
    role: "Sole author.",
    disclosureBadge: "Sourced",
    disclosure:
      "Every claim links to a source. Inferences and opinions are labelled. Independent analysis, not affiliated with the companies discussed.",
    href: `${LAB}/synthetic-users/`,
    links: [],
  },
  {
    slug: "ai-feature-decision",
    kicker: "Own project · Decision record",
    title: "A ship-or-kill decision for one AI feature in my LockIn app",
    summary:
      "A product requirements document that ends in a decision, with 36 designed test cases and a check of whether the existing rules already do the job.",
    role: "Sole author.",
    disclosureBadge: "Eval not yet run",
    disclosure:
      "The model evaluation is designed, not yet run. The rules baseline was run on the 36 cases. The page states no usage numbers.",
    href: `${LAB}/ai-feature-decision/`,
    links: [],
  },
  {
    slug: "reverse-prds",
    kicker: "Analysis · Three live products",
    title: "Reverse PRDs for three live AI features in Australian products",
    summary:
      "The requirements document each team plausibly wrote, set against what shipped, with the metric I would watch and the test I would run.",
    role: "Sole author.",
    disclosureBadge: "Inferred",
    disclosure:
      "Written from public sources only. The requirements are inferred, not known. Independent analysis. Not affiliated with or endorsed by the companies discussed.",
    href: `${LAB}/reverse-prds/`,
    links: [],
  },
  {
    slug: "experiment-decision-card",
    kicker: "Working tool",
    title: "Experiment decision card builder",
    summary:
      "Enter an experiment plan and get the sample size and a one-page card that fixes what you will do for a win, a loss or an inconclusive result.",
    role: "Sole author.",
    disclosureBadge: "Runs in your browser",
    disclosure:
      "The built-in example is illustrative, not real data. Sample size uses a two-proportion formula set out in a NIST technical note.",
    href: `${LAB}/experiment-decision-card/`,
    links: [],
  },
];

export const LAB_HUB = { label: "Product Lab", href: `${LAB}/` };

export const PM_HUB = { label: "Five Days of Product", href: FIVE_DAYS };
