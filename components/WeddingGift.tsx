"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

export function WeddingGift() {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <section className="section-shell gift-section" id="gifts">
      <div className="section-inner">
        <motion.div
          className="gift-card"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="gift-icon"><Gift size={21} strokeWidth={1.2} /></div>
          <p className="eyebrow">{t("A note from us", "ကျွန်ုပ်တို့၏ ဆုတောင်းစကား")}</p>
          <h2 className="section-title" style={{ fontSize: "clamp(42px, 6vw, 65px)" }}>
            {t("Your presence is our present", "သင်တို့၏ ရှိနေခြင်းက အကောင်းဆုံးလက်ဆောင်ပါ")}
          </h2>
          <div className="gold-rule" />
          <p className="gift-copy">
            {t("Your love and company mean the world to us. For those who have kindly asked, a small gift option is available below.", "သင်တို့၏ ချစ်ခြင်းနှင့်အတူရှိနေခြင်းက ကျွန်ုပ်တို့အတွက် အဖိုးတန်ဆုံးပါ။ လက်ဆောင်ပေးလိုသူများအတွက် အောက်တွင် ရွေးချယ်စရာလေးရှိပါတယ်။")}
          </p>
          <button type="button" className="gift-button" onClick={() => setIsOpen(true)}>
            <Gift size={15} strokeWidth={1.5} />
            {t("Gift with KBZPay", "KBZPay ဖြင့် လက်ဆောင်ပေးရန်")}
          </button>
        </motion.div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="gift-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setIsOpen(false);
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="gift-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="gift-modal-title"
              initial={{ opacity: 0, y: 16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
            >
              <button type="button" className="modal-close" aria-label="Close gift details" onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
              <p className="eyebrow">M & M · With gratitude</p>
              <h3 id="gift-modal-title" className="section-title" style={{ fontSize: 43 }}>
                {t("A little kindness", "မေတ္တာလက်ဆောင်")}
              </h3>
              <div className="qr-demo" aria-label="Demonstration QR graphic, not a payment code">
                <span>DEMO · NOT SCANNABLE</span>
              </div>
              <p className="modal-caption">
                {t("This is a demo invitation. Please contact the couple directly for their verified KBZPay details.", "ဤဖိတ်စာသည် နမူနာဖြစ်ပါသည်။ KBZPay အချက်အလက်များအတွက် မောင်နှံထံ တိုက်ရိုက်ဆက်သွယ်ပေးပါ။")}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
