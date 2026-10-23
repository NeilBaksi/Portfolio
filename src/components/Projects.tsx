import type { IconType } from "react-icons";
import { HiArrowUpRight } from "react-icons/hi2";
import {
  SiReact,
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiSupabase,
  SiJavascript,
} from "react-icons/si";
import { PROJECTS } from "../data/projects";
import ProductLens from "./ProductLens";
import "./styles/Projects.css";

const TECH_ICONS: Record<string, { Icon: IconType; color: string }> = {
  React: { Icon: SiReact, color: "#61dafb" },
  TypeScript: { Icon: SiTypescript, color: "#3178c6" },
  Tailwind: { Icon: SiTailwindcss, color: "#06b6d4" },
  Vite: { Icon: SiVite, color: "#a259ff" },
  Supabase: { Icon: SiSupabase, color: "#3ecf8e" },
  JavaScript: { Icon: SiJavascript, color: "#f7df1e" },
};

const Projects = () => (
  <section className="projects projects-section" id="projects">
    <div className="projects-container section-container">
      <header className="projects__header">
        <h2 className="projects__title">
          My <span>Projects</span>
        </h2>
        <p className="projects__intro">
          I built these with an engineer's head on. Each one now has a short
          product read, written after my MBA from the commit history and
          READMEs. Where I can't show why I made a call, I've left it out.
        </p>
      </header>

      <ul className="projects__grid" role="list">
        {PROJECTS.map((p, i) => {
          const num = String(i + 1).padStart(2, "0");
          const iconEntries = p.tools
            .filter((t) => TECH_ICONS[t])
            .map((t) => ({ name: t, ...TECH_ICONS[t] }));
          return (
            <li key={p.title} className="projects__item">
              <article className="projects__card">
                <span className="projects__num" aria-hidden="true">
                  {num}
                </span>
                <div className="projects__body">
                  <h3 className="projects__name">
                    <a
                      className="projects__link"
                      href={p.href}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      {p.title}
                      {p.wip && <span className="projects__badge">WIP</span>}
                      <HiArrowUpRight
                        className="projects__arrow"
                        aria-hidden="true"
                      />
                    </a>
                  </h3>
                  <p className="projects__category">{p.category}</p>
                  {iconEntries.length > 0 && (
                    <div className="projects__stack" aria-label="Tech stack">
                      {iconEntries.map(({ name, Icon, color }) => (
                        <span
                          key={name}
                          className="projects__stack-icon"
                          title={name}
                          style={
                            { "--icon-color": color } as React.CSSProperties
                          }
                        >
                          <Icon aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                  )}
                  <ul className="projects__tools" role="list">
                    {p.tools.map((t) => (
                      <li key={t} className="projects__tool">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <ProductLens lens={p.lens} />
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  </section>
);

export default Projects;
