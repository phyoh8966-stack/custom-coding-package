"use client";

import { motion } from "framer-motion";
import { Feather, Heart } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export function LoveNote() {
  const { language, t } = useLanguage();

  return (
    <section
      id="love-note"
      className="section-shell border-t border-[#E5DCCB]/70 bg-[#FAF7F0] py-20 px-4 sm:px-6"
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
            {t("From our hearts to yours", "ရင်တွင်းဖြစ် အမှတ်တရ စကားလွှာ")}
          </p>
          <h2 className="section-title">
            {t("Love", "အချစ်")} <em>{t("notes", "စာလွှာ")}</em>
          </h2>
          <div className="gold-rule mx-auto my-5" />
        </motion.div>

        {/* Two Vow / Love Note Cards */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Groom's Note */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-2xl border border-[#DFD4C0] bg-[#F3ECE0]/65 p-8 shadow-[0_14px_34px_rgba(42,33,28,0.05)] sm:p-10"
          >
            <div className="mb-5 flex items-center justify-between text-[#B8924A]">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                {t("Groom's Vow", "သတို့သား၏ ရင်တွင်းစကား")}
              </span>
              <Feather size={16} strokeWidth={1.5} />
            </div>

            <p
              className={`text-sm text-[#3B312B] sm:text-[15px] ${
                language === "my"
                  ? "leading-[1.85] tracking-normal"
                  : "leading-relaxed italic"
              }`}
            >
              {language === "en"
                ? "“From the very first day our paths crossed, you became my calm in every storm and my greatest joy. On December 20, I promise to stand beside you, cherish every ordinary moment, and love you endlessly for all the days of our lives.”"
                : "“စတင်ဆုံတွေ့ခဲ့တဲ့ နေ့ရက်ကစပြီး မင်းဟာ ကိုယ့်ဘဝရဲ့ အငြိမ်းချမ်းဆုံး နားခိုရာနဲ့ အကြီးမားဆုံး ပျော်ရွှင်မှု ဖြစ်ခဲ့ပါတယ်။ ဒီဇင်ဘာ ၂၀ ရက်နေ့ကစလို့ ဘဝတစ်လျှောက်လုံး မင်းဘေးမှာ အမြဲရပ်တည်ပြီး တန်ဖိုးထား ချစ်မြတ်နိုးသွားပါ့မယ်လို့ ကတိပြုပါတယ်။”"}
            </p>

            <div className="mt-7 border-t border-[#E2D7C3] pt-4">
              <p className="font-serif italic text-xl text-[#2A211C]">
                Min Thant Kyaw
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.15em] text-[#8B7A68]">
                {t("To May Thiri Maung", "မေသီရိမောင် သို့")}
              </p>
            </div>
          </motion.article>

          {/* Bride's Note */}
          <motion.article
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="relative overflow-hidden rounded-2xl border border-[#DFD4C0] bg-[#F3ECE0]/65 p-8 shadow-[0_14px_34px_rgba(42,33,28,0.05)] sm:p-10"
          >
            <div className="mb-5 flex items-center justify-between text-[#B8924A]">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                {t("Bride's Vow", "သတို့သမီး၏ ရင်တွင်းစကား")}
              </span>
              <Heart size={16} strokeWidth={1.5} className="fill-[#B8924A]/15" />
            </div>

            <p
              className={`text-sm text-[#3B312B] sm:text-[15px] ${
                language === "my"
                  ? "leading-[1.85] tracking-normal"
                  : "leading-relaxed italic"
              }`}
            >
              {language === "en"
                ? "“Loving you has been the easiest and sweetest chapter of my life. Thank you for being my best friend, my safe haven, and my forever home. I cannot wait to walk down the aisle and begin our eternity together.”"
                : "“ကိုယ့်ကို ချစ်ခွင့်ရခဲ့တာဟာ ညီမဘဝရဲ့ အလှပဆုံးနဲ့ အနူးညံ့ဆုံး အခန်းကဏ္ဍတစ်ခုပါပဲ။ အကောင်းဆုံး သူငယ်ချင်း၊ အနွေးထွေးဆုံး အိမ်ကလေး ဖြစ်ပေးခဲ့လို့ ကျေးဇူးတင်ပါတယ်။ ထာဝရခရီးလမ်းကို အတူတူ လျှောက်လှမ်းဖို့ ရင်ခုန်စွာ စောင့်မျှော်နေပါတယ်။”"}
            </p>

            <div className="mt-7 border-t border-[#E2D7C3] pt-4">
              <p className="font-serif italic text-xl text-[#2A211C]">
                May Thiri Maung
              </p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.15em] text-[#8B7A68]">
                {t("To Min Thant Kyaw", "မင်းသန့်ကျော် သို့")}
              </p>
            </div>
          </motion.article>
        </div>

        {/* Closing Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-12 text-center"
        >
          <p className="font-serif italic text-lg text-[#6E6054]">
            {t(
              "“Two souls, one heart — forever begins at Golden Hour.”",
              "“နှလုံးသားနှစ်ခု ပေါင်းစည်းရာ ထာဝရအချစ်ခရီး”"
            )}
          </p>
        </motion.div>
      </div>
    </section>
  );
}