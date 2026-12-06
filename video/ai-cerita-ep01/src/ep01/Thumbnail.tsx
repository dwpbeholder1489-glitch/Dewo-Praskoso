import React from "react";
import { AbsoluteFill } from "remotion";
import { Mascot } from "../seri/Mascot";
import { JamPasir, Laptop, Latar, ProjectCard } from "../seri/komponen";
import { FONT, warna } from "../seri/tema";

/** Sampul: judul tebal hitam, Mas Dewo di depan laptop dikepung proyek, Lyra & Claude kelelahan, jam pasir di tengah. */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill>
    <Latar />
    <div style={{ position: "absolute", left: 80, right: 80, top: 210, fontFamily: FONT, fontWeight: 900, fontSize: 116, lineHeight: 1.0, letterSpacing: -4, color: warna.tinta, textAlign: "center" }}>
      MANUSIA YANG<br /><span style={{ color: warna.jingga }}>TIDAK PERNAH</span><br />MERASA <span style={{ color: warna.hijau }}>CUKUP</span>
    </div>
    <JamPasir x={540} y={880} skala={0.62} sisa={0.4} />
    {[
      [180, 700, -12],
      [900, 690, 10],
      [150, 930, 8],
      [930, 920, -8],
      [230, 1160, -6],
      [850, 1150, 7],
    ].map(([x, y, r], i) => (
      <ProjectCard key={i} nomor={i + 1} x={x} y={y} w={230} miring={r} />
    ))}
    <Mascot jenis="dewo" x={540} y={1500} skala={1.2} ekspresi="licik" diam />
    <Laptop x={540} y={1560} skala={0.95} cahaya={0.6} />
    <Mascot jenis="lyra" x={170} y={1640} skala={0.95} ekspresi="lelah" miring={-10} diam />
    <Mascot jenis="claude" x={910} y={1640} skala={0.95} ekspresi="lelah" miring={10} diam />
    <div style={{ position: "absolute", left: 0, right: 0, top: 1690, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: warna.tinta }}>
      AI JUGA PUNYA <span style={{ color: warna.jingga }}>CERITA</span> · Ep 01
    </div>
  </AbsoluteFill>
);
