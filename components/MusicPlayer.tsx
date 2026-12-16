"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface MusicPlayerProps {
  active?: boolean;
}

const MUSIC_SRC = "/music.mp3";
const SONG_TITLE = "PERFECT";

const OPEN_PNG = "/music-open.png";
const CLOSED_PNG = "/music-closed.png";

export function MusicPlayer({ active = false }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [openSrc, setOpenSrc] = useState(OPEN_PNG);
  const [closedSrc, setClosedSrc] = useState(CLOSED_PNG);

  // စာအိတ်ပွင့်သည်နှင့် (active = true) သီချင်းအလိုအလျောက် စဖွင့်ပေးခြင်း
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;

    if (active) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      }
    }
  }, [active]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  if (!active) {
    return (
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" playsInline />
    );
  }

  return (
    <>
      <audio ref={audioRef} src={MUSIC_SRC} loop preload="auto" playsInline />

      {/* Luxury Unified Capsule Pill (ကားပုံ + စာတန်း တစ်သားတည်း ပေါင်းစပ်ထားသော ဒီဇိုင်း) */}
      <motion.button
        type="button"
        onClick={toggleMusic}
        initial={{ opacity: 0, y: 18, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        className="group fixed right-4 bottom-4 z-[70] flex items-center gap-2.5 rounded-full border border-[#C6A25A]/80 bg-[#FFFDF9]/92 py-1.5 pr-4 pl-2.5 shadow-[0_14px_34px_rgba(30,59,47,0.16)] backdrop-blur-md transition-colors hover:border-[#1E3B2F]/60 hover:bg-[#FFFDF9] focus:outline-none sm:right-6 sm:bottom-6 sm:gap-3 sm:py-2 sm:pr-5 sm:pl-3"
      >
        {/* ဘယ်ဘက် GT ကားပုံ (စက်ဖုံး အဖွင့် / အပိတ်) */}
        <div className="relative flex h-10 w-14 shrink-0 items-center justify-center sm:h-11 sm:w-16">
          <AnimatePresence mode="wait">
            {isPlaying ? (
              <motion.img
                key="car-open"
                src={openSrc}
                alt="Music Playing"
                onError={() => {
                  if (openSrc !== CLOSED_PNG) setOpenSrc(CLOSED_PNG);
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -1.5, 0],
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.22 },
                  scale: { duration: 0.22 },
                  y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
                }}
                className="h-full w-full scale-110 object-contain drop-shadow-[0_6px_10px_rgba(30,59,47,0.22)]"
              />
            ) : (
              <motion.img
                key="car-closed"
                src={closedSrc}
                alt="Music Paused"
                onError={() => {
                  if (closedSrc !== OPEN_PNG) setClosedSrc(OPEN_PNG);
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.22 }}
                className="h-full w-full scale-110 object-contain drop-shadow-[0_4px_8px_rgba(30,59,47,0.16)]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* အလယ် ရွှေရောင် မျဉ်းတိုလေး */}
        <span className="h-5 w-[1px] bg-[#D8C7A8]" />

        {/* ညာဘက် Status စာတန်း + Equalizer Bars */}
        <div className="flex items-center gap-2 text-left">
          {isPlaying ? (
            <>
              {/* Animated Gold Equalizer Bars */}
              <span className="flex h-3 items-end gap-[2px]">
                {[0, 1, 2].map((idx) => (
                  <motion.span
                    key={idx}
                    animate={{
                      height:
                        idx === 1
                          ? ["35%", "100%", "45%", "90%", "35%"]
                          : ["80%", "30%", "95%", "40%", "80%"],
                    }}
                    transition={{
                      duration: 1.1,
                      delay: idx * 0.18,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-[2px] rounded-full bg-[#8E6E35]"
                  />
                ))}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#1E3B2F] sm:text-[10px]">
                {SONG_TITLE}
              </span>
            </>
          ) : (
            <>
              <span className="text-[8px] leading-none text-[#8E6E35] transition-transform group-hover:scale-125">
                ▶
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#5C4D3C] sm:text-[10px]">
                PLAY SONG
              </span>
            </>
          )}
        </div>
      </motion.button>
    </>
  );
}