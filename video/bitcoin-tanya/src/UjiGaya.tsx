import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, random, Sequence, staticFile, useCurrentFrame } from "remotion";
import { AdeganEmber } from "./Ember";
import { Lorong } from "./Lorong";
import { Teks } from "./Teks";
import { kf, lepas, W } from "./waktu";
import { BolaBakso, Warung } from "./Warung";

/** Isi adegan berikutnya terlihat lewat lingkaran yang membesar, berbingkai kertas. */
const Portal: React.FC<{ mulai: number; y: number; bingkai: [string, string, string]; hiasan?: boolean; children: React.ReactNode }> = ({ mulai, y, bingkai, hiasan, children }) => {
  const f = useCurrentFrame();
  if (f < mulai) return null;
  const r = kf(f, [[mulai, 0], [mulai + 11, 380], [mulai + 26, 1500]], (u) => u * u * (3 - 2 * u));
  const selesai = f > mulai + 27;
  return (
    <>
      <AbsoluteFill style={{ clipPath: selesai ? undefined : `circle(${r}px at 540px ${y}px)` }}>{children}</AbsoluteFill>
      {selesai ? null : (
        <svg width={1080} height={1920} style={{ position: "absolute", filter: "drop-shadow(0 14px 22px rgba(40,10,40,.4))" }}>
          <g transform={`translate(540 ${y})`} fill="none">
            <circle r={r + 34} stroke={bingkai[0]} strokeWidth={24} />
            <circle r={r + 16} stroke={bingkai[1]} strokeWidth={16} />
            <circle r={r + 3} stroke={bingkai[2]} strokeWidth={10} />
          </g>
          {hiasan
            ? [...Array(15)].map((_, i) => {
                const a = (i / 15) * Math.PI * 2 + 0.2;
                const s = kf(f, [[mulai + 2 + (i % 5), 0], [mulai + 9 + (i % 5), 1]], lepas) * (0.7 + random(`p${i}`) * 0.6) * (0.6 + r / 700);
                const q = r + 30;
                return (
                  <g key={i} transform={`translate(${540 + Math.cos(a) * q} ${y + Math.sin(a) * q}) scale(${s}) rotate(${i * 50 + f * 3})`}>
                    {i % 3 === 0 ? (
                      <BolaBakso x={0} y={0} r={52} />
                    ) : (
                      <ellipse rx={26} ry={20} fill="none" stroke={i % 3 === 1 ? "#5BAF55" : "#F2543D"} strokeWidth={14} />
                    )}
                  </g>
                );
              })
            : null}
        </svg>
      )}
    </>
  );
};

const EFEK: [string, number, number][] = [
  ["pop", 2, 0.3],
  ...W.gantiHarga.map((g): [string, number, number] => ["tik", g, 0.5]),
  ["koin", W.gantiHarga[3] + 6, 0.2],
  ["whoosh", W.lompat + 2, 0.45],
  ["whoosh", W.portal2 - 4, 0.45],
  ["kardus", W.mendarat - 1, 0.45],
  ["pop", W.tambal, 0.35],
  ["pop", W.bocor2 - 1, 0.45],
];

export const UjiGaya: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#1B1230" }}>
      {f < W.portal1 + 28 ? <Warung /> : null}
      {f >= W.portal1 && f < W.portal2 + 28 ? (
        <Portal mulai={W.portal1} y={960} bingkai={["#FFFDF6", "#2F7FC4", "#F6C65B"]} hiasan>
          <Lorong />
        </Portal>
      ) : null}
      <Portal mulai={W.portal2} y={940} bingkai={["#FFFFFF", "#8AD3F4", "#FFCF66"]}>
        <AdeganEmber />
      </Portal>

      <Teks mulai={16} selesai={70} y={1500} warna="#4A2230" aksen="#C23B22" baris={[{ kata: ["Baksonya", "masih"] }, { kata: ["sama."], gaya: "miring" }]} />
      <Teks mulai={W.tanyaHarga + 4} selesai={W.lompat - 10} y={1530} warna="#4A2230" aksen="#C23B22" baris={[{ kata: ["Kok", "harganya"] }, { kata: ["beda?"], gaya: "miring" }]} />
      <Teks mulai={W.lorong + 14} selesai={W.portal2 - 2} y={170} warna="#FFF7EA" aksen="#FFD36B" baris={[{ kata: ["Ayo", "cari"] }, { kata: ["akarnya."], gaya: "miring" }]} />
      <Teks mulai={W.mendarat + 8} selesai={388} y={170} besar={112} warna="#17304F" aksen="#1F6FB2" baris={[{ kata: ["Ternyata,", "uangnya"] }, { kata: ["bocor", "pelan-pelan."], gaya: "miring" }]} />
      <Teks mulai={B2 + 12} selesai={600} y={170} besar={118} warna="#17304F" aksen="#D9541E" baris={[{ kata: ["Angkanya", "tetap,"] }, { kata: ["nilainya", "susut."], gaya: "miring" }]} />

      <Audio src={staticFile("musik/uji-gaya.wav")} volume={0.22} />
      {EFEK.map(([n, dari, vol], i) => (
        <Sequence key={i} from={dari} durationInFrames={40} layout="none">
          <Audio src={staticFile(`sfx/${n}.wav`)} volume={vol} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
const B2 = W.bocor2;
