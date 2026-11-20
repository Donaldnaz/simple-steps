import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export default function About() {
  const { copy } = useI18n();
  const page = copy.aboutPage;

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
      <div className="about-copy">
        <p>{page.p1}</p>
        <p>{page.p2}</p>
      </div>
      <h2>{page.who}</h2>
      <div className="audience-grid">
        {copy.audiences.map((audience) => (
          <article key={audience.title}>
            <h3>{audience.title}</h3>
            <p>{audience.text}</p>
          </article>
        ))}
      </div>
      <h2>{page.how}</h2>
      <div className="practice-list">
        {copy.practices.map((practice) => (
          <article key={practice.title}>
            <h3>{practice.title}</h3>
            <p>{practice.text}</p>
          </article>
        ))}
      </div>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          {copy.nav.inquiry}
        </Link>
      </p>
    </div>
  );
}
