import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Adegan1, Adegan2, Adegan3 } from "./Adegan1sd3";
import { Adegan4, Adegan5, Adegan6, Adegan7, Adegan9 } from "./Adegan4sd9";
import { Adegan8 } from "./Adegan8";

/**
 * Episode 01 — "Kenapa beli satu dus bisa lebih murah?"
 * Waktu adegan (detik) = jeda antarkalimat pada rekaman narasi pemilik (public/audio/narasi-ep01.m4a,
 * diambil dari unggahan CapCut 5 Des 2026; jeda diukur dengan ffmpeg silencedetect).
 */
export const ADEGAN: { mulai: number; C: React.FC }[] = [
  { mulai: 0, C: Adegan1 },
  { mulai: 8.2, C: Adegan2 },
  { mulai: 17.0, C: Adegan3 },
  { mulai: 28.0, C: Adegan4 },
  { mulai: 37.2, C: Adegan5 },
  { mulai: 48.0, C: Adegan6 },
  { mulai: 59.0, C: Adegan7 },
  { mulai: 70.4, C: Adegan8 },
  { mulai: 80.0, C: Adegan9 },
];
export const DURASI_DETIK = 89;
const f = (detik: number) => Math.round(detik * 30);

export const Ep01: React.FC = () => (
  <AbsoluteFill style={{ background: "#fff" }}>
    {ADEGAN.map(({ mulai, C }, i) => {
      const akhir = i + 1 < ADEGAN.length ? ADEGAN[i + 1].mulai : DURASI_DETIK;
      return (
        <Sequence key={i} name={`Adegan ${i + 1}`} from={f(mulai)} durationInFrames={f(akhir) - f(mulai)}>
          <C />
        </Sequence>
      );
    })}
    <Audio src={staticFile("audio/narasi-ep01.m4a")} />
  </AbsoluteFill>
);
