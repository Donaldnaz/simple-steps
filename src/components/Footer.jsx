import { Link } from "react-router-dom";
import { contact } from "../data/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Simple Steps</p>
          <p className="footer-tag">
            Admissions and visa packages for study and travel abroad. The United States and Canada come first.
          </p>
        </div>
        <div>
          <p className="footer-label">Talk to us</p>
          <ul className="footer-list">
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </li>
            <li>
              <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp {contact.whatsappDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-label">On this site</p>
          <ul className="footer-list">
            <li>
              <Link to="/services">Services</Link>
            </li>
            <li>
              <Link to="/countries">Countries</Link>
            </li>
            <li>
              <Link to="/how-it-works">How it works</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/inquiry">Start an inquiry</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="footer-note">Admissions, student visas, and travel support.</p>
      </div>
    </footer>
  );
}
