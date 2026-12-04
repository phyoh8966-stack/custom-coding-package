"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Send, Sparkles } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface Blessing {
  id: number;
  name: string;
  relation: string;
  relationMy: string;
  message: string;
  messageMy: string;
}

const initialBlessings: Blessing[] = [
  {
    id: 1,
    name: "U Kyaw Swar & Daw Khin Mar",
    relation: "Family Friends",
    relationMy: "မိသားစုမိတ်ဆွေ",
    message:
      "Wishing Min Thant Kyaw and May Thiri Maung a lifetime filled with warmth, laughter, and endless love. May your home always be blessed.",
    messageMy:
      "မင်းသန့်ကျော် နှင့် မေသီရိမောင် တို့ ဇနီးမောင်နှံ အိုအောင်မင်းအောင် ပေါင်းသင်းရပြီး ပျော်ရွှင်ချမ်းမြေ့သော မိသားစုဘဝလေးကို ပိုင်ဆိုင်နိုင်ပါစေကြောင်း ဆုမွန်ကောင်းတောင်းအပ်ပါသည်။",
  },
  {
    id: 2,
    name: "Dr. Aye Chan Moe",
    relation: "Bride's Best Friend",
    relationMy: "သတို့သမီး၏ သူငယ်ချင်း",
    message:
      "Seeing the two of you together is pure magic. Counting down the days until we celebrate your forever at Inya Lake!",
    messageMy:
      "နှစ်ယောက်အတူ ရှိနေတဲ့ပုံရိပ်လေးတွေက တကယ်ကို ကြည်နူးစရာပါပဲ။ အင်းယားလိတ်ဟိုတယ်မှာ အတူတူ ဂုဏ်ပြုပေးဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။",
  },
  {
    id: 3,
    name: "Ko Htet Aung & Su Myat",
    relation: "Groom's Colleagues",
    relationMy: "သတို့သား၏ လုပ်ဖော်ကိုင်ဖက်",
    message:
      "Congratulations on finding your forever person! Wishing you both boundless happiness on every new adventure ahead.",
    messageMy:
      "ဘဝလက်တွဲဖော်ကောင်းကို ရှာဖွေတွေ့ရှိသွားတဲ့အတွက် ဂုဏ်ယူပါတယ်။ ရှေ့ဆက်ရမယ့် ခရီးလမ်းတိုင်းမှာ ပျော်ရွှင်မှုတွေ အပြည့်အဝ ရရှိပါစေ။",
  },
];

export function BlessingMessage() {
  const { language, t } = useLanguage();
  const [blessings, setBlessings] = useState<Blessing[]>(initialBlessings);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAddBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;

    const newEntry: Blessing = {
      id: Date.now(),
      name: name.trim(),
      relation: relation.trim() || "Wedding Guest",
      relationMy: relation.trim() || "မင်္ဂလာဧည့်သည်တော်",
      message: text.trim(),
      messageMy: text.trim(),
    };

    setBlessings([newEntry, ...blessings]);
    setName("");
    setRelation("");
    setText("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      id="blessings"
      className="section-shell border-t border-[#E5DCCB]/70 bg-[#F3ECE0]/60 py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="eyebrow">
            {t("Words of love & prayers", "မေတ္တာပို့သ ဆုတောင်းစကားများ")}
          </p>
          <h2 className="section-title">
            {t("Blessing", "ဆုတောင်း")} <em>{t("messages", "မေတ္တာစာ")}</em>
          </h2>
          <div className="gold-rule mx-auto my-5" />
          <p className="mx-auto max-w-xl text-sm text-[#5E5248]">
            {t(
              "Leave a heartfelt note for the couple as they begin their new chapter together.",
              "ဘဝခရီးသစ် စတင်မည့် ဇနီးမောင်နှံအတွက် အမှတ်တရ ဆုတောင်းစကားလေး ချန်ထားပေးခဲ့ပါ။"
            )}
          </p>
        </motion.div>

        {/* Quick Blessing Input Form */}
        <motion.form
          onSubmit={handleAddBlessing}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-10 max-w-2xl rounded-2xl border border-[#DFD4C0] bg-[#FAF7F0] p-6 shadow-[0_14px_34px_rgba(42,33,28,0.05)] sm:p-8"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#6E6054]">
                {t("Your Name *", "သင့်အမည် *")}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("e.g. U Aung Kyaw", "ဥပမာ - ဦးအောင်ကျော်")}
                className="w-full rounded-xl border border-[#DFD4C0] bg-white/80 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#B8924A]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#6E6054]">
                {t("Relation (Optional)", "တော်စပ်ပုံ (ထည့်လိုကထည့်ရန်)")}
              </label>
              <input
                type="text"
                value={relation}
                onChange={(e) => setRelation(e.target.value)}
                placeholder={t("e.g. Friend / Colleague", "ဥပမာ - သူငယ်ချင်း / မိတ်ဆွေ")}
                className="w-full rounded-xl border border-[#DFD4C0] bg-white/80 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#B8924A]"
              />
            </div>
          </div>

          <div className="mt-4">
            <label className="mb-1.5 block text-xs uppercase tracking-[0.14em] text-[#6E6054]">
              {t("Your Blessing Message *", "ဆုတောင်းစကား *")}
            </label>
            <textarea
              rows={3}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t(
                "Write your warm wishes for Min Thant Kyaw & May Thiri Maung...",
                "မင်းသန့်ကျော် နှင့် မေသီရိမောင် တို့အတွက် ဆုတောင်းစကား ရေးသားပါ..."
              )}
              className="w-full rounded-xl border border-[#DFD4C0] bg-white/80 px-4 py-2.5 text-sm text-[#2A211C] outline-none transition focus:border-[#B8924A]"
            />
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            {submitted ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#2E4A3E]">
                <Sparkles size={14} />
                {t(
                  "Thank you! Your blessing has been posted.",
                  "ကျေးဇူးတင်ပါသည် — သင့်ဆုတောင်းစာကို ထည့်သွင်းပြီးပါပြီ။"
                )}
              </span>
            ) : (
              <span className="text-xs text-[#8A7B6D]">
                {t("Displayed on the wedding wall", "မင်္ဂလာဆုတောင်းနံရံတွင် ဖော်ပြပေးပါမည်")}
              </span>
            )}

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#2E4A3E] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF7F0] transition hover:bg-[#233930]"
            >
              <Send size={13} />
              {t("Send Blessing", "ဆုတောင်းစာပို့မည်")}
            </button>
          </div>
        </motion.form>

        {/* Blessing Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {blessings.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E2D7C3] bg-[#FAF7F0] p-6 shadow-[0_10px_26px_rgba(42,33,28,0.04)]"
            >
              <div>
                <div className="mb-3 flex items-center justify-between text-[#B8924A]">
                  <span className="font-serif text-3xl leading-none">“</span>
                  <Heart size={14} className="fill-[#B8924A]/20" />
                </div>
                <p
                  className={`text-sm text-[#3B312B] ${
                    language === "my" ? "leading-[1.8]" : "leading-relaxed"
                  }`}
                >
                  {language === "en" ? item.message : item.messageMy}
                </p>
              </div>

              <div className="mt-5 border-t border-[#EAE0CE] pt-3.5">
                <p className="font-serif text-base font-semibold text-[#2A211C]">
                  {item.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#8B7A68]">
                  {language === "en" ? item.relation : item.relationMy}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}