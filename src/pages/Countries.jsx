import { useEffect } from "react";
import { Link } from "react-router-dom";
import { fill } from "../i18n/copy";
import { useI18n } from "../i18n/LanguageContext";

export default function Countries() {
  const { copy } = useI18n();
  const page = copy.countriesPage;

  useEffect(() => {
    document.title = page.title;
  }, [page.title]);

  const primary = copy.countries.filter((country) => country.primary);
  const other = copy.countries.filter((country) => !country.primary);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.heading}</h1>
        <p className="deck">{page.deck}</p>
      </header>
      <div className="detail-list">
        {primary.map((country) => (
          <article key={country.id} id={country.id}>
            <p className="kicker">{country.role}</p>
            <h2>{country.name}</h2>
            <p>{country.body}</p>
            <ul className="point-list">
              {country.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="page-follow">
              <Link className="text-link" to={`/inquiry?country=${country.inquiry}`}>
                {fill(page.start, { name: country.name })}
              </Link>
            </p>
          </article>
        ))}
      </div>
      <div className="detail-list detail-list-quiet">
        {other.map((country) => (
          <article key={country.id} id={country.id}>
            <p className="kicker">{country.role}</p>
            <h2>{country.name}</h2>
            <p>{country.body}</p>
            <ul className="point-list">
              {country.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="page-follow">
              <Link className="text-link" to={`/inquiry?country=${country.inquiry}`}>
                {page.other}
              </Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
