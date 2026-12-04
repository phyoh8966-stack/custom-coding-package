"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };
const weddingTime = new Date("2026-12-20T17:30:00+06:30").getTime();

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, weddingTime - Date.now());
  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export function Countdown() {
  const [time, setTime] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const { t } = useLanguage();

  useEffect(() => {
    const update = () => setTime(getTimeLeft());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const values = [
    [time.days, t("DAYS", "ရက်")],
    [time.hours, t("HOURS", "နာရီ")],
    [time.minutes, t("MINUTES", "မိနစ်")],
    [time.seconds, t("SECONDS", "စက္ကန့်")],
  ] as const;

  return (
    <section className="section-shell countdown-section" id="countdown">
      <svg className="column-art column-left" viewBox="0 0 100 300" fill="none" aria-hidden="true">
        <path d="M25 295h50M30 286h40M36 279h28V71H36zM28 66h44v8H28zM34 59h32l-7-14H41zM24 40c13 3 19 12 21 24m31-24c-13 3-19 12-21 24M48 174c-21-24-20-42 3-55 18 18 16 35-3 55Zm4-36c15-24 31-31 48-21-8 26-24 34-48 21Z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M51 137c-5 37-3 79 1 120m-1-80c-12-8-18-18-20-31m22 22c14-8 23-19 29-33" stroke="currentColor" strokeWidth="1"/>
      </svg>
      <svg className="column-art column-right" viewBox="0 0 100 300" fill="none" aria-hidden="true">
        <path d="M25 295h50M30 286h40M36 279h28V71H36zM28 66h44v8H28zM34 59h32l-7-14H41zM24 40c13 3 19 12 21 24m31-24c-13 3-19 12-21 24M48 174c-21-24-20-42 3-55 18 18 16 35-3 55Zm4-36c15-24 31-31 48-21-8 26-24 34-48 21Z" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M51 137c-5 37-3 79 1 120m-1-80c-12-8-18-18-20-31m22 22c14-8 23-19 29-33" stroke="currentColor" strokeWidth="1"/>
      </svg>
      <div className="section-inner countdown-wrap">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="crest">M <span style={{ font: "italic 20px var(--script)" }}>&</span> M</div>
          <p className="eyebrow">{t("Until we say I do", "မင်္ဂလာပွဲအထိ")}</p>
          <h2 className="section-title">{t("The countdown", "ရေတွက်ခြင်း")}</h2>
          <p className="countdown-subtitle">{t("OUR SPECIAL DAY IS HERE", "ကျွန်ုပ်တို့၏ အထူးနေ့")}</p>
          <div className="ornament">✳</div>
          <div className="countdown-cards" aria-live="polite">
            {values.map(([value, label]) => (
              <div className="count-card" key={label}>
                <span className="count-number">{String(value).padStart(2, "0")}</span>
                <span className="count-label">{label}</span>
              </div>
            ))}
          </div>
          <p className="burmese" style={{ marginTop: 26, color: "var(--green-light)", fontSize: 14 }}>
            {t("Sunday · 20 December 2026 · 5:30 in the evening", "တနင်္ဂနွေ · ၂၀ ဒီဇင်ဘာ ၂၀၂၆ · ညနေ ၅:၃၀")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
