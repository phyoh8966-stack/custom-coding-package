"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageContext";

interface EnvelopeIntroProps {
  onOpen: () => void;
}

const GIF_DURATION_MS = 5500;

export function EnvelopeIntro({ onOpen }: EnvelopeIntroProps) {
  const { language } = useLanguage();
  const [isPlaying, setIsPlaying] = useState(false);
  const [gifSrc, setGifSrc] = useState("/intro.gif");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const preload = new Image();
    preload.src = "/intro.gif";

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleStartIntro = () => {
    if (isPlaying) return;
    setIsPlaying(true);
    setGifSrc(`/intro.gif?t=${Date.now()}`);

    timerRef.current = setTimeout(() => {
      onOpen();
    }, GIF_DURATION_MS);
  };

  const handleSkip = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    onOpen();
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.75, ease: "easeInOut" }}
      onClick={handleStartIntro}
      className="fixed inset-0 z-[80] flex cursor-pointer items-center justify-center overflow-hidden bg-[#FAF6EE]"
    >
      {/* စာအိတ်ပိတ်ပုံအသေ -> နှိပ်ပြီးမှ စာအိတ်ပွင့် GIF */}
      <img
        src={isPlaying ? gifSrc : "/envelope-closed.jpg"}
        alt="Wedding Envelope Intro"
        className="absolute inset-0 z-0 h-full w-full object-cover"
      />

      {/* စာအိတ်ပွင့်ခါနီး (3.9s နောက်ပိုင်း) တွင် အငွေ့လေးများ တက်လာပြီး ဖုံးလွှမ်းသွားမည့် အလွှာ */}
      {isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 3.9, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {/* Base Soft Cream Mist */}
          <div className="absolute inset-0 bg-[#FAF6EE]/95 backdrop-blur-md" />

          {/* Rising Cloud Layer 1 (Left-Center) */}
          <motion.div
            initial={{ y: 90, scale: 0.85, opacity: 0 }}
            animate={{ y: -20, scale: 1.25, opacity: 1 }}
            transition={{ duration: 1.6, delay: 3.85, ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(255,253,249,1) 0%, rgba(250,246,238,0.85) 55%, rgba(250,246,238,0) 100%)",
            }}
            className="absolute -bottom-24 -left-20 h-[75vh] w-[75vw] rounded-full blur-2xl"
          />

          {/* Rising Cloud Layer 2 (Right-Center) */}
          <motion.div
            initial={{ y: 110, scale: 0.85, opacity: 0 }}
            animate={{ y: -25, scale: 1.3, opacity: 1 }}
            transition={{ duration: 1.6, delay: 3.95, ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(circle, rgba(255,252,244,1) 0%, rgba(246,239,226,0.88) 55%, rgba(250,246,238,0) 100%)",
            }}
            className="absolute -right-20 -bottom-24 h-[75vh] w-[75vw] rounded-full blur-2xl"
          />
        </motion.div>
      )}

      {/* Animated Tap to Open ခလုတ် */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
          transition={{
            opacity: { duration: 0.9, delay: 0.2 },
            scale: { duration: 0.9, delay: 0.2 },
            y: {
              duration: 2.8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1.1,
            },
          }}
          className="pointer-events-none relative z-10 mt-52 flex flex-col items-center justify-center rounded-full border border-[#D8C7A8] bg-[#FAF6EE]/92 px-8 py-3.5 text-center shadow-[0_10px_30px_rgba(42,33,28,0.18)] backdrop-blur-sm sm:mt-64"
        >
          <motion.span
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            style={{
              fontFamily: "'Pinyon Script', 'Monsieur La Doulaise', cursive",
            }}
            className="text-2xl leading-none text-[#2A211C] sm:text-3xl"
          >
            You&apos;re invited
          </motion.span>
          <motion.span
            initial={{ opacity: 0, letterSpacing: "0.18em" }}
            animate={{ opacity: [0.6, 1, 0.6], letterSpacing: "0.28em" }}
            transition={{
              opacity: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
              letterSpacing: { duration: 0.9, delay: 0.6 },
            }}
            className="mt-1 text-[9px] font-medium uppercase text-[#7D6B56]"
          >
            {language === "my" ? "ဖွင့်ရန် နှိပ်ပါ" : "TAP TO OPEN"}
          </motion.span>
        </motion.div>
      )}

      {/* SKIP ခလုတ် */}
      {isPlaying && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute right-6 bottom-6 z-20 rounded-full border border-[#D8C7A8]/80 bg-[#FAF6EE]/85 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.28em] text-[#3E352C] shadow-sm backdrop-blur-sm transition hover:bg-white"
        >
          SKIP
        </button>
      )}
    </motion.div>
  );
}