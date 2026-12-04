"use client";

import { motion } from "framer-motion";

const leaves = [
  { side: "left", top: "21%", delay: 0, rotate: -26, size: 78 },
  { side: "right", top: "37%", delay: 2.4, rotate: 24, size: 65 },
  { side: "left", top: "68%", delay: 1.1, rotate: 14, size: 58 },
  { side: "right", top: "81%", delay: 3.2, rotate: -15, size: 86 },
];

export function BotanicalAmbience() {
  return (
    <div className="botanical-ambience" aria-hidden="true">
      {leaves.map((leaf) => (
        <motion.svg
          key={`${leaf.side}-${leaf.top}`}
          className={`ambient-leaf ambient-${leaf.side}`}
          style={{ top: leaf.top, width: leaf.size, height: leaf.size, rotate: leaf.rotate }}
          viewBox="0 0 100 100"
          fill="none"
          initial={{ y: 0, rotate: leaf.rotate }}
          animate={{ y: [0, -17, 8, 0], rotate: [leaf.rotate, leaf.rotate + 8, leaf.rotate - 4, leaf.rotate] }}
          transition={{ duration: 12, delay: leaf.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <path d="M16 82C18 40 43 14 84 14 83 54 59 80 16 82Z" stroke="currentColor" strokeWidth="1.1" />
          <path d="M18 80c18-21 36-39 62-62M36 62l-2-22m16 8 19-2M51 47l-2-19M37 62l-19 2" stroke="currentColor" strokeWidth=".8" />
        </motion.svg>
      ))}
    </div>
  );
}
