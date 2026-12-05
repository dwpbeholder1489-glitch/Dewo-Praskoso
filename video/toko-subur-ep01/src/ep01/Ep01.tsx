import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6, Adegan7, Adegan9 } from "./Adegan4sd9";
import { Adegan8 } from "./Adegan8";

/**
 * Episode 01 — "Kenapa beli satu dus bisa lebih murah?"
 * Waktu adegan (detik) mengikuti naskah; disesuaikan lagi setelah rekaman narasi pemilik diunggah.
 */
export const ADEGAN: { mulai: number; durasi: number; C: React.FC }[] = [
  { mulai: 0, durasi: 7, C: Adegan1 },
  { mulai: 7, durasi: 10, C: Adegan2 },
  { mulai: 17, durasi: 10, C: Adegan3 },
  { mulai: 27, durasi: 12, C: Adegan4 },
  { mulai: 39, durasi: 10, C: Adegan5 },
  { mulai: 49, durasi: 12, C: Adegan6 },
  { mulai: 61, durasi: 9, C: Adegan7 },
  { mulai: 70, durasi: 12, C: Adegan8 },
  { mulai: 82, durasi: 6, C: Adegan9 },
];
export const DURASI_DETIK = 88;

export const Ep01: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff" }}>
    {ADEGAN.map(({ mulai, durasi, C }, i) => (
      <Sequence key={i} name={`Adegan ${i + 1}`} from={mulai * 30} durationInFrames={durasi * 30}>
        <C />
      </Sequence>
    ))}
  </AbsoluteFill>
);
