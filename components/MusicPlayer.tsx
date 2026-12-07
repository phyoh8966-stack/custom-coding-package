"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useLanguage } from "./LanguageContext";

// သီချင်းအစပိုင်း အသံတိတ်နေတာကို ကျော်ချင်ရင် 0 အစား စက္ကန့် (ဥပမာ- 10) ပြောင်းထည့်ပါ
const START_AT_SECONDS = 0;

export function MusicPlayer({ active }: { active: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const fadeRef = useRef<number | null>(null);
  const pausedByUserRef = useRef(false);
  const hasStartedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const { t } = useLanguage();

  const startMusicWithFade = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || pausedByUserRef.current) return;

    if (START_AT_SECONDS > 0 && audio.currentTime < START_AT_SECONDS) {
      try {
        audio.currentTime = START_AT_SECONDS;
      } catch {
        // Metadata မဖတ်ရသေးခင် ignore လုပ်မည်
      }
    }

    if (!audio.paused) return;

    audio.volume = 0.2;
    void audio
      .play()
      .then(() => {
        hasStartedRef.current = true;
        pausedByUserRef.current = false;
        setUnavailable(false);
        setIsPlaying(true);

        if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
        fadeRef.current = window.setInterval(() => {
          if (audio.volume >= 0.92) {
            audio.volume = 1;
            if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
            fadeRef.current = null;
          } else {
            audio.volume = Math.min(1, audio.volume + 0.1);
          }
        }, 100);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  }, []);

  // Open Invitation ခလုတ် သို့မဟုတ် Video ကို နှိပ်လိုက်တာနဲ့ (First Touch/Click) သီချင်းချက်ချင်းဖွင့်မည်
  useEffect(() => {
    const handleFirstInteraction = () => {
      if (!hasStartedRef.current && !pausedByUserRef.current) {
        startMusicWithFade();
      }
    };

    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true });
    window.addEventListener("click", handleFirstInteraction, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handleFirstInteraction);
      window.removeEventListener("click", handleFirstInteraction);
    };
  }, [startMusicWithFade]);

  // active ဖြစ်လာချိန်တွင် မဖွင့်ရသေးပါက ထပ်မံကြိုးစားဖွင့်မည်
  useEffect(() => {
    if (active && !hasStartedRef.current && !pausedByUserRef.current) {
      startMusicWithFade();
    }
    return () => {
      if (fadeRef.current !== null) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
    };
  }, [active, startMusicWithFade]);

  // တခြား Tab / Page ပြောင်းသွားရင် သီချင်းပိတ်ပြီး ပြန်ဝင်လာမှ ပြန်ဖွင့်မည်
  useEffect(() => {
    const handleVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.hidden) {
        if (fadeRef.current !== null) {
          window.clearInterval(fadeRef.current);
          fadeRef.current = null;
        }
        audio.pause();
        setIsPlaying(false);
      } else if (!pausedByUserRef.current && hasStartedRef.current) {
        audio.volume = 1;
        void audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      if (fadeRef.current !== null) {
        window.clearInterval(fadeRef.current);
        fadeRef.current = null;
      }
      pausedByUserRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      pausedByUserRef.current = false;
      hasStartedRef.current = true;
      audio.volume = 1;
      await audio.play();
      setUnavailable(false);
      setIsPlaying(true);
    } catch {
      setUnavailable(true);
      setIsPlaying(false);
    }
  }

  return (
    <>
      {/* <audio> ကို အမြဲတမ်း DOM ထဲထည့်ထားမှ နှိပ်လိုက်တာနဲ့ ချက်ချင်းအသံထွက်ပါမည် */}
      <audio
        ref={audioRef}
        src="/music.mp3?v=mm_v1"
        loop
        preload="auto"
        onLoadedMetadata={() => {
          if (audioRef.current && START_AT_SECONDS > 0) {
            audioRef.current.currentTime = START_AT_SECONDS;
          }
        }}
        onError={() => setUnavailable(true)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      {/* Intro Video ပြနေတုန်း ခလုတ်မပြဘဲ ဖိတ်စာစာမျက်နှာ (active) ရောက်မှ ခလုတ်ပြမည် */}
      {active && (
        <button
          type="button"
          className="music-control"
          onClick={togglePlayback}
          aria-label={isPlaying ? "Pause wedding music" : "Play wedding music"}
          title={
            unavailable
              ? t(
                  "Add your soundtrack at /public/music.mp3",
                  "တေးသီချင်းကို /public/music.mp3 တွင် ထည့်ပါ"
                )
              : undefined
          }
        >
          {isPlaying ? (
            <Pause size={14} />
          ) : unavailable ? (
            <VolumeX size={15} />
          ) : (
            <Play size={14} />
          )}
          <span>
            {unavailable
              ? t("ADD MUSIC", "တေးသီချင်းထည့်ရန်")
              : t("OUR SONG", "တို့၏သီချင်း")}
          </span>
          {isPlaying ? (
            <span className="music-bars">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <Volume2 size={13} strokeWidth={1.4} />
          )}
        </button>
      )}
    </>
  );
}