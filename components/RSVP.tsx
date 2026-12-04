"use client";

import { useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

export function RSVP() {
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [submitted, setSubmitted] = useState(false);
  const { language, t } = useLanguage();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (attending === "yes") {
      confetti({
        particleCount: 90,
        spread: 65,
        origin: { y: 0.66 },
        colors: ["#b8924a", "#2e4a3e", "#f3ece0", "#ddc58e"],
      });
    }
  }

  return (
    <section className="section-shell" id="rsvp">
      <div className="section-inner rsvp-shell">
        <motion.div
          className="rsvp-aside"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">{t("We saved you a seat", "သင့်အတွက် နေရာလေး ပြင်ဆင်ထားပါတယ်")}</p>
          <h2 className="section-title">Répondez<br /><em>s’il vous plaît</em></h2>
          <div className="gold-rule" style={{ margin: "24px 0" }} />
          <p>{t("Kindly let us know if you can join our celebration.", "မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်မနိုင် အကြောင်းပြန်ပေးပါနော်။")}</p>
          <p className="burmese" style={{ color: "var(--green-light)", fontSize: 14 }}>
            {t("မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်မနိုင် အကြောင်းပြန်ပေးပါ။", "မင်္ဂလာပွဲသို့ တက်ရောက်နိုင်မနိုင် အကြောင်းပြန်ပေးပါ။")}
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.12 }}
        >
          {submitted ? (
            <div className="rsvp-success" role="status">
              <span className="crest">M <i style={{ font: "italic 20px var(--script)" }}>&</i> M</span>
              <h3>{attending === "yes" ? t("We can’t wait to celebrate!", "အတူတူပျော်ရွှင်ဖို့ မျှော်လင့်နေပါတယ်") : t("Thank you for letting us know", "အကြောင်းပြန်ပေးတဲ့အတွက် ကျေးဇူးတင်ပါတယ်")}</h3>
              <p>{t("Your response has been noted for this demo invitation.", "နမူနာဖိတ်စာအတွက် သင့်အကြောင်းပြန်ချက်ကို မှတ်သားထားပါတယ်။")}</p>
            </div>
          ) : (
            <form className="rsvp-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field full">
                  <label htmlFor="guest-name">{t("Your name", "အမည်")}</label>
                  <input id="guest-name" name="name" autoComplete="name" required placeholder={t("As it should appear on your place card", "သင့်အမည်ကို ရေးပေးပါ")} />
                </div>
                <div className="form-field full">
                  <label>{t("Will you join us?", "တက်ရောက်နိုင်ပါသလား")}</label>
                  <div className="attendance-group">
                    <button type="button" className={`attendance-pill${attending === "yes" ? " active" : ""}`} aria-pressed={attending === "yes"} onClick={() => setAttending("yes")}>
                      {t("Joyfully accepts", "တက်ရောက်ပါမည်")}
                    </button>
                    <button type="button" className={`attendance-pill${attending === "no" ? " active" : ""}`} aria-pressed={attending === "no"} onClick={() => setAttending("no")}>
                      {t("Regretfully declines", "မတက်ရောက်နိုင်ပါ")}
                    </button>
                  </div>
                </div>
                {attending === "yes" && (
                  <div className="form-field">
                    <label htmlFor="guest-count">{t("Number of guests", "ဧည့်သည်အရေအတွက်")}</label>
                    <select id="guest-count" name="guestCount" defaultValue="1">
                      {[1, 2, 3, 4].map((count) => <option value={count} key={count}>{count}</option>)}
                    </select>
                  </div>
                )}
                <div className={`form-field${attending === "no" ? "" : ""}`}>
                  <label htmlFor="phone">{t("Phone number", "ဖုန်းနံပါတ်")}</label>
                  <input id="phone" type="tel" name="phone" autoComplete="tel" placeholder="+95" />
                </div>
                <div className="form-field full">
                  <label htmlFor="wishes">{t("A note for the couple", "မောင်နှံအတွက် ဆုတောင်းစကား")}</label>
                  <textarea id="wishes" name="wishes" placeholder={t("Share a wish or a little note…", "ဆုတောင်းစကားလေး ရေးခဲ့ပါ…")} />
                </div>
              </div>
              <button className="rsvp-submit" type="submit">
                {language === "en" ? "Send our response" : "အကြောင်းပြန်ပေးပို့မည်"} · M & M
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
