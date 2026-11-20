import { useEffect } from "react";
import { Link } from "react-router-dom";
import { fill } from "../i18n/copy";
import { useI18n } from "../i18n/LanguageContext";

export default function Home() {
  const { copy } = useI18n();
  const page = copy.home;

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  const primary = copy.countries.filter((country) => country.primary);

  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">{page.eyebrow}</p>
          <h1>{page.heading}</h1>
          <p className="deck">{page.deck}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/inquiry">
              {copy.nav.inquiry}
            </Link>
            <Link className="button button-ghost" to="/how-it-works">
              {page.how}
            </Link>
          </div>
        </div>
        <aside className="hero-panel" aria-label={page.panelLabel}>
          <p className="panel-kicker">{page.focus}</p>
          {primary.map((country, index) => (
            <article key={country.id} className="panel-country">
              <p className="panel-index">0{index + 1}</p>
              <h2>
                <Link to={`/countries#${country.id}`}>{country.name}</Link>
              </h2>
              <p>{country.summary}</p>
              <Link className="text-link" to={`/inquiry?country=${country.inquiry}`}>
                {fill(page.startWith, { name: country.name })}
              </Link>
            </article>
          ))}
        </aside>
      </section>

      <p className="wrap hero-index">{page.index}</p>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <h2>{page.prepare}</h2>
            <Link className="text-link" to="/services">
              {page.allServices}
            </Link>
          </div>
          <div className="service-index">
            {copy.services.map((service) => (
              <article key={service.id} className="service-index-item">
                <p className="kicker">{service.kicker}</p>
                <h3>
                  <Link to={`/services#${service.id}`}>{service.title}</Link>
                </h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="section-head">
          <h2>{page.steps}</h2>
          <Link className="text-link" to="/how-it-works">
            {page.fullProcess}
          </Link>
        </div>
        <ol className="process-list">
          {copy.processSteps.map((step) => (
            <li key={step.number}>
              <p className="process-num">{step.number}</p>
              <div>
                <h3>{step.title}</h3>
                <p>{step.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="band">
        <div className="wrap">
          <h2>{page.who}</h2>
          <div className="audience-grid">
            {copy.audiences.map((audience) => (
              <article key={audience.title}>
                <h3>{audience.title}</h3>
                <p>{audience.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap cta-band">
        <div>
          <h2>{page.cta}</h2>
          <p>{page.ctaText}</p>
        </div>
        <Link className="button button-copper" to="/inquiry">
          {copy.nav.inquiry}
        </Link>
      </section>
    </>
  );
}
