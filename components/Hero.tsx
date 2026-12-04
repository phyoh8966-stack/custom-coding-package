"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="hero">
      <svg className="hero-arch" viewBox="0 0 1000 800" fill="none" aria-hidden="true">
        <path d="M115 800V384C115 170 280 26 500 26s385 144 385 358v416" stroke="currentColor" strokeWidth="1"/>
        <path d="M137 800V391c0-202 153-342 363-342s363 140 363 342v409" stroke="currentColor" strokeWidth=".65" opacity=".65"/>
        <path d="M500 26c-44 42-69 93-71 148m71-148c45 38 71 87 76 147M124 584c41-42 53-86 36-132m703 132c-41-42-53-86-36-132" stroke="currentColor" strokeWidth="1"/>
        <path d="M427 174c-39-12-63-4-72 24 31 16 56 8 72-24Zm151-1c40-10 63 0 70 29-31 13-55 3-70-29ZM160 463c-35-16-59-11-72 15 28 20 54 15 72-15Zm681 0c35-16 59-11 72 15-28 20-54 15-72-15Z" stroke="currentColor" strokeWidth=".8"/>
        <path d="M357 198c26 16 48 36 66 64m226-89c-29 17-51 39-67 68M89 478c24 18 45 42 61 74m743-74c-24 18-45 42-61 74" stroke="currentColor" strokeWidth=".7"/>
      </svg>
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="hero-kicker">{t("A celebration of love", "ချစ်ခြင်းမေတ္တာ၏ ပွဲတော်")}</p>
        <div className="hero-divider" />
        <p className="hero-kicker" style={{ letterSpacing: ".34em" }}>
          {t("The wedding of", "မင်္ဂလာပွဲ")}
        </p>
        <h1 className="hero-names">
          Min Thant Kyaw <span className="hero-amp">&</span> May Thiri Maung
        </h1>
        <div className="hero-divider" />
        <p className="hero-date">
          {t("SUNDAY, 20 DECEMBER 2026", "တနင်္ဂနွေ၊ ၂၀ ဒီဇင်ဘာ ၂၀၂၆")}
        </p>
        <p className="hero-venue">Inya Lake Hotel · Yangon, Myanmar</p>
      </motion.div>
      <a className="scroll-cue" href="#countdown">
        <span>{t("Scroll", "အောက်သို့")}</span><i className="scroll-line" />
      </a>
    </section>
  );
}
