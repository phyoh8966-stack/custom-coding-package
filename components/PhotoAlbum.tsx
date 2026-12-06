"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, Heart, Sparkles, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface AlbumSlide {
  id: number;
  image: string;
  caption: string;
  captionMy: string;
  chapter: string;
  chapterMy: string;
  title: string;
  titleMy: string;
  story: string;
  storyMy: string;
}

const slides: AlbumSlide[] = [
  {
    id: 1,
    image: "/album-1.jpg",
    caption: "First Golden Hour",
    captionMy: "ပထမဆုံး ဆုံတွေ့ခြင်း",
    chapter: "CHAPTER I · OUR MEMORIES",
    chapterMy: "အခန်း (၁) · အမှတ်တရ ပုံရိပ်များ",
    title: "Where It All Began",
    titleMy: "အချစ်ခရီး အစပျိုးရာ",
    story:
      "Surrounded by warm evening light and quiet laughter, two paths gently became one. Every glance since that day has felt like coming home.",
    storyMy:
      "ညနေခင်းရဲ့ နွေးထွေးတဲ့ ရွှေရောင်အလင်းတန်းတွေကြားမှာ စတင်ဆုံတွေ့ခဲ့ကြပြီး ဘဝခရီးလမ်းတစ်ခုတည်းအဖြစ် လက်တွဲလျှောက်လှမ်းဖို့ အစပြုခဲ့ပါတယ်။",
  },
  {
    id: 2,
    image: "/album-2.jpg",
    caption: "She said yes",
    captionMy: "ထာဝရအတွက် ခေါင်းညိတ်ခဲ့စဉ်",
    chapter: "CHAPTER II · THE PROPOSAL",
    chapterMy: "အခန်း (၂) · လက်ထပ်ခွင့် တောင်းခံခြင်း",
    title: "Will You Marry Me?",
    titleMy: "ထာဝရ လက်တွဲခွင့်ပြုပါ",
    story:
      "Surrounded by flowers and soft candlelight, he asked the question he had carried in his heart for so long. Through happy tears, she said yes — and our forever began.",
    storyMy:
      "ပန်းရနံ့တွေနဲ့ ဖယောင်းတိုင်အလင်းရောင်တွေကြားမှာ ရင်ထဲသိမ်းဆည်းထားတဲ့ စကားတစ်ခွန်းကို ဖွင့်ဟခဲ့ပြီး ကြည်နူးမျက်ရည်တွေနဲ့အတူ ထာဝရအချစ်ခရီး စတင်ခဲ့ပါတယ်။",
  },
  {
    id: 3,
    image: "/album-3.jpg",
    caption: "Counting Down to Forever",
    captionMy: "မင်္ဂလာရက်မြတ်ဆီသို့",
    chapter: "CHAPTER III · PRE-WEDDING",
    chapterMy: "အခန်း (၃) · မင်္ဂလာအကြို အမှတ်တရ",
    title: "Two Souls, One Heart",
    titleMy: "နှလုံးသားနှစ်ခု တစ်ထပ်တည်း",
    story:
      "Capturing the quiet joy before December 20 — every frame holds a promise to cherish, support, and love each other endlessly.",
    storyMy:
      "ဒီဇင်ဘာ ၂၀ ရက်နေ့ မတိုင်ခင် အမှတ်တရ ဓာတ်ပုံလေးတွေထဲမှာ တစ်သက်တာ ချစ်မြတ်နိုးသွားမယ့် ကတိသစ္စာတွေ အပြည့်ရှိနေပါတယ်။",
  },
];

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function PhotoAlbum() {
  const { language, t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [shimmerKey, setShimmerKey] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const swipedRef = useRef(false);

  const goToSlide = (nextIdx: number, dir: number) => {
    if (nextIdx === current) return;
    setDirection(dir);
    setCurrent(nextIdx);
    setShimmerKey((k) => k + 1);
  };

  const prevSlide = () => {
    const nextIdx = current === 0 ? slides.length - 1 : current - 1;
    goToSlide(nextIdx, -1);
  };

  const nextSlide = () => {
    const nextIdx = current === slides.length - 1 ? 0 : current + 1;
    goToSlide(nextIdx, 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    swipedRef.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartXRef.current;
    if (Math.abs(diffX) > 40) {
      swipedRef.current = true;
      if (diffX < 0) nextSlide();
      else prevSlide();
    }
    touchStartXRef.current = null;
  };

  const activeSlide = slides[current];
  const formattedIndex = String(current + 1).padStart(2, "0");
  const formattedTotal = String(slides.length).padStart(2, "0");

  return (
    <section
      id="photo-album"
      className="section-shell relative overflow-hidden border-t border-[#E5DCCB]/80 bg-[#FAF7F0] py-24 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        {/* Top Editorial Header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#DFD4C0] pb-5">
          <div>
            <p className="eyebrow">
              {t("THE WEDDING ARCHIVE", "မင်္ဂလာအမှတ်တရ မှတ်တမ်း")}
            </p>
            <h2 className="mt-1 font-serif text-2xl tracking-wide text-[#2A211C] sm:text-3xl">
              {t("Editorial Lookbook", "အမှတ်တရ ဓာတ်ပုံပြခန်း")}
            </h2>
          </div>

          <div className="flex items-baseline gap-2 font-serif text-[#8E6E35]">
            <span className="text-3xl font-light text-[#2A211C]">
              {formattedIndex}
            </span>
            <span className="text-xs tracking-[0.2em]">/ {formattedTotal}</span>
          </div>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-12">
          {/* Left 7 Columns: Golden Light Sweep & Iris Dissolve Frame */}
          <div className="md:col-span-7">
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={() => {
                if (!swipedRef.current && !imgErrors[activeSlide.id]) {
                  setLightboxOpen(true);
                }
              }}
              className="group relative mx-auto aspect-[4/5] w-full max-w-[500px] cursor-pointer overflow-hidden border border-[#DFD4C0] bg-[#EDE4D3] shadow-[0_24px_60px_rgba(42,33,28,0.12)] select-none"
            >
              {/* Soft Focus & Golden Dissolve Transition */}
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeSlide.id}
                  initial={{
                    opacity: 0,
                    scale: 1.07,
                    filter: "blur(8px) brightness(1.08)",
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    filter: "blur(0px) brightness(1)",
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.97,
                    filter: "blur(6px)",
                  }}
                  transition={{
                    duration: 0.95,
                    ease: LUXURY_EASE,
                  }}
                  className="absolute inset-0 h-full w-full"
                >
                  {!imgErrors[activeSlide.id] ? (
                    <img
                      src={activeSlide.image}
                      alt={activeSlide.caption}
                      draggable={false}
                      onError={() =>
                        setImgErrors((prev) => ({
                          ...prev,
                          [activeSlide.id]: true,
                        }))
                      }
                      className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D5] via-[#E5D7BF] to-[#D8C5A5] p-8 text-center text-[#6E6054]">
                      <Heart
                        size={30}
                        strokeWidth={1.2}
                        className="mb-3 text-[#9E7B3E]"
                      />
                      <p className="font-serif italic text-xl text-[#2A211C]">
                        Min Thant &amp; May Thiri
                      </p>
                      <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em]">
                        Add /public/album-{activeSlide.id}.jpg
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Champagne Gold Shimmer Light Sweep Across Photo on Change */}
              {shimmerKey > 0 && (
                <motion.div
                  key={`shimmer-${shimmerKey}`}
                  aria-hidden="true"
                  initial={{
                    x: direction > 0 ? "-120%" : "120%",
                    opacity: 0.85,
                  }}
                  animate={{
                    x: direction > 0 ? "120%" : "-120%",
                    opacity: 0,
                  }}
                  transition={{
                    duration: 1.05,
                    ease: LUXURY_EASE,
                  }}
                  className="pointer-events-none absolute inset-y-0 z-20 w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#F6E6BA]/55 to-transparent"
                />
              )}

              {/* Bottom Gradient & Handwritten Signature */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between bg-gradient-to-t from-[#1D1612]/75 via-[#1D1612]/25 to-transparent px-6 pt-16 pb-5 text-[#FAF7F0]">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={`cap-${activeSlide.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.55, ease: LUXURY_EASE }}
                    style={{
                      fontFamily:
                        language === "en"
                          ? "'Pinyon Script', 'Cormorant Garamond', cursive, serif"
                          : "inherit",
                    }}
                    className={
                      language === "en"
                        ? "text-3xl font-normal tracking-wide text-[#FAF7F0]"
                        : "text-xs font-medium tracking-wider text-[#FAF7F0]"
                    }
                  >
                    {language === "en"
                      ? activeSlide.caption
                      : activeSlide.captionMy}
                  </motion.p>
                </AnimatePresence>

                {!imgErrors[activeSlide.id] && (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-black/30 text-[#FAF7F0] backdrop-blur-xs transition group-hover:border-[#D4AF37] group-hover:text-[#F3DF9B]">
                    <Expand size={13} />
                  </span>
                )}
              </div>

              {/* Inner Gold Editorial Hairline Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 z-20 border border-[#FAF7F0]/40"
              />
            </div>

            {/* Interactive Mini Thumbnail Strip */}
            <div className="mx-auto mt-5 flex max-w-[500px] items-center justify-center gap-3">
              {slides.map((s, idx) => {
                const isSelected = current === idx;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => goToSlide(idx, idx > current ? 1 : -1)}
                    aria-label={`Select memory ${idx + 1}`}
                    className={`relative h-14 w-11 overflow-hidden border transition-all duration-500 ${
                      isSelected
                        ? "scale-105 border-[#B8924A] ring-2 ring-[#B8924A]/35"
                        : "border-[#DFD4C0] opacity-55 hover:opacity-90"
                    }`}
                  >
                    {!imgErrors[s.id] ? (
                      <img
                        src={s.image}
                        alt={s.caption}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="flex h-full w-full items-center justify-center bg-[#EDE4D3] font-serif text-[10px] text-[#6E6054]">
                        0{idx + 1}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Masked Staggered Editorial Text */}
          <div className="flex flex-col justify-between md:col-span-5 md:pl-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id}
                initial="hidden"
                animate="visible"
                exit="exit"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.09 },
                  },
                  exit: {
                    transition: { staggerChildren: 0.04, staggerDirection: -1 },
                  },
                }}
                className="text-center md:text-left"
              >
                <div className="overflow-hidden">
                  <motion.p
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: 0.6, ease: LUXURY_EASE },
                      },
                      exit: {
                        y: "-60%",
                        opacity: 0,
                        transition: { duration: 0.35, ease: LUXURY_EASE },
                      },
                    }}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8E6E35]"
                  >
                    <Sparkles size={11} />
                    {language === "en"
                      ? activeSlide.chapter
                      : activeSlide.chapterMy}
                  </motion.p>
                </div>

                <div className="overflow-hidden">
                  <motion.h3
                    variants={{
                      hidden: { y: "100%", opacity: 0 },
                      visible: {
                        y: "0%",
                        opacity: 1,
                        transition: { duration: 0.7, ease: LUXURY_EASE },
                      },
                      exit: {
                        y: "-50%",
                        opacity: 0,
                        transition: { duration: 0.35, ease: LUXURY_EASE },
                      },
                    }}
                    style={{
                      fontFamily:
                        language === "en"
                          ? "'Pinyon Script', 'Cormorant Garamond', cursive, serif"
                          : "inherit",
                    }}
                    className={
                      language === "en"
                        ? "mt-4 text-5xl font-normal leading-[1.1] text-[#2A211C] sm:text-6xl"
                        : "section-title mt-4"
                    }
                  >
                    {language === "en"
                      ? activeSlide.title
                      : activeSlide.titleMy}
                  </motion.h3>
                </div>

                <motion.div
                  variants={{
                    hidden: { scaleX: 0, opacity: 0 },
                    visible: {
                      scaleX: 1,
                      opacity: 1,
                      transition: { duration: 0.65, ease: LUXURY_EASE },
                    },
                    exit: { opacity: 0, transition: { duration: 0.25 } },
                  }}
                  style={{ originX: 0 }}
                  className="mx-auto my-6 h-[1px] w-16 bg-[#B8924A]/60 md:mx-0"
                />

                <motion.p
                  variants={{
                    hidden: { y: 14, opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.65, ease: LUXURY_EASE },
                    },
                    exit: {
                      y: -10,
                      opacity: 0,
                      transition: { duration: 0.3, ease: LUXURY_EASE },
                    },
                  }}
                  className={`text-sm text-[#5E5248] sm:text-[15px] ${
                    language === "my" ? "leading-[1.95]" : "leading-[1.85]"
                  }`}
                >
                  {language === "en" ? activeSlide.story : activeSlide.storyMy}
                </motion.p>
              </motion.div>
            </AnimatePresence>

            {/* Editorial Navigation Bar */}
            <div className="mt-10 flex items-center justify-center gap-6 border-t border-[#E5DCCB] pt-6 md:justify-start">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous spread"
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5E5248] transition hover:text-[#2A211C]"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CCB8] transition group-hover:border-[#2E4A3E] group-hover:bg-[#2E4A3E] group-hover:text-[#FAF7F0]">
                  <ArrowLeft size={14} strokeWidth={1.5} />
                </span>
                <span>{t("Prev", "ရှေ့သို့")}</span>
              </button>

              <span className="text-[11px] uppercase tracking-[0.22em] text-[#8B7A68]">
                {formattedIndex} — {formattedTotal}
              </span>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next spread"
                className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#5E5248] transition hover:text-[#2A211C]"
              >
                <span>{t("Next", "နောက်သို့")}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D8CCB8] transition group-hover:border-[#2E4A3E] group-hover:bg-[#2E4A3E] group-hover:text-[#FAF7F0]">
                  <ArrowRight size={14} strokeWidth={1.5} />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: LUXURY_EASE }}
            onClick={() => setLightboxOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1C1613]/92 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X size={20} />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.caption}
                initial={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.97, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[82vh] max-w-[90vw] object-contain shadow-2xl"
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}