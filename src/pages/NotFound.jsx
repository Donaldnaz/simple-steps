import { useEffect } from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found — Simple Steps";
  }, []);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Missing page</p>
        <h1>This page is not on the site.</h1>
        <p className="deck">The services, country guides, and inquiry are still available from the menu.</p>
      </header>
      <p className="page-follow">
        <Link className="button button-primary" to="/">
          Back to the home page
        </Link>
      </p>
    </div>
  );
}
