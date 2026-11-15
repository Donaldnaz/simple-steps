import { useEffect } from "react";
import { Link } from "react-router-dom";
import { countries } from "../data/content";

export default function Countries() {
  useEffect(() => {
    document.title = "Countries — Simple Steps";
  }, []);

  const primary = countries.filter((country) => country.role === "Primary");
  const other = countries.filter((country) => country.role !== "Primary");

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Countries</p>
        <h1>United States and Canada first.</h1>
        <p className="deck">
          Most files we open are for study in the United States or Canada. Other destinations stay available when the country is already decided.
        </p>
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
                Start a {country.name} inquiry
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
                Name another country
              </Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
