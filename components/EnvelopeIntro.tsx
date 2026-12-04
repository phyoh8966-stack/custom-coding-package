"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const { language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMonogram, setShowMonogram] = useState(true);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleStartIntro = () => {
    if (isPlaying) return;
    setIsPlaying(true);

    // 2.5 စက္ကန့်အကြာမှာ M & M ဖြည်းဖြည်းချင်း မှိန်ပျောက်သွားမယ်
    setTimeout(() => {
      setShowMonogram(false);
    }, 2500);

    if (videoRef.current) {
      // ဗီဒီယို မူရင်းအသံကို အပြည့်ဖွင့်မယ်
      videoRef.current.muted = false;
      videoRef.current.volume = 1;
      videoRef.current.play().catch(() => {
        onOpen();
      });
    } else {
      onOpen();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      onClick={handleStartIntro}
      className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#FAF7F0]"
    >
      {/* Full Screen Intro Video (မူရင်းအသံ ပါဝင်မည်) */}
      <video
        ref={videoRef}
        src="/intro.mp4"
        playsInline
        preload="auto"
        onEnded={onOpen}
        onError={onOpen}
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* အပေါ်ပိုင်း Monogram (M & M) */}
      <AnimatePresence>
        {showMonogram && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={
              isPlaying
                ? { opacity: [1, 1, 0], y: -16 }
                : { opacity: 1, y: 0 }
            }
            exit={{ opacity: 0 }}
            transition={
              isPlaying
                ? { duration: 2.5, times: [0, 0.4, 1], ease: "linear" }
                : { duration: 0.9, ease: "easeOut" }
            }
            className="pointer-events-none absolute inset-x-0 top-[11%] z-10 flex flex-col items-center justify-center text-center"
          >
            <span className="font-serif italic text-5xl font-normal tracking-[0.18em] text-[#FFFDF7] drop-shadow-[0_3px_12px_rgba(42,33,28,0.65)] sm:text-6xl">
              M{" "}
              <span className="text-3xl text-[#E5C985] sm:text-4xl">
                &amp;
              </span>{" "}
              M
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* မနှိပ်ရသေးခင် အောက်ခြေခလုတ် */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="pointer-events-none absolute inset-x-0 bottom-14 z-10 flex flex-col items-center gap-2"
        >
          <span className="rounded-full border border-[#D8CBB8] bg-[#FAF7F0]/90 px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#2A211C] shadow-md backdrop-blur-xs">
            {language === "my"
              ? "ဖိတ်စာဖွင့်ရန် နှိပ်ပါ"
              : "You're Invited • Tap to Open"}
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}