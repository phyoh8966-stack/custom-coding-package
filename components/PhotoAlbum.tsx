"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Heart, X } from "lucide-react";
import { useLanguage } from "./LanguageContext";

interface AlbumSlide {
  id: number;
  image: string;
  caption: string;
  captionMy: string;
  eyebrow: string;
  eyebrowMy: string;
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
    eyebrow: "OUR MEMORIES",
    eyebrowMy: "အမှတ်တရ ပုံရိပ်များ",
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
    eyebrow: "THE PROPOSAL",
    eyebrowMy: "လက်ထပ်ခွင့် တောင်းခံခြင်း",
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
    eyebrow: "PRE-WEDDING",
    eyebrowMy: "မင်္ဂလာအကြို အမှတ်တရ",
    title: "Two Souls, One Heart",
    titleMy: "နှလုံးသားနှစ်ခု တစ်ထပ်တည်း",
    story:
      "Capturing the quiet joy before December 20 — every frame holds a promise to cherish, support, and love each other endlessly.",
    storyMy:
      "ဒီဇင်ဘာ ၂၀ ရက်နေ့ မတိုင်ခင် အမှတ်တရ ဓာတ်ပုံလေးတွေထဲမှာ တစ်သက်တာ ချစ်မြတ်နိုးသွားမယ့် ကတိသစ္စာတွေ အပြည့်ရှိနေပါတယ်။",
  },
];

export function PhotoAlbum() {
  const { language, t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const isDraggingRef = useRef(false);

  // လက်နဲ့ဆွဲတဲ့အခါ ကတ်လေး စောင်းသွားစေမယ့် Motion values
  const dragX = useMotionValue(0);
  const cardRotate = useTransform(dragX, [-180, 0, 180], [-14, -1.5, 11]);
  const cardScale = useTransform(dragX, [-180, 0, 180], [0.96, 1, 0.96]);

  const prevSlide = () => {
    setDirection(-1);
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const activeSlide = slides[current];

  return (
    <section
      id="photo-album"
      className="section-shell relative overflow-hidden border-t border-[#E5DCCB]/70 bg-[#F7F1E7] py-20 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-14">
          {/* Left: Swipeable Stacked Polaroid Card */}
          <div className="flex flex-col items-center">
            <div className="relative h-[380px] w-[285px] select-none sm:h-[430px] sm:w-[325px]">
              {/* Back Stacked Cards */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-6 rounded-[4px] border border-[#E5DBC9] bg-[#FDFBF7] shadow-[0_10px_25px_rgba(42,33,28,0.08)]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 rotate-3 rounded-[4px] border border-[#E5DBC9] bg-[#FAF6EE] shadow-[0_12px_28px_rgba(42,33,28,0.09)]"
              />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeSlide.id}
                  custom={direction}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.85}
                  style={{ x: dragX, rotate: cardRotate, scale: cardScale }}
                  onDragStart={() => {
                    isDraggingRef.current = true;
                  }}
                  onDragEnd={(_, info) => {
                    const swipeThreshold = 55;
                    if (
                      info.offset.x < -swipeThreshold ||
                      info.velocity.x < -400
                    ) {
                      nextSlide();
                    } else if (
                      info.offset.x > swipeThreshold ||
                      info.velocity.x > 400
                    ) {
                      prevSlide();
                    }
                    setTimeout(() => {
                      isDraggingRef.current = false;
                    }, 80);
                  }}
                  initial={{
                    opacity: 0,
                    x: direction > 0 ? 70 : -70,
                    rotate: direction > 0 ? 6 : -8,
                    scale: 0.95,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    rotate: -1.5,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction > 0 ? -95 : 95,
                    rotate: direction > 0 ? -10 : 8,
                    scale: 0.94,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (!isDraggingRef.current && !imgErrors[activeSlide.id]) {
                      setLightboxOpen(true);
                    }
                  }}
                  className="group relative z-10 flex h-full w-full cursor-grab touch-pan-y flex-col rounded-[4px] border border-[#E6DCCB] bg-[#FFFDF9] p-3.5 pb-4 shadow-[0_18px_40px_rgba(42,33,28,0.14)] active:cursor-grabbing sm:p-4 sm:pb-5"
                >
                  <div className="pointer-events-none relative flex-1 overflow-hidden bg-[#EDE4D3]">
                    {!imgErrors[activeSlide.id] ? (
                      <>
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
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className="absolute right-2.5 bottom-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#2A211C]/60 text-[#FAF7F0] opacity-80 backdrop-blur-xs transition group-hover:opacity-100">
                          <Expand size={13} />
                        </span>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFE6D5] via-[#E5D7BF] to-[#D8C5A5] p-6 text-center text-[#6E6054]">
                        <Heart
                          size={28}
                          strokeWidth={1.3}
                          className="mb-2 text-[#9E7B3E]"
                        />
                        <p className="font-serif italic text-lg text-[#2A211C]">
                          Min Thant &amp; May Thiri
                        </p>
                        <p className="mt-1 text-[11px] uppercase tracking-[0.16em]">
                          Add /public/album-{activeSlide.id}.jpg
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pointer-events-none pt-3 text-center">
                    <p
                      style={{
                        fontFamily:
                          language === "en"
                            ? "'Pinyon Script', 'Cormorant Garamond', cursive, serif"
                            : "inherit",
                      }}
                      className={
                        language === "en"
                          ? "text-2xl text-[#3B312B] sm:text-[26px]"
                          : "text-xs font-medium text-[#4A3E35]"
                      }
                    >
                      {language === "en"
                        ? activeSlide.caption
                        : activeSlide.captionMy}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Controls */}
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD4C0] bg-[#FAF7F0] text-[#5E5248] transition hover:border-[#B8924A]"
              >
                <ChevronLeft size={15} />
              </button>

              <div className="flex items-center gap-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setDirection(idx > current ? 1 : -1);
                      setCurrent(idx);
                    }}
                    aria-label={`Go to photo ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      current === idx ? "w-5 bg-[#B8924A]" : "w-1.5 bg-[#D4C7B2]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next photo"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DFD4C0] bg-[#FAF7F0] text-[#5E5248] transition hover:border-[#B8924A]"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Right: Story */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
              className="text-center md:px-4"
            >
              <p className="eyebrow">
                {language === "en" ? activeSlide.eyebrow : activeSlide.eyebrowMy}
              </p>
              <h2
                style={{
                  fontFamily:
                    language === "en"
                      ? "'Pinyon Script', 'Cormorant Garamond', cursive, serif"
                      : "inherit",
                }}
                className={
                  language === "en"
                    ? "mt-3 text-4xl font-normal leading-tight text-[#2A211C] sm:text-5xl"
                    : "section-title mt-3"
                }
              >
                {language === "en" ? activeSlide.title : activeSlide.titleMy}
              </h2>
              <p
                className={`mx-auto mt-6 max-w-md text-sm text-[#5E5248] sm:text-[15px] ${
                  language === "my" ? "leading-[1.9]" : "leading-[1.85]"
                }`}
              >
                {language === "en" ? activeSlide.story : activeSlide.storyMy}
              </p>
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-[#8B7A68]">
                {t(
                  `Swipe photo · ${current + 1} of ${slides.length}`,
                  `ဘယ်ညာပွတ်ဆွဲကြည့်ရန် · ${current + 1} / ${slides.length}`
                )}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Swipeable Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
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

            <motion.img
              key={activeSlide.id}
              src={activeSlide.image}
              alt={activeSlide.caption}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.7}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) nextSlide();
                else if (info.offset.x > 50) prevSlide();
              }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[82vh] max-w-[90vw] cursor-grab rounded-md object-contain shadow-2xl active:cursor-grabbing"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}