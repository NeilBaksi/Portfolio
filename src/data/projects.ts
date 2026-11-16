import type { Project, Source } from "../types/portfolio";

// Neil confirmed every project was built with Claude as pair programmer.
const claudeA = (sources: Source[] = []) => ({
  text: "Built with Claude Code as pair programmer.",
  confidence: "confirmed" as const,
  sources: [
    ...sources,
    { kind: "neil", ref: "Neil confirmed in session 2026-10-23" } as Source,
  ],
});

export const PROJECTS: Project[] = [
  {
    title: "AI-Native Marketing",
    category: "Handbook · Kellogg MBA Course",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/AI-Native-Marketing/",
    lens: {
      problem: {
        text: "Course knowledge worth turning into a handbook that anyone can use to learn.",
        confidence: "confirmed",
        sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
      },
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
          text: "I'd check the reader list with two or three real readers before writing 59 pages.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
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
      problem: {
        text: "A place to learn the course for myself, and for anyone else who wants to learn it.",
        confidence: "confirmed",
        sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
      },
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
      audience: {
        text: "Me, my friends and anyone with the link. A fun experiment from when I first started using Claude.",
        confidence: "confirmed",
        sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
      },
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
          text: "I'd define a success signal, such as time to first right swipe, before adding filters, and track Google Places cost per session.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
        },
      ],
      claude: claudeA([{ kind: "commit", ref: "finnder: 6 commits with Co-Authored-By: Claude" }]),
      drawnFrom: "README, commit history and code",
    },
  },
  {
    title: "LockIn",
    category: "Side Project · Gym Tracker (PWA)",
    tools: ["React", "TypeScript", "Vite"],
    href: "https://lock-in-eta-orpin.vercel.app/",
    lens: {
      problem: {
        text: "Logging sets mid-workout, one-handed and between sets, without typing.",
        confidence: "evidenced",
        sources: [{ kind: "doc", ref: "LockIn PRODUCT.md, Operating Context and Product Purpose" }],
      },
      audience: {
        text: "Me first, then anyone who wants a private gym tracker.",
        confidence: "evidenced",
        sources: [{ kind: "doc", ref: "LockIn PRODUCT.md, Users" }],
      },
      decisions: [
        {
          text: "Private by construction: no account, no ads, no tracking, and workout data stays on the phone. Backup and restore is a JSON file.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "LockIn PRODUCT.md, Positioning and Capabilities Constraints" }],
        },
        {
          text: "Offline-first and installable on an iPhone's Home Screen, with prefilled sets so the default path is a tick.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "LockIn PRODUCT.md, Platform and Product Principles" }],
        },
        {
          text: "Rebuilt from the open-source opengym (AGPL-3.0) with iOS-native ergonomics, and kept its exercise catalogue as text only. The exercise media licence forbids committing it to a public repo.",
          confidence: "evidenced",
          sources: [{ kind: "doc", ref: "LockIn PRODUCT.md, Positioning and Capabilities Constraints; NOTICE.md" }],
        },
      ],
      claude: claudeA(),
      drawnFrom: "the product brief (the code is in a private repo)",
    },
  },
  {
    title: "Vow",
    category: "Side Project · Web App",
    tools: ["React", "TypeScript", "Supabase", "Vite"],
    href: "https://vow-app-two.vercel.app/",
    wip: true,
    // Lens drawn from the concept deck only. The app repo was not reviewed.
    // TODO(Neil): which MVP cuts you made (optional).
    // TODO(Neil): the deck's “Where Vow would win” scores (e.g. “Design quality 92”) are unsourced. Never cited here.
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
        {
          text: "Shipped a working MVP, then parked the project to pick up later.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
        },
      ],
      claude: claudeA(),
      drawnFrom: "the concept deck and its commit history (app repo not reviewed)",
    },
  },
  {
    title: "Prompt Starter Pack",
    category: "Side Project · Prompt Toolkit",
    tools: ["React", "TypeScript", "Tailwind"],
    href: "https://neilbaksi.github.io/prompt-toolkit/",
    lens: {
      problem: {
        text: "To help my friends get better at prompting.",
        confidence: "confirmed",
        sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
      },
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
          text: "Renamed it from Toolkit to Prompt Starter Pack, and put each tool's real use cases in a collapsible section.",
          confidence: "evidenced",
          sources: [{ kind: "commit", ref: "prompt-toolkit 2026-07-25 “Add per-tool Real use cases accordion; rebrand…”" }],
        },
      ],
      differently: [
        {
          text: "Parts of it may be out of date by now.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
        },
      ],
      claude: claudeA(),
      drawnFrom: "README, design notes and commit history",
    },
  },
  {
    title: "Wordle",
    category: "Side Project · Word Game",
    tools: ["React", "TypeScript", "Vite"],
    href: "https://wordle-baksi.vercel.app/",
    lens: {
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
          text: "Removed the share button, as I didn't see the need for it.",
          confidence: "confirmed",
          sources: [
            { kind: "commit", ref: "wordle 2026-05-11 “…remove share button”" },
            { kind: "neil", ref: "Neil confirmed in session 2026-10-23" },
          ],
        },
        {
          text: "Built with themes, hints and a hard mode, and added Spanish later so my Hispanic friends could play too.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" },
            
            { kind: "commit", ref: "wordle 2026-05-10 “Wordle — custom build with themes, hints, and hard mode”" },
            { kind: "commit", ref: "wordle 2026-05-12 “Add Spanish language support”" },
          ],
        },
      ],
      differently: [
        {
          // Code-evidenced: daily word is keyed to new Date().toISOString() (UTC); in Sydney it rolls over mid-morning.
          text: "The daily word resets on the UTC date, so in Sydney it changes mid-morning. I'd reset it on the player's local day.",
          confidence: "confirmed",
          sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
        },
      ],
      claude: claudeA(),
      drawnFrom: "README, commit history and code",
    },
  },
  {
    title: "Linktree",
    category: "Side Project · Personal Links",
    tools: ["React", "TypeScript", "Tailwind", "Vite"],
    href: "https://neilbaksi.github.io/linktree/",
    lens: {
      audience: {
        text: "Me. A personal project from 2021 that I rebuilt with Claude and made better.",
        confidence: "confirmed",
        sources: [{ kind: "neil", ref: "Neil confirmed in session 2026-10-23" }],
      },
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
      claude: claudeA(),
      drawnFrom: "README and commit history",
    },
  },
];
