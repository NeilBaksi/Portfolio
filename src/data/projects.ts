import type { Project, Source } from "../types/portfolio";

const claudeA = (sources: Source[]) => ({
  text: "Built with Claude Code as pair programmer.",
  confidence: "evidenced" as const,
  sources,
});

export const PROJECTS: Project[] = [
  {
    title: "AI-Native Marketing",
    category: "Handbook · Kellogg MBA Course",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/AI-Native-Marketing/",
    lens: {
      // TODO(Neil): problem. Why a handbook rather than notes, and what gap in the course did it fill?
      audience: {
        text: "A marketer who has never touched AI, an engineer who has never touched marketing, a student, or a CMO.",
        confidence: "evidenced",
        sources: [{ kind: "readme", ref: "AI-Native-Marketing README" }],
      },
      decisions: [
        {
          text: "Every statistic lives in a typed registry, and each fact carries its provenance (verified, course or synthetic). TypeScript refuses an incomplete one.",
          tradeoff: "Slower to write, but no stray numbers.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "AI-Native-Marketing CLAUDE.md (src/data/facts.ts)" }],
        },
        {
          text: "The build fails if three paragraphs run in a row without a diagram, callout, example, table or quote.",
          tradeoff: "It forces the diagram work.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "AI-Native-Marketing CLAUDE.md (check-content.mjs)" }],
        },
        {
          text: "Labelled it as an independent study aid, not endorsed by Kellogg or the instructor.",
          confidence: "evidenced",
          sources: [{ kind: "readme", ref: "AI-Native-Marketing README" }],
        },
      ],
      differently: [
        {
          // TODO(Neil): draft only. Confirm this is your view before it renders.
          text: "I'd check the reader list with two or three real readers before writing 59 pages.",
          confidence: "todo",
          sources: [],
        },
      ],
      claude: claudeA([{ kind: "doc", ref: "AI-Native-Marketing CLAUDE.md" }]),
      drawnFrom: "README, CLAUDE.md and commit history",
    },
  },
  {
    title: "Five Days of Product",
    category: "Course · Product Management",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/five-days-of-product/",
    lens: {
      // TODO(Neil): problem. Who asked for it, or who in the class used it? No usage numbers without a source.
      audience: {
        text: "Anyone who wants the course fundamentals fast.",
        confidence: "evidenced",
        sources: [{ kind: "readme", ref: "five-days-of-product README" }],
      },
      decisions: [
        {
          text: "All copy is data, and empty slots show a visible placeholder instead of padded text.",
          tradeoff: "Unfinished pages look unfinished.",
          confidence: "evidenced",
          sources: [{ kind: "readme", ref: "five-days-of-product README, “Content is data”" }],
        },
        {
          text: "Kept a log of useful topics dropped when real lecture content replaced the scaffold, so I can revisit them later.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "REMOVED_TOPICS.md (local only)" }],
        },
        {
          text: "Hosts the two case studies in the Product section above, with the simulated research labelled wherever a claim is made.",
          confidence: "evidenced",
          sources: [{ kind: "code", ref: "src/data/caseStudies/aesop.ts and connflix.ts disclosures" }],
        },
      ],
      // TODO(Neil): differently. Nothing drafted.
      claude: claudeA([
        { kind: "commit", ref: "five-days-of-product: one Co-Authored-By: Claude trailer, .claude/ directory" },
      ]),
      drawnFrom: "README, a local scope log and commit history",
    },
  },
  {
    title: "Finnder",
    category: "Side Project · Restaurant Picker",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/finnder/",
    lens: {
      problem: {
        text: "Decision paralysis when picking where to eat.",
        confidence: "evidenced",
        sources: [{ kind: "readme", ref: "finnder README: “No endless scrolling, no decision paralysis”" }],
      },
      // TODO(Neil): audience. Who was it for (you and a partner? friends?).
      decisions: [
        {
          text: "The first right swipe wins and ends the search.",
          tradeoff: "No shortlist to compare.",
          confidence: "evidenced",
          sources: [{ kind: "readme", ref: "finnder README" }],
        },
        {
          text: "“Let's Eat” is blocked until a location is set, with an inline error. A no-results state offers Start Over and Search Again.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "finnder 2026-04-17 “Add Places autocomplete, location guard…”" }],
        },
        {
          text: "Winners are saved in the browser's localStorage.",
          tradeoff: "History doesn't follow you across devices.",
          confidence: "evidenced",
          sources: [
            { kind: "readme", ref: "finnder README" },
            { kind: "code", ref: "finnder src/App.tsx (localStorage)" },
          ],
        },
      ],
      differently: [
        {
          // TODO(Neil): draft only. Confirm before it renders.
          text: "I'd define a success signal, such as time to first right swipe, before adding filters, and track Google Places cost per session.",
          confidence: "todo",
          sources: [],
        },
      ],
      claude: claudeA([{ kind: "commit", ref: "finnder: 6 commits with Co-Authored-By: Claude" }]),
      drawnFrom: "README, commit history and code",
    },
  },
  {
    title: "Vow",
    category: "Side Project · Web App",
    tools: ["React", "TypeScript", "Supabase", "Vite"],
    href: "https://vow-app-two.vercel.app/",
    wip: true,
    // Lens drawn from the concept deck only. The app repo was not reviewed.
    // TODO(Neil): what is live in the app versus the deck, and which MVP cuts you made.
    // TODO(Neil): the deck's “Where Vow would win” scores (e.g. “Design quality 92”) are unsourced. Never cited here.
    // TODO(Neil): Claude line. Only if the app (not just the deck) was built with Claude.
    lens: {
      problem: {
        text: "Couples plan across a wedding website, a budget spreadsheet, inspiration boards, supplier directories and group chats.",
        confidence: "evidenced",
        sources: [{ kind: "doc", ref: "vow concept deck" }],
      },
      audience: {
        text: "Australian couples, with planners and suppliers as the second side of the marketplace.",
        confidence: "evidenced",
        sources: [{ kind: "doc", ref: "vow concept deck" }],
      },
      decisions: [
        {
          text: "Localised the concept to Australia, replacing US market data with cited Australian figures (Easy Weddings 2025, ABS 2024).",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "vow 2026-08-06 “Localise Vow info page to AU…”" }],
        },
        {
          text: "Plan, not a result: Phase 1 is a marketplace and planning core. Go-to-market starts with a curated set of venues and suppliers in one city, then expands region by region.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "vow concept deck, roadmap and go-to-market" }],
        },
      ],
      drawnFrom: "the concept deck and its commit history (app repo not reviewed)",
    },
  },
  {
    title: "Prompt Starter Pack",
    category: "Side Project · Prompt Toolkit",
    tools: ["React", "TypeScript", "Tailwind"],
    href: "https://neilbaksi.github.io/prompt-toolkit/",
    lens: {
      // TODO(Neil): problem. What prompted it (classmates? a workshop?).
      // TODO(Neil): Claude line. The “audit + critique findings” commit suggests Claude skills, but that is an inference.
      audience: {
        text: "Analysts, consultants, MBAs and graduates who use AI for client-ready drafts.",
        confidence: "evidenced",
        sources: [{ kind: "doc", ref: "prompt-toolkit .impeccable.md, Users" }],
      },
      decisions: [
        {
          text: "No login, no backend, no tracking.",
          tradeoff: "No data on which prompts get copied.",
          confidence: "evidenced",
          sources: [{ kind: "readme", ref: "prompt-toolkit README" }],
        },
        {
          text: "Added an Australian data-sovereignty callout (Privacy Act 1988, APPs, Essential Eight) to the enterprise AI tools guide.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "prompt-toolkit 2026-07-25 “Add The Tools section…”" }],
        },
        {
          // TODO(Neil): why you renamed Toolkit to Starter Pack.
          text: "Renamed it from Toolkit to Prompt Starter Pack, and put each tool's real use cases in a collapsible section.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "prompt-toolkit 2026-07-25 “Add per-tool Real use cases accordion; rebrand…”" }],
        },
      ],
      drawnFrom: "README, design notes and commit history",
    },
  },
  {
    title: "Wordle",
    category: "Side Project · Word Game",
    tools: ["React", "TypeScript", "Vite"],
    href: "https://wordle-baksi.vercel.app/",
    lens: {
      // TODO(Neil): Claude line. No evidence found.
      audience: {
        text: "My mum, who loves Wordle.",
        confidence: "evidenced",
        sources: [{ kind: "readme", ref: "wordle README: “I built this for my mum”" }],
      },
      decisions: [
        {
          text: "Serve the daily word from an edge function so everyone gets the same word.",
          confidence: "evidenced",
          sources: [
            { kind: "commit", ref: "wordle 2026-05-11 “Add Vercel edge function for authoritative daily word…”" },
            { kind: "code", ref: "wordle api/daily-word.ts" },
          ],
        },
        {
          // TODO(Neil): why you removed it.
          text: "Removed the share button.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "wordle 2026-05-11 “…remove share button”" }],
        },
        {
          // TODO(Neil): why you added Spanish.
          text: "Built with themes, hints and a hard mode, and added Spanish later.",
          confidence: "evidenced",
          sources: [
            { kind: "commit", ref: "wordle 2026-05-10 “Wordle — custom build with themes, hints, and hard mode”" },
            { kind: "commit", ref: "wordle 2026-05-12 “Add Spanish language support”" },
          ],
        },
      ],
      differently: [
        {
          // TODO(Neil): confirm. Code-evidenced fact: the daily word is keyed to the UTC date (new Date().toISOString()),
          // so in Sydney it rolls over mid-morning, not at midnight.
          text: "The daily word resets on the UTC date, so in Sydney it changes mid-morning. I'd reset it on the player's local day.",
          confidence: "todo",
          sources: [{ kind: "code", ref: "wordle api/daily-word.ts line 17" }],
        },
      ],
      drawnFrom: "README, commit history and code",
    },
  },
  {
    title: "Linktree",
    category: "Side Project · Personal Links",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/linktree/",
    lens: {
      // TODO(Neil): differently and Claude line. Nothing found.
      problem: {
        text: "The 2021 version stored links in Firestore. Its rules had expired, and a bug reset the links to empty on every load.",
        confidence: "evidenced",
        sources: [{ kind: "commit", ref: "linktree 2026-07-27 “Rebuild as Vite + React 19 + TS + Tailwind v4…”" }],
      },
      decisions: [
        {
          text: "Rebuilt it as a static page with no backend.",
          tradeoff: "Changing a link needs a code change.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "linktree 2026-07-27 “Rebuild as Vite + React 19…”" }],
        },
        {
          text: "Moved hosting from Firebase to GitHub Pages, and added accessible names for screen readers.",
          confidence: "evidenced",
          sources: [
            { kind: "commit", ref: "linktree 2026-07-27 “Switch deploy from Firebase Hosting to GitHub Pages”" },
            { kind: "commit", ref: "linktree 2026-07-27 “Rebuild as Vite…” (accessible names)" },
          ],
        },
      ],
      drawnFrom: "README and commit history",
    },
  },
];
