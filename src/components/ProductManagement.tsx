import { HiArrowUpRight } from "react-icons/hi2";
import { CASE_STUDIES, PM_HUB } from "../data/productManagement";
import "./styles/ProductManagement.css";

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
          <li key={c.slug} className="pm__item">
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
                <ul className="pm__links" role="list">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ul>

      <p className="pm__hub">
        Both case studies live on{" "}
        <a href={PM_HUB.href} target="_blank" rel="noreferrer noopener">
          {PM_HUB.label}
        </a>
        , a companion site for the course.
      </p>
    </div>
  </section>
);

export default ProductManagement;
