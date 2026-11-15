import { useEffect } from "react";
import { Link } from "react-router-dom";
import { audiences, countries, processSteps, services } from "../data/content";

export default function Home() {
  useEffect(() => {
    document.title = "Simple Steps — Study and travel abroad";
  }, []);

  const primary = countries.filter((country) => country.role === "Primary");

  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <p className="eyebrow">Student visas and admissions</p>
          <h1>A clear path to study in the United States or Canada.</h1>
          <p className="deck">
            Simple Steps helps you process the admission and the visa package, then prepare for the trip. The United States and Canada are the focus. Other countries are available when that plan is the right one.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/inquiry">
              Start an inquiry
            </Link>
            <Link className="button button-ghost" to="/how-it-works">
              See how it works
            </Link>
          </div>
        </div>
        <aside className="hero-panel" aria-label="Main destinations">
          <p className="panel-kicker">Main focus</p>
          {primary.map((country, index) => (
            <article key={country.id} className="panel-country">
              <p className="panel-index">0{index + 1}</p>
              <h2>
                <Link to={`/countries#${country.id}`}>{country.name}</Link>
              </h2>
              <p>{country.summary}</p>
              <Link className="text-link" to={`/inquiry?country=${country.inquiry}`}>
                Start with {country.name}
              </Link>
            </article>
          ))}
        </aside>
      </section>

      <p className="wrap hero-index">
        Admissions · United States · Canada · Other countries · Travel support
      </p>

      <section className="band">
        <div className="wrap">
          <div className="section-head">
            <h2>What we prepare</h2>
            <Link className="text-link" to="/services">
              All services
            </Link>
          </div>
          <div className="service-index">
            {services.map((service) => (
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
          <h2>Three steps</h2>
          <Link className="text-link" to="/how-it-works">
            The full process
          </Link>
        </div>
        <ol className="process-list">
          {processSteps.map((step) => (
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
          <h2>Who comes to Simple Steps</h2>
          <div className="audience-grid">
            {audiences.map((audience) => (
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
          <h2>Tell us the country and the goal.</h2>
          <p>We follow up by email, phone, or WhatsApp, using the method you choose.</p>
        </div>
        <Link className="button button-copper" to="/inquiry">
          Start an inquiry
        </Link>
      </section>
    </>
  );
}
