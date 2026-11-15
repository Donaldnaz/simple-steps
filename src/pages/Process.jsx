import { useEffect } from "react";
import { Link } from "react-router-dom";
import { processSteps } from "../data/content";

export default function Process() {
  useEffect(() => {
    document.title = "How it works — Simple Steps";
  }, []);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">How it works</p>
        <h1>Consult, prepare, then submit.</h1>
        <p className="deck">
          Every file moves in the same three steps. You always know what you are bringing and what Simple Steps is doing with it.
        </p>
      </header>
      <ol className="process-detail">
        {processSteps.map((step) => (
          <li key={step.number} id={`step-${step.number}`}>
            <p className="process-num">{step.number}</p>
            <div>
              <h2>{step.title}</h2>
              <p>{step.summary}</p>
              <div className="step-split">
                <article>
                  <h3>You bring</h3>
                  <p>{step.youBring}</p>
                </article>
                <article>
                  <h3>We do</h3>
                  <p>{step.weDo}</p>
                </article>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          Start an inquiry
        </Link>
      </p>
    </div>
  );
}
