import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export default function NotFound() {
  const { copy } = useI18n();
  const page = copy.notFound;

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
      <p className="page-follow">
        <Link className="button button-primary" to="/">
          {page.home}
        </Link>
      </p>
    </div>
  );
}
