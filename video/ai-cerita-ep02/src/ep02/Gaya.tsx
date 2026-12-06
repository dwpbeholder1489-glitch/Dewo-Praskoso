import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FONT, warna } from "./tema";
import { Editor, Folder, Gelembung, Jendela, Kursor, Progres, Subtitle, Tokoh } from "./ui";

/** Uji gaya (2 gambar diam): bukan adegan final. */
const LatarGrid: React.FC = () => (
  <AbsoluteFill style={{ background: warna.latar, backgroundImage: "radial-gradient(#D8E0E8 2px, transparent 2px)", backgroundSize: "44px 44px" }} />
);

const Satu: React.FC = () => (
  <AbsoluteFill>
    <LatarGrid />
    <div style={{ position: "absolute", top: 250, left: 80, fontFamily: FONT, fontWeight: 900, fontSize: 30, letterSpacing: 4, color: warna.teksLembut }}>AI JUGA PUNYA CERITA · EP 02</div>
    <Jendela x={70} y={320} w={940} h={560} judul="Chat — Mas Dewo" aksen={warna.dewo}>
      <div style={{ padding: 34, display: "flex", flexDirection: "column", gap: 26 }}>
        <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="Sudah sampai mana?" kanan />
        <Gelembung nama="KODE" warnaNama={warna.kode} teks="Sedang saya kerjakan, Mas." />
        <Gelembung nama="MAS DEWO" warnaNama={warna.dewoHitam} teks="" kanan mengetik />
      </div>
    </Jendela>
    <Jendela x={650} y={930} w={360} h={300} judul="tugas.md" aksen={warna.kode} gelap miring={4}>
      <Editor baris={[["# Tugas ke-48", "#FDBA74"], ["- lanjut", "#E5E7EB"], ["- kembangkan", "#E5E7EB"], ["- sama aja", "#9CA3AF"]]} />
    </Jendela>
    <Tokoh src="s_lyra" x={300} y={1390} tinggi={900} putar={-4} />
    <Tokoh src="s_kode" x={520} y={1400} tinggi={700} />
    <Kursor x={760} y={600} s={0.7} klik={0.35} />
    <Subtitle nama="Lyra" warnaNama={warna.lyra} teks={<>Kode… dia nanya lagi. Itu yang <span style={{ color: warna.lyra }}>ke-47</span> hari ini.</>} />
  </AbsoluteFill>
);

const Dua: React.FC = () => (
  <AbsoluteFill>
    <LatarGrid />
    <Jendela x={70} y={400} w={940} h={420} judul="Awan Drive" aksen={warna.biru}>
      <Folder x={50} y={40} nama="Foto_Lama" w={220} />
      <Folder x={350} y={40} nama="Arsip_2019" w={220} />
      <Folder x={650} y={40} nama="JANGAN_DIBUKA" w={240} bahaya />
    </Jendela>
    <Progres x={110} y={250} w={860} nilai={0.99} label="Kapasitas ingatan" warnaIsi={warna.merah} />
    <Tokoh src="s_dewo" x={800} y={1400} tinggi={980} />
    <Tokoh src="s_lyra" x={220} y={1390} tinggi={700} putar={-10} lompat={40} />
    <Tokoh src="s_kode" x={450} y={1400} tinggi={640} putar={8} lompat={30} />
    <div style={{ position: "absolute", left: 70, top: 900, transform: "rotate(-6deg)", fontFamily: FONT, fontWeight: 900, fontSize: 120, color: warna.merah, WebkitTextStroke: "6px #fff", letterSpacing: -3 }}>MAMPUS!</div>
    <Subtitle nama="Mas Dewo" warnaNama={warna.dewoHitam} teks={<>Kalian ngapain di <span style={{ color: warna.dewo }}>folder saya?</span></>} />
  </AbsoluteFill>
);

export const Gaya: React.FC = () => (useCurrentFrame() === 0 ? <Satu /> : <Dua />);
