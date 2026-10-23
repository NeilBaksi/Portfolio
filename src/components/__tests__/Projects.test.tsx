import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Projects from "../Projects";
import { PROJECTS } from "../../data/projects";
import { visible, visibleLens } from "../../data/lens";
import type { ProductLens } from "../../types/portfolio";

const item = (text: string, confidence: "evidenced" | "confirmed" | "todo") => ({
  text,
  confidence,
  sources: [],
});

describe("visibleLens", () => {
  it("hides todo items and keeps evidenced and confirmed", () => {
    expect(visible(item("a", "todo"))).toBe(false);
    expect(visible(item("a", "evidenced"))).toBe(true);
    expect(visible(item("a", "confirmed"))).toBe(true);
  });

  it("drops todo decisions and differently items", () => {
    const lens: ProductLens = {
      decisions: [item("shown", "evidenced"), item("hidden", "todo")],
      differently: [item("hidden too", "todo")],
      drawnFrom: "x",
    };
    const v = visibleLens(lens)!;
    expect(v.decisions.map((d) => d.text)).toEqual(["shown"]);
    expect(v.differently).toEqual([]);
  });

  it("renders nothing when no decision is visible", () => {
    expect(
      visibleLens({ decisions: [item("hidden", "todo")], drawnFrom: "x" })
    ).toBeNull();
  });

  it("caps decisions at three and differently at two", () => {
    const many = ["1", "2", "3", "4"].map((t) => item(t, "confirmed"));
    const v = visibleLens({ decisions: many, differently: many, drawnFrom: "x" })!;
    expect(v.decisions.length).toBe(3);
    expect(v.differently.length).toBe(2);
  });
});

describe("Projects", () => {
  it("renders every project as an article with one outbound title link", () => {
    render(<Projects />);
    PROJECTS.forEach((p) => {
      expect(
        screen.getByRole("link", { name: new RegExp(p.title, "i") })
      ).toHaveAttribute("href", p.href);
    });
    expect(document.querySelectorAll("article.projects__card").length).toBe(
      PROJECTS.length
    );
  });

  it("keeps lenses closed by default and never renders todo text", () => {
    render(<Projects />);
    document
      .querySelectorAll("details.projects__lens")
      .forEach((d) => expect(d).not.toHaveAttribute("open"));
    expect(document.body.textContent).not.toMatch(/UTC date|success signal/i);
  });

  it("puts the Claude line on only Finnder, AI-Native Marketing and Five Days", () => {
    const withClaude = PROJECTS.filter((p) => p.lens?.claude?.confidence !== undefined && p.lens.claude.confidence !== "todo")
      .map((p) => p.title)
      .sort();
    expect(withClaude).toEqual(
      ["AI-Native Marketing", "Finnder", "Five Days of Product"].sort()
    );
  });

  it("does not reuse the Vow deck scores", () => {
    render(<Projects />);
    expect(document.body.textContent).not.toMatch(/Design quality|92/);
  });
});
