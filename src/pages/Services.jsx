import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export default function Services() {
  const { copy } = useI18n();
  const page = copy.servicesPage;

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
      <div className="detail-list">
        {copy.services.map((service) => (
          <article key={service.id} id={service.id}>
            <p className="kicker">{service.kicker}</p>
            <h2>{service.title}</h2>
            <p>{service.body}</p>
            <ul className="point-list">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <p className="disclaimer">{copy.disclaimer}</p>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          {copy.nav.inquiry}
        </Link>
      </p>
    </div>
  );
}
