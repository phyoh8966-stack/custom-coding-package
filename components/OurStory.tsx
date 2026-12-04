"use client";

import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

const chapters = [
  {
    title: "First Meet",
    myanmar: "ပထမဆုံးတွေ့ဆုံခြင်း",
    englishCopy: "A familiar smile in a crowded room, and suddenly the evening felt like it was meant just for us.",
    burmeseCopy: "လူများကြားက အပြုံးတစ်ပွင့်၊ ကျွန်ုပ်တို့အတွက်သာ ရည်ရွယ်ထားသလို ခံစားရသော ညနေခင်းတစ်ခု။",
    rotate: -3,
  },
  {
    title: "The Proposal",
    myanmar: "လက်ထပ်ခွင့်တောင်းခြင်း",
    englishCopy: "Under a sky full of little lights, one question turned our favourite story into our forever.",
    burmeseCopy: "ကြယ်ရောင်စုံညက မေးခွန်းတစ်ခုဖြင့် ကျွန်ုပ်တို့၏ အချစ်ဇာတ်လမ်းကို ထာဝရဖြစ်စေခဲ့သည်။",
    rotate: 2,
  },
  {
    title: "Forever Begins",
    myanmar: "ထာဝရအတွက် စတင်ခြင်း",
    englishCopy: "Now, with our favourite people beside us, we begin the loveliest chapter yet.",
    burmeseCopy: "ချစ်ခင်ရသူများနှင့်အတူ အလှပဆုံး အခန်းသစ်ကို ယခုစတင်ပါမည်။",
    rotate: -1,
  },
];

export function OurStory() {
  const { language, t } = useLanguage();

  return (
    <section className="section-shell story-section" id="our-story">
      <div className="section-inner">
        <motion.header
          style={{ textAlign: "center" }}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="eyebrow">{t("A little bit of us", "ကျွန်ုပ်တို့၏ အမှတ်တရ")}</p>
          <h2 className="section-title">{t("Our", "တို့၏")} <em>{t("story", "အချစ်ဇာတ်လမ်း")}</em></h2>
          <p className="story-intro">
            {t("Every love story is beautiful, but ours is the one we treasure most.", "အချစ်ဇာတ်လမ်းတိုင်း လှပပါတယ်၊ ကျွန်ုပ်တို့ရဲ့ ဇာတ်လမ်းလေးကိုတော့ အမြတ်နိုးဆုံးပါ။")}
          </p>
        </motion.header>
        <div className="story-grid">
          {chapters.map((chapter, index) => (
            <motion.article
              className="story-card"
              key={chapter.title}
              initial={{ opacity: 0, y: 38, rotate: chapter.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: chapter.rotate }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
            >
              <div className="polaroid">
                <div className="story-image" role="img" aria-label={`${chapter.title} memory`} />
                <p className="story-caption">{language === "en" ? chapter.title : chapter.myanmar}</p>
              </div>
              <p className="story-copy">{chapter.englishCopy}</p>
              <p className="story-copy-mm burmese">{chapter.burmeseCopy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
