import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export default function Process() {
  const { copy } = useI18n();
  const page = copy.processPage;

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.heading}</h1>
        <p className="deck">{page.deck}</p>
      </header>
      <ol className="process-detail">
        {copy.processSteps.map((step) => (
          <li key={step.number} id={`step-${step.number}`}>
            <p className="process-num">{step.number}</p>
            <div>
              <h2>{step.title}</h2>
              <p>{step.summary}</p>
              <div className="step-split">
                <article>
                  <h3>{page.youBring}</h3>
                  <p>{step.youBring}</p>
                </article>
                <article>
                  <h3>{page.weDo}</h3>
                  <p>{step.weDo}</p>
                </article>
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          {copy.nav.inquiry}
        </Link>
      </p>
    </div>
  );
}
