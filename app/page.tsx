"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BlessingMessage } from "@/components/BlessingMessage";
import { Countdown } from "@/components/Countdown";
import { BotanicalAmbience } from "@/components/BotanicalAmbience";
import { DressCode } from "@/components/DressCode";
import { EnvelopeIntro } from "@/components/EnvelopeIntro";
import { Hero } from "@/components/Hero";
import { LanguageProvider, useLanguage } from "@/components/LanguageContext";
import { LoveNote } from "@/components/LoveNote";
import { MusicPlayer } from "@/components/MusicPlayer";
import { OurStory } from "@/components/OurStory";
import { PhotoAlbum } from "@/components/PhotoAlbum";
import { RSVP } from "@/components/RSVP";
import { Schedule } from "@/components/Schedule";
import { Venue } from "@/components/Venue";
import { WeddingGift } from "@/components/WeddingGift";

function InvitationExperience() {
  const [opened, setOpened] = useState(false);
  const { language } = useLanguage();

  return (
    <main lang={language === "my" ? "my" : "en"}>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Monsieur+La+Doulaise&family=Pinyon+Script&display=swap");
      `}</style>

      <BotanicalAmbience />
      <AnimatePresence mode="wait">
        {!opened ? (
          <EnvelopeIntro key="envelope" onOpen={() => setOpened(true)} />
        ) : (
          <motion.div
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Hero />
            <Countdown />
            <OurStory />
            <Schedule />
            <Venue />
            <DressCode />
            <WeddingGift />
            <RSVP />
            <BlessingMessage />
            <PhotoAlbum />
            <LoveNote />
            <footer className="studio-footer">
              <div className="flex flex-col items-center justify-center gap-1">
                <span
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "#8E6E35",
                  }}
                >
                  Design by
                </span>
                <span
                  className="footer-monogram"
                  style={{
                    fontFamily: "'Monsieur La Doulaise', 'Pinyon Script', cursive",
                    fontSize: "3.8rem",
                    fontWeight: 400,
                    lineHeight: 1.05,
                    letterSpacing: "0.02em",
                    color: "#2E4A3E",
                    textTransform: "none",
                  }}
                >
                  Surprise
                </span>
              </div>
              <p>Crafted by Golden Hour Digital Wedding Studio</p>
              <span>Custom Bespoke Edition · Yangon, Myanmar</span>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
      <MusicPlayer active={opened} />
    </main>
  );
}

export default function Home() {
  return (
    <LanguageProvider>
      <InvitationExperience />
    </LanguageProvider>
  );
}