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
    // TODO(Neil): confirm your teammate is happy for their GitHub Pages prototype to be linked.
    links: [
      { label: "Team prototype", href: "https://yadavsaloni7.github.io/DPM/" },
    ],
  },
];

export const PM_HUB = { label: "Five Days of Product", href: FIVE_DAYS };
