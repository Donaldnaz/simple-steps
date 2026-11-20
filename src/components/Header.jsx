import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useI18n } from "../i18n/LanguageContext";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { lang, setLang, copy } = useI18n();
  const links = [
    { to: "/services", label: copy.nav.services },
    { to: "/countries", label: copy.nav.countries },
    { to: "/how-it-works", label: copy.nav.process },
    { to: "/about", label: copy.nav.about },
  ];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link to="/" className="brand">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">Simple Steps 356</span>
        </Link>
        <nav id="site-nav" className={open ? "site-nav is-open" : "site-nav"}>
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
          <Link to="/inquiry" className="button button-copper">
            {copy.nav.inquiry}
          </Link>
        </nav>
        <div className="header-tools">
          <div className="lang-switch" role="group" aria-label={copy.langLabel}>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
            <button type="button" aria-pressed={lang === "fr"} onClick={() => setLang("fr")}>
              FR
            </button>
          </div>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? copy.nav.close : copy.nav.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
