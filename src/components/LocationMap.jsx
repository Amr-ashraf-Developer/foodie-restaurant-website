import { useLanguage } from "../context/LanguageContext";

function LocationMap() {
  const { language, t } = useLanguage();
  const query = language === "de" ? "Berlin, Deutschland" : "Cairo, Egypt";
  return (
    <section className="location-map">
      <iframe
        title={t("contact", "mapTitle")}
        src={`https://www.google.com/maps?q=${encodeURIComponent(query)}&z=12&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
export default LocationMap;
