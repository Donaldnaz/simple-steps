import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import { useI18n } from "../i18n/LanguageContext";

export default function Layout() {
  const { copy } = useI18n();
  return (
    <>
      <a className="skip-link" href="#main">
        {copy.nav.skip}
      </a>
      <Header />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
