import { ScrollTrigger } from "gsap/ScrollTrigger";
import { visibleLens } from "../data/lens";
import type { ProductLens as ProductLensData } from "../types/portfolio";

const ProductLens = ({ lens }: { lens?: ProductLensData }) => {
  const v = visibleLens(lens);
  if (!v) return null;

  return (
    <details
      className="projects__lens"
      onToggle={() => ScrollTrigger.refresh()}
    >
      <summary className="projects__lens-summary">
        <span>Product decisions</span>
        <span className="projects__lens-plus" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="projects__lens-body">
        <dl className="projects__lens-list">
          {v.problem && (
            <div className="projects__lens-row">
              <dt>Problem</dt>
              <dd>{v.problem.text}</dd>
            </div>
          )}
          {v.audience && (
            <div className="projects__lens-row">
              <dt>For</dt>
              <dd>{v.audience.text}</dd>
            </div>
          )}
          <div className="projects__lens-row">
            <dt>Decisions and trade-offs</dt>
            <dd>
              <ul className="projects__lens-decisions" role="list">
                {v.decisions.map((d) => (
                  <li key={d.text}>
                    {d.text}
                    {d.tradeoff && (
                      <span className="projects__lens-tradeoff">
                        Trade-off: {d.tradeoff}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
          {v.differently.length > 0 && (
            <div className="projects__lens-row">
              <dt>What I'd do differently</dt>
              <dd>
                {v.differently.map((d) => (
                  <p key={d.text}>{d.text}</p>
                ))}
              </dd>
            </div>
          )}
        </dl>
        {v.claude && <p className="projects__lens-claude">{v.claude.text}</p>}
        <p className="projects__lens-source">Drawn from: {v.drawnFrom}</p>
      </div>
    </details>
  );
};

export default ProductLens;
