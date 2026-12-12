import React from "react";
import { AbsoluteFill, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DATA, DISPLAY, FONT, W } from "./tema";
import { LatarGerak } from "./mg";
import { Sub } from "./komponen";

/** Papan gaya tipografi "Lampu Sensor" (warna PRASARA, satir & greget). Hanya pratinjau gaya — belum ikut narasi. */

export const usePg = (dari: number, damping = 10, stiffness = 170) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - dari, fps, config: { damping, stiffness } });
};

/** Huruf tebal bergaya stiker: garis luar hutan + bayangan keras. */
export const Tebal: React.FC<{ teks: string; ukuran: number; warna?: string; garis?: number; style?: React.CSSProperties }> = ({ teks, ukuran, warna = W.putih, garis = 10, style }) => (
  <div style={{ fontFamily: DISPLAY, fontSize: ukuran, lineHeight: 0.95, color: warna, textTransform: "uppercase", WebkitTextStroke: `${garis}px ${W.malam}`, paintOrder: "stroke fill", textShadow: `0 ${garis}px 0 ${W.hutan}, 0 ${garis * 1.8}px 0 rgba(0,0,0,.45)`, letterSpacing: 1, ...style }}>{teks}</div>
);

/** Stiker miring: blok warna, bingkai tebal, bayangan keras, masuk dengan pegas "tempel". */
export const Stiker: React.FC<{ dari: number; teks: string; latar?: string; warna?: string; ukuran?: number; miring?: number; x: number; y: number }> = ({ dari, teks, latar = W.magenta, warna = W.malam, ukuran = 96, miring = -6, x, y }) => {
  const p = usePg(dari, 8, 220);
  const f = useCurrentFrame();
  if (f < dari) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${miring}deg) scale(${1.6 - 0.6 * p})`, opacity: Math.min(1, p * 2) }}>
      <div style={{ fontFamily: DISPLAY, fontSize: ukuran, lineHeight: 1, color: warna, background: latar, textTransform: "uppercase", padding: "14px 30px 18px", border: `8px solid ${W.malam}`, borderRadius: 18, boxShadow: `14px 16px 0 ${W.malam}`, whiteSpace: "pre-line", textAlign: "center" }}>{teks}</div>
    </div>
  );
};

export const TagTitik: React.FC<{ teks: string; x: number; y: number; warna?: string }> = ({ teks, x, y, warna = W.kuning }) => (
  <div style={{ position: "absolute", left: x, top: y, fontFamily: DATA, fontWeight: 700, fontSize: 26, letterSpacing: 4, color: warna, display: "flex", alignItems: "center", gap: 12 }}>
    <span style={{ width: 14, height: 14, borderRadius: 7, background: warna, boxShadow: `0 0 18px ${warna}` }} />{teks}
  </div>
);

export const Naik: React.FC<{ dari: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ dari, children, style }) => {
  const p = usePg(dari, 12, 200);
  const f = useCurrentFrame();
  if (f < dari) return null;
  return <div style={{ position: "absolute", ...style, transform: `translateY(${(1 - p) * 80}px)`, opacity: Math.min(1, p * 1.5) }}>{children}</div>;
};

export const Mahkota: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <svg width={160 * s} height={110 * s} viewBox="0 0 160 110" style={{ position: "absolute", left: x, top: y }}>
    <path d="M10 95 L20 25 L55 60 L80 10 L105 60 L140 25 L150 95 Z" fill={W.magenta} stroke={W.malam} strokeWidth={8} strokeLinejoin="round" />
    {[20, 80, 140].map((cx, i) => <circle key={i} cx={cx} cy={[25, 10, 25][i]} r={9} fill={W.putih} stroke={W.malam} strokeWidth={5} />)}
  </svg>
);

/* ───────────── panel ───────────── */

const P1: React.FC = () => {
  const f = useCurrentFrame();
  const tagihan = interpolate(f, [8, 40], [0.25, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  return (
    <LatarGerak>
      <TagTitik teks="TAGIHAN LISTRIK · ILUSTRASI" x={80} y={250} warna={W.koral} />
      <Naik dari={0} style={{ left: 80, top: 330 }}><Tebal teks="Penghuninya" ukuran={86} warna={W.abu} garis={6} /></Naik>
      <Naik dari={4} style={{ left: 80, top: 420 }}><Tebal teks="3 orang." ukuran={230} /></Naik>
      <Naik dari={14} style={{ left: 80, top: 700 }}><Tebal teks="Lampunya siap" ukuran={86} warna={W.abu} garis={6} /></Naik>
      <Stiker dari={22} teks="sambut 100 tamu" ukuran={104} latar={W.kuning} x={500} y={950} miring={-5} />
      <div style={{ position: "absolute", left: 80, top: 1110, width: 850, height: 54, borderRadius: 27, background: "rgba(225,243,233,.12)", border: `3px solid ${W.mint}` }}>
        <div style={{ width: `${tagihan * 100}%`, height: "100%", borderRadius: 27, background: `linear-gradient(90deg, ${W.magenta}, ${W.koral})` }} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 1060, fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.koral }}>METERAN: {tagihan > 0.95 ? "PANIK" : "NAIK TERUS"}</div>
      <Sub teks="Rumahnya kayak punya tiga penghuni, tapi lagi mempersiapkan kedatangan *seratus tamu.*" />
    </LatarGerak>
  );
};

const P2: React.FC = () => (
  <LatarGerak>
    <TagTitik teks="SOLUSI SI BAPAK" x={80} y={250} />
    {["Simpel.", "Cerdas.", "Hemat."].map((t, i) => (
      <Naik key={t} dari={i * 6} style={{ left: 80, top: 330 + i * 190, display: "flex", alignItems: "center", gap: 28 }}>
        <div style={{ width: 110, height: 110, borderRadius: 26, background: i === 2 ? W.kuning : W.hutan, border: `6px solid ${W.malam}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 70, color: i === 2 ? W.malam : W.kuning }}>✓</div>
        <Tebal teks={t} ukuran={170} warna={i === 2 ? W.kuning : W.putih} />
      </Naik>
    ))}
    <Mahkota x={430} y={930} />
    <Stiker dari={22} teks={"CEO tingkat\nkecamatan"} ukuran={92} x={540} y={1130} miring={4} />
    <Sub teks="Merasa dirinya adalah *Elon Musk tingkat kecamatan.*" />
  </LatarGerak>
);

const P3: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.max(0, 1 - Math.max(0, f - 6) / 18) * 14;
  const huruf = "MASALAHNYAAA…".split("");
  return (
    <AbsoluteFill style={{ background: W.malam }}>
      <AbsoluteFill style={{ background: `repeating-linear-gradient(-45deg, ${W.magenta} 0 46px, ${W.malam} 46px 92px)`, opacity: 0.12 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", justifyContent: "center", alignItems: "flex-end", transform: `translate(${Math.sin(f * 2.4) * g}px, ${Math.cos(f * 3.1) * g}px) rotate(-6deg)` }}>
        {huruf.map((h, i) => {
          const ekstra = i >= 9 && i < 12 ? (i - 8) * 0.28 : 0;
          const muncul = f >= i * 1.2;
          return <Tebal key={i} teks={h} ukuran={112 * (1 + ekstra)} warna={ekstra ? W.magenta : W.putih} garis={9} style={{ opacity: muncul ? 1 : 0, transform: `scaleY(${1 + ekstra * 0.4})`, transformOrigin: "50% 100%" }} />;
        })}
      </div>
      <Stiker dari={16} teks="plot twist" ukuran={60} latar={W.koral} x={760} y={560} miring={8} />
    </AbsoluteFill>
  );
};

const P4: React.FC = () => {
  const f = useCurrentFrame();
  const kedip = Math.floor(f / 4) % 2 === 0;
  return (
    <LatarGerak aksen={W.koral}>
      <Naik dari={0} style={{ left: 120, top: 280, width: 840 }}>
        <div style={{ background: W.mint, borderRadius: 26, border: `6px solid ${W.malam}`, boxShadow: `12px 14px 0 ${W.malam}`, overflow: "hidden" }}>
          <div style={{ background: W.hutan, padding: "16px 26px", display: "flex", alignItems: "center", gap: 14, fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.mint }}>
            <span style={{ width: 22, height: 22, borderRadius: 11, background: W.koral, opacity: kedip ? 1 : 0.35 }} />SENSOR.SYS · PERINGATAN
          </div>
          <div style={{ padding: "26px 30px 30px", fontFamily: FONT, color: W.tinta }}>
            <div style={{ fontSize: 38, fontWeight: 700 }}>Gerakan tidak terdeteksi.</div>
            <div style={{ fontSize: 50, fontWeight: 900, marginTop: 8 }}>Manusia dianggap <span style={{ color: "#B42318" }}>TIDAK ADA.</span></div>
            <div style={{ display: "flex", gap: 16, marginTop: 22 }}>
              <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, background: W.hutan, color: W.mint, padding: "10px 24px", borderRadius: 14 }}>LAMBAIKAN TANGAN</span>
              <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, border: `3px solid ${W.tinta}`, padding: "8px 22px", borderRadius: 14, opacity: 0.45 }}>BATAL</span>
            </div>
          </div>
        </div>
      </Naik>
      <Stiker dari={14} teks={"senam\npramuka"} ukuran={150} x={540} y={960} miring={-7} />
      {[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 830 + i * 22, top: 830 + i * 36, width: 70 - i * 14, height: 10, borderRadius: 5, background: W.magenta, transform: `rotate(${-30 + i * 25}deg)`, opacity: f > 18 ? 1 : 0 }} />)}
      <Sub teks="Bro cuma pengen berak, malah disuruh *senam pramuka.*" />
    </LatarGerak>
  );
};

const P5: React.FC = () => {
  const f = useCurrentFrame();
  const balik = interpolate(f, [10, 22], [0, 180], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <LatarGerak>
      <TagTitik teks="SEHARUSNYA" x={80} y={260} />
      <Naik dari={0} style={{ left: 80, top: 320 }}><Tebal teks="Alat → bantu manusia" ukuran={92} /></Naik>
      <TagTitik teks="KENYATAANNYA" x={80} y={500} warna={W.koral} />
      <Naik dari={4} style={{ left: 80, top: 560 }}><Tebal teks="Manusia → bantu alat" ukuran={92} warna={W.koral} /></Naik>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center" }}>
        <div style={{ transform: `rotate(${balik}deg)` }}><Tebal teks="KEBALIK" ukuran={250} warna={W.kuning} garis={12} /></div>
      </div>
      <Stiker dari={24} teks="anjir." ukuran={80} latar={W.magenta} x={830} y={1150} miring={10} />
      <Sub teks="Padahal sensor itu dipasang untuk manusia. *Kebalik,* anjir." />
    </LatarGerak>
  );
};

const P6: React.FC = () => {
  const f = useCurrentFrame();
  const apps = [["StokKu", "Stok"], ["JualCepat", "Penjualan"], ["hitung_ulang.xls", "Laporan"]];
  return (
    <LatarGerak>
      <TagTitik teks="KATANYA DIGITALISASI" x={80} y={250} />
      {apps.map(([nama, isi], i) => (
        <Naik key={nama} dari={i * 5} style={{ left: 80 + i * 40, top: 320 + i * 150, width: 820 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, background: W.mint, border: `5px solid ${W.malam}`, borderRadius: 22, padding: "18px 24px", boxShadow: `10px 12px 0 ${W.malam}`, fontFamily: FONT, color: W.tinta }}>
            <div style={{ width: 70, height: 70, borderRadius: 18, background: [W.hutan, W.hijauAksi, "#0F766E"][i], color: W.mint, fontFamily: DISPLAY, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{nama[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 900, fontSize: 36 }}>{nama}</div><div style={{ fontSize: 26, color: "#4B5F57", fontWeight: 600 }}>{isi} · transaksi #017 dicatat lagi</div></div>
            <div style={{ fontFamily: DISPLAY, fontSize: 64, color: "#B42318" }}>{f > i * 5 + 8 ? `${i + 1}×` : ""}</div>
          </div>
        </Naik>
      ))}
      <Naik dari={18} style={{ left: 80, top: 820 }}><Tebal teks="Kerja kelompok" ukuran={124} warna={W.kuning} /></Naik>
      <Naik dari={22} style={{ left: 80, top: 970 }}><Tebal teks="sama aplikasi?" ukuran={120} /></Naik>
      <Sub teks="Katanya digitalisasi. Kok malah jadi *kerja kelompok* sama aplikasi?" />
    </LatarGerak>
  );
};

const P7: React.FC = () => {
  const p = usePg(14, 14, 120);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: W.putih, marginBottom: 20 }}>Komen satu kata:</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 200, color: W.kuning, opacity: p, transform: `scale(${0.85 + 0.15 * p})`, textShadow: `0 0 50px rgba(74,222,128,.45)` }}>PRASARA</div>
    </AbsoluteFill>
  );
};

export const PANEL = [P1, P2, P3, P4, P5, P6, P7];
export const PANJANG = 40;

export const PapanGaya: React.FC = () => (
  <AbsoluteFill>
    {PANEL.map((P, i) => (
      <Sequence key={i} from={i * PANJANG} durationInFrames={PANJANG}><P /></Sequence>
    ))}
  </AbsoluteFill>
);
