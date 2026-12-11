import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { SHOTS } from "./shots";
import { POTONGAN } from "./subtitle";
import { EFEK_SUARA, MUSIK_VOLUME } from "./suara";
import { Subtitle } from "../seri/Subtitle";
import { TandaPojok } from "../seri/Tipografi";
import { fr } from "../seri/tema";

/**
 * MASALAHNYAAA… Episode 01 — "Kenapa Lemari yang Lebih Besar Nggak Bikin Kamar Lebih Rapi?"
 * Narasi: suara CapCut (label AI wajib), public/audio/narasi-ep01.wav (alat/narasi.sh). Video = narasi 147,6 dtk + tahan.
 * Shot: shots.tsx · subtitle: subtitle.ts (dari kata.ts) · musik & efek suara: suara.ts.
 */
export const DURASI_DETIK = 150.1; // PRASARA muncul 145,54 dtk → tahan ±4,5 dtk (aturan: ≥ 2 dtk)
export const DURASI_FRAME = fr(DURASI_DETIK);

export const Ep01: React.FC = () => (
  <AbsoluteFill style={{ background: "#080808" }}>
    {SHOTS.map(([mulai, C, nama], i) => {
      const dari = fr(mulai);
      const sampai = i + 1 < SHOTS.length ? fr(SHOTS[i + 1][0]) : DURASI_FRAME;
      return (
        <Sequence key={nama} name={nama} from={dari} durationInFrames={sampai - dari}>
          <C m={mulai} />
        </Sequence>
      );
    })}
    <Sequence name="Tanda pojok seri" durationInFrames={fr(4.2)}>
      <TandaPojok sampai={fr(4.2)} />
    </Sequence>
    <Subtitle potongan={POTONGAN} />
    <Audio src={staticFile("audio/narasi-ep01.wav")} />
    <Audio src={staticFile("musik/musik-ep01.wav")} volume={MUSIK_VOLUME} />
    {EFEK_SUARA.map((e, i) => (
      <Sequence key={i} name={`Bunyi ${e.nama}`} from={Math.max(0, fr(e.detik) - 2)} layout="none">
        <Audio src={staticFile(`sfx/${e.nama}.wav`)} volume={e.volume} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
