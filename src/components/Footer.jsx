import { Link } from "react-router-dom";
import { contact } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";

export default function Footer() {
  const { copy } = useI18n();

  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Simple Steps 356</p>
          <p className="footer-tag">{copy.footer.tagline}</p>
        </div>
        <div>
          <p className="footer-label">{copy.footer.talk}</p>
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
          <p className="footer-label">{copy.footer.onSite}</p>
          <ul className="footer-list">
            <li>
              <Link to="/services">{copy.nav.services}</Link>
            </li>
            <li>
              <Link to="/countries">{copy.nav.countries}</Link>
            </li>
            <li>
              <Link to="/how-it-works">{copy.nav.process}</Link>
            </li>
            <li>
              <Link to="/about">{copy.nav.about}</Link>
            </li>
            <li>
              <Link to="/inquiry">{copy.nav.inquiry}</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="wrap">
        <p className="footer-note">{copy.footer.note}</p>
      </div>
    </footer>
  );
}
