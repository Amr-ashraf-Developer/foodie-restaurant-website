import { useState } from "react";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import LocationMap from "../components/LocationMap";

function Contact() {
  const { t } = useLanguage();

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      subject: "",
      message: "",
    });

  const [sent, setSent] =
    useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setSent(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <main className="page">

      <section className="page-header">

        <span>
          {t(
            "contact",
            "titleSmall"
          )}
        </span>

        <h1>
          {t(
            "contact",
            "title"
          )}
        </h1>

        <p>
          {t(
            "contact",
            "description"
          )}
        </p>

      </section>


      <section className="contact-container">

        <div className="contact-info">

          <h2>
            {t(
              "contact",
              "letsTalk"
            )}
          </h2>

          <p>
            {t(
              "contact",
              "info"
            )}
          </p>


          <div className="contact-item">

            <div className="contact-icon">
              <Phone size={22} />
            </div>

            <div>

              <h3>
                {t(
                  "contact",
                  "phone"
                )}
              </h3>

              <p>
                +20 100 123 4567
              </p>

            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              <Mail size={22} />
            </div>

            <div>

              <h3>
                {t(
                  "contact",
                  "email"
                )}
              </h3>

              <p>
                hello@foodie.com
              </p>

            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              <MapPin size={22} />
            </div>

            <div>

              <h3>
                {t(
                  "contact",
                  "address"
                )}
              </h3>

              <p>
                {t("contact", "location")}
              </p>

            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              <Clock size={22} />
            </div>

            <div>

              <h3>
                {t(
                  "contact",
                  "hours"
                )}
              </h3>

              <p>
                10:00 AM - 12:00 AM
              </p>

            </div>

          </div>

        </div>


        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          {sent && (
            <div className="success-message">
              {t(
                "contact",
                "success"
              )} 🎉
            </div>
          )}


          <div className="form-row">

            <div>

              <label>
                {t(
                  "contact",
                  "name"
                )}
              </label>

              <input
                type="text"
                name="name"
                placeholder={t(
                  "contact",
                  "namePlaceholder"
                )}
                value={formData.name}
                onChange={handleChange}
                required
              />

            </div>


            <div>

              <label>
                {t(
                  "contact",
                  "email"
                )}
              </label>

              <input
                type="email"
                name="email"
                placeholder={t(
                  "contact",
                  "emailPlaceholder"
                )}
                value={formData.email}
                onChange={handleChange}
                required
              />

            </div>

          </div>


          <label>
            {t(
              "contact",
              "subject"
            )}
          </label>

          <input
            type="text"
            name="subject"
            placeholder={t(
              "contact",
              "subjectPlaceholder"
            )}
            value={formData.subject}
            onChange={handleChange}
            required
          />


          <label>
            {t(
              "contact",
              "message"
            )}
          </label>

          <textarea
            name="message"
            rows="7"
            placeholder={t(
              "contact",
              "messagePlaceholder"
            )}
            value={formData.message}
            onChange={handleChange}
            required
          />


          <button
            type="submit"
            className="send-message-btn"
          >
            {t(
              "contact",
              "send"
            )}

            <Send size={18} />
          </button>

        </form>

      </section>


      <LocationMap />

    </main>
  );
}

export default Contact;