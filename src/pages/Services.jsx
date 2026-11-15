import { useEffect } from "react";
import { Link } from "react-router-dom";
import { disclaimer, services } from "../data/content";

export default function Services() {
  useEffect(() => {
    document.title = "Services — Simple Steps";
  }, []);

  return (
    <div className="wrap page">
      <header className="page-intro">
        <p className="eyebrow">Services</p>
        <h1>What we prepare</h1>
        <p className="deck">
          Admission, the student visa package, and the travel that follows. The United States and Canada are the main files. Other countries use the same routine.
        </p>
      </header>
      <div className="detail-list">
        {services.map((service) => (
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
      <p className="disclaimer">{disclaimer}</p>
      <p className="page-follow">
        <Link className="button button-primary" to="/inquiry">
          Start an inquiry
        </Link>
      </p>
    </div>
  );
}
