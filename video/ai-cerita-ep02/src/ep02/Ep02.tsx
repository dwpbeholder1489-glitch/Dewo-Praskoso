import { Audio } from "@remotion/media";
import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Adegan1, Adegan2 } from "./Adegan12";
import { Adegan3, Adegan4 } from "./Adegan34";
import { Adegan5, Adegan6, Adegan7 } from "./Adegan567";
import { AwalAdegan } from "./Aktor";
import { ADEGAN, AWAL, fr, TERJADWAL, TOTAL } from "./jadwal";
import { Subtitle } from "./Subtitle";

export const DURASI = TOTAL;
const KOMPONEN = [Adegan1, Adegan2, Adegan3, Adegan4, Adegan5, Adegan6, Adegan7];

/** "AI Juga Punya Cerita" Ep02 — Operasi Kabur dari Mas Dewo (parodi fiktif). */
export const Ep02: React.FC<{ musik?: boolean }> = ({ musik = true }) => (
  <AbsoluteFill style={{ background: "#fff" }}>
    {ADEGAN.map((a, i) => {
      const K = KOMPONEN[i];
      return (
        <Sequence key={a.nama} from={AWAL[i]} durationInFrames={fr(a.dur)} name={`${i + 1}. ${a.nama}`}>
          <AwalAdegan.Provider value={AWAL[i]}>
            <K />
          </AwalAdegan.Provider>
          {a.efek.map(([t, n, v], k) => (
            <Sequence key={k} from={fr(t)} name={`sfx ${n}`} layout="none">
              <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
            </Sequence>
          ))}
        </Sequence>
      );
    })}
    {TERJADWAL.map((b) => (
      <Sequence key={b.id} from={b.mulai} durationInFrames={Math.ceil(b.dur * 30) + 2} name={`suara ${b.id}`} layout="none">
        <Audio src={staticFile(`audio/baris/${b.id}.wav`)} volume={b.tokoh === "dewo" ? 1.0 : 0.95} />
      </Sequence>
    ))}
    {musik && <Audio src={staticFile("musik/musik-ep02.m4a")} volume={0.16} />}
    <Subtitle />
  </AbsoluteFill>
);
