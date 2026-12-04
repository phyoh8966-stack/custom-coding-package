"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export function Venue() {
  const { t } = useLanguage();

  return (
    <section className="section-shell venue-section" id="venue">
      <motion.div
        className="section-inner venue-layout"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
      >
        <div className="venue-visual" aria-label="A tranquil lakeside hotel garden">
          <div
            className="venue-photo"
            role="img"
            aria-label="Inya Lake Hotel, Yangon"
            style={{
              backgroundImage: 'url("/venue.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
        </div>
        <div className="venue-copy">
          <p className="eyebrow">{t("A beautiful setting", "လှပသော မင်္ဂလာနေရာ")}</p>
          <h2 className="section-title">{t("The", "မင်္ဂလာ")} <em>{t("venue", "နေရာ")}</em></h2>
          <div className="gold-rule" style={{ margin: "21px 0" }} />
          <h3 className="venue-heading">Inya Lake Hotel</h3>
          <p className="venue-address">
            {t("Grand Ballroom & Lakeside Lawn", "Grand Ballroom နှင့် Lakeside Lawn")}
            <br />Yangon, Myanmar
          </p>
          <p className="venue-mm burmese">အင်းယားလိတ်ဟိုတယ်၊ ရန်ကုန်မြို့</p>
          <a
            className="map-link"
            href="https://maps.google.com/?q=Inya+Lake+Hotel+Yangon"
            target="_blank"
            rel="noreferrer"
          >
            {t("Open in Google Maps", "Google Maps တွင် ကြည့်ရန်")} <ArrowUpRight size={14} strokeWidth={1.5} />
          </a>
        </div>
      </motion.div>
    </section>
  );
}