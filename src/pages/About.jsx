import { useEffect } from "react";
import { Link } from "react-router-dom";
import { audiences, practices } from "../data/content";

export default function About() {
  useEffect(() => {
    document.title = "About — Simple Steps";
  }, []);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">About</p>
        <h1>A desk for the admission and the visa package.</h1>
        <p className="deck">
          Simple Steps is a consultancy for people who want to study or travel abroad and want the paperwork handled in order.
        </p>
      </header>
      <div className="about-copy">
        <p>
          Clients come when a study plan needs both a university application and a visa file, or when a trip needs the documents around it kept straight. The United States and Canada are where most of that work sits. Other countries are part of the practice.
        </p>
        <p>
          Universities and embassies make the official decisions. The work here is the package and the sequence: what to gather, what to submit, and what to expect at the next appointment.
        </p>
      </div>
      <h2>Who we work with</h2>
      <div className="audience-grid">
        {audiences.map((audience) => (
          <article key={audience.title}>
            <h3>{audience.title}</h3>
            <p>{audience.text}</p>
          </article>
        ))}
      </div>
      <h2>How a file is handled</h2>
      <div className="practice-list">
        {practices.map((practice) => (
          <article key={practice.title}>
            <h3>{practice.title}</h3>
            <p>{practice.text}</p>
          </article>
        ))}
      </div>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          Start an inquiry
        </Link>
      </p>
    </div>
  );
}
