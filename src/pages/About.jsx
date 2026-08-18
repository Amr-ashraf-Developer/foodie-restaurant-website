import {
  Heart,
  Utensils,
  Users,
  Award,
} from "lucide-react";

import { Link } from "react-router-dom";

import { useLanguage } from "../context/LanguageContext";

function About() {
  const { t } = useLanguage();

  return (
    <main className="page">

      <section className="page-header">

        <span>
          {t(
            "about",
            "titleSmall"
          )}
        </span>

        <h1>
          {t(
            "about",
            "title"
          )}
        </h1>

        <p>
          {t(
            "about",
            "description"
          )}
        </p>

      </section>


      <section className="about-container">

        <div className="about-image">

          <img
            src="/images/chicken.jpg"
            alt="Food"
          />

        </div>


        <div className="about-content">

          <span>
            {t(
              "about",
              "story"
            )}
          </span>

          <h2>
            {t(
              "about",
              "heading"
            )}
          </h2>

          <p>
            {t(
              "about",
              "paragraph1"
            )}
          </p>

          <p>
            {t(
              "about",
              "paragraph2"
            )}
          </p>

          <Link
            to="/menu"
            className="primary-btn"
          >
            {t(
              "about",
              "explore"
            )}
          </Link>

        </div>

      </section>


      <section className="about-stats">

        <div className="stat-card">

          <Utensils />

          <strong>
            50+
          </strong>

          <span>
            {t(
              "about",
              "dishes"
            )}
          </span>

        </div>


        <div className="stat-card">

          <Users />

          <strong>
            10K+
          </strong>

          <span>
            {t(
              "about",
              "customers"
            )}
          </span>

        </div>


        <div className="stat-card">

          <Award />

          <strong>
            5+
          </strong>

          <span>
            {t(
              "about",
              "experience"
            )}
          </span>

        </div>


        <div className="stat-card">

          <Heart />

          <strong>
            100%
          </strong>

          <span>
            {t(
              "about",
              "love"
            )}
          </span>

        </div>

      </section>

    </main>
  );
}

export default About;