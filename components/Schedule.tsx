"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export function Schedule() {
  const { t } = useLanguage();

  return (
    <section className="section-shell schedule-section" id="the-day">
      <motion.div
        className="section-inner schedule-layout"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
      >
        <div className="date-side">
          <p className="eyebrow">{t("A day to remember", "အမှတ်တရနေ့လေး")}</p>
          <h2 className="section-title">{t("The", "မင်္ဂလာ")} <em>{t("day", "နေ့")}</em></h2>
          <div className="date-lockup">
            <strong>20</strong>
            <span>DECEMBER 2026</span>
            <small>{t("SUNDAY", "တနင်္ဂနွေ")}</small>
          </div>
        </div>
        <div className="schedule-side">
          <div className="ornament">✳</div>
          <div className="schedule-card">
            <p className="eyebrow">{t("Please join us", "ကြွရောက်ချီးမြှင့်ပါရန်")}</p>
            <p className="schedule-time">5:30 <small style={{ fontSize: 16 }}>PM</small></p>
            <div className="gold-rule" />
            <p className="schedule-info">{t("Ceremony & Dinner Reception", "မင်္ဂလာအခမ်းအနားနှင့် ညစာစားပွဲ")}</p>
            <p className="schedule-note">{t("Celebration continues until 9:00 PM", "ည ၉:၀၀ နာရီအထိ ဆက်လက်ကျင်းပပါမည်")}</p>
            <p className="schedule-mm burmese">{t("ကျေးဇူးပြု၍ ညနေ ၅:၃၀ နာရီအရောက် ကြွရောက်ပေးပါ", "ကျေးဇူးပြု၍ ညနေ ၅:၃၀ နာရီအရောက် ကြွရောက်ပေးပါ")}</p>
          </div>
          <div className="ornament" style={{ marginTop: 24 }}>✳</div>
        </div>
      </motion.div>
    </section>
  );
}
