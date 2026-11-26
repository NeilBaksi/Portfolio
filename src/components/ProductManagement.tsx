import { HiArrowUpRight } from "react-icons/hi2";
import type { CaseStudyCard } from "../types/portfolio";
import {
  CASE_STUDIES,
  LAB_CARDS,
  LAB_HUB,
  PM_HUB,
} from "../data/productManagement";
import "./styles/ProductManagement.css";

const Card = ({ c, i }: { c: CaseStudyCard; i: number }) => (
  <li className="pm__item">
    <article className="pm__card">
      <span className="pm__num" aria-hidden="true">
        {String(i + 1).padStart(2, "0")}
      </span>
      <div className="pm__body">
        <p className="pm__kicker">{c.kicker}</p>
        <h3 className="pm__name">
          <a
            className="pm__link"
            href={c.href}
            target="_blank"
            rel="noreferrer noopener"
          >
            {c.title}
            <HiArrowUpRight className="pm__arrow" aria-hidden="true" />
          </a>
        </h3>
        <p className="pm__summary">{c.summary}</p>
        <p className="pm__role">{c.role}</p>
        <p className="pm__disclosure">
          <span className="pm__badge">{c.disclosureBadge}</span>
          {c.disclosure}
        </p>
        {c.links.length > 0 && (
          <ul className="pm__links" role="list">
            {c.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noreferrer noopener">
                  {l.label} ↗
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  </li>
);

const ProductManagement = () => (
  <section
    className="pm pm-section"
    id="product-management"
    aria-labelledby="pm-title"
  >
    <div className="pm-container section-container">
      <header className="pm__header">
        <h2 className="pm__title" id="pm-title">
          Product <span>Management</span>
        </h2>
        <p className="pm__intro">
          Two pieces of coursework from Digital Product Management at Melbourne
          Business School: a solo PRD and a team proposal. Each page says
          plainly which research was simulated.
        </p>
      </header>

      <ul className="pm__grid" role="list">
        {CASE_STUDIES.map((c, i) => (
          <Card key={c.slug} c={c} i={i} />
        ))}
      </ul>

      <p className="pm__hub">
        Both case studies live on{" "}
        <a href={PM_HUB.href} target="_blank" rel="noreferrer noopener">
          {PM_HUB.label}
        </a>
        , a companion site for the course.
      </p>

      <header className="pm__header">
        <h3 className="pm__title" id="lab-title">
          Product <span>Lab</span>
        </h3>
        <p className="pm__intro">
          Four independent pieces on AI features and experiments. Each claim
          links to a source, and inferences and opinions are labelled.
        </p>
      </header>

      <ul className="pm__grid" role="list" aria-labelledby="lab-title">
        {LAB_CARDS.map((c, i) => (
          <Card key={c.slug} c={c} i={CASE_STUDIES.length + i} />
        ))}
      </ul>

      <p className="pm__hub">
        All four live on{" "}
        <a href={LAB_HUB.href} target="_blank" rel="noreferrer noopener">
          {LAB_HUB.label}
        </a>
        .
      </p>
    </div>
  </section>
);

export default ProductManagement;
