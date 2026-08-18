import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  MapPin,
  Utensils,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-column">

          <div className="footer-logo">

            <Utensils size={28} />

            <h2>
              Foodie
            </h2>

          </div>

          <p>
            {t(
              "footer",
              "description"
            )}
          </p>

          <div className="social-links">

            <a href="#" aria-label="Facebook">
              f
            </a>

            <a href="#" aria-label="Instagram">
              ◎
            </a>

            <a href="#" aria-label="Twitter">
              𝕏
            </a>

          </div>

        </div>


        <div className="footer-column">

          <h3>
            {t(
              "footer",
              "quickLinks"
            )}
          </h3>

          <Link to="/">
            {t("navbar", "home")}
          </Link>

          <Link to="/menu">
            {t("navbar", "menu")}
          </Link>

          <Link to="/about">
            {t("navbar", "about")}
          </Link>

          <Link to="/contact">
            {t("navbar", "contact")}
          </Link>

        </div>


        <div className="footer-column">

          <h3>
            {t(
              "footer",
              "customer"
            )}
          </h3>

          <Link to="/favorites">
            {t(
              "navbar",
              "favorites"
            )}
          </Link>

          <Link to="/cart">
            {t(
              "navbar",
              "cart"
            )}
          </Link>

          <Link to="/menu">
            {t(
              "footer",
              "orderFood"
            )}
          </Link>

        </div>


        <div className="footer-column">

          <h3>
            {t(
              "footer",
              "contact"
            )}
          </h3>

          <p className="footer-contact">

            <MapPin size={17} />

            <span>
              Cairo, Egypt
            </span>

          </p>

          <p className="footer-contact">

            <Phone size={17} />

            <span>
              +20 100 123 4567
            </span>

          </p>

          <p className="footer-contact">

            <Mail size={17} />

            <span>
              hello@foodie.com
            </span>

          </p>

        </div>

      </div>


      <div className="footer-bottom">

        <p>
          © 2026 Foodie.{" "}
          {t(
            "footer",
            "rights"
          )}
        </p>

        <p>
          {t(
            "footer",
            "madeWith"
          )} ❤️
        </p>

      </div>

    </footer>
  );
}

export default Footer;