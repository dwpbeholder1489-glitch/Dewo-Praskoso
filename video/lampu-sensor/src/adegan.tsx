import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Benda, Gelap, Latar, Tokoh } from "./komponen";
import { Chip, Guncang, Ledak, Muncul, useAt } from "./gerak";
import { Kinetik, LabelSimulasi } from "./mg";
import { Tudung } from "./ku";
import { LayarPrasara } from "./LayarPrasara";
import { Mahkota, Naik, Stiker, TagTitik, Tebal, usePg } from "./Gaya";
import { AMAN, DATA, DISPLAY, FONT, W } from "./tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lambai = (f: number, nama: string) => `${nama}_lambai${Math.floor(f / 5) % 2 ? "A" : "B"}_sedih`;

/* ───────────── rumah potongan: lampu per ruangan ───────────── */
type Ruang = "kamar" | "mandi" | "dapur" | "tamu";
// kotak ruangan dari Blender (0..1, kiri-atas) — dicetak skrip saat render rumah_*
const RUANG: Record<Ruang, [number, number, number, number]> = {
  kamar: [0.0679, 0.3278, 0.5, 0.5304], mandi: [0.5, 0.3278, 0.9321, 0.5304],
  dapur: [0.0679, 0.5304, 0.5, 0.7269], tamu: [0.5, 0.5304, 0.9321, 0.7269],
};
const Rumah: React.FC<{ nyala: Partial<Record<Ruang, boolean>>; skala?: number; asal?: string; children?: React.ReactNode }> = ({ nyala, skala = 1.25, asal = "50% 52%", children }) => {
  const f = useCurrentFrame();
  const s = skala * (1 + 0.0004 * f);
  return (
    <AbsoluteFill style={{ background: W.malam, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: asal }}>
        <Img src={staticFile("3d/rumah_gelap.png")} style={{ position: "absolute", width: 1080, height: 1920 }} />
        {(Object.keys(RUANG) as Ruang[]).filter((r) => nyala[r]).map((r) => {
          const [x0, y0, x1, y1] = RUANG[r];
          return <Img key={r} src={staticFile("3d/rumah_nyala.png")} style={{ position: "absolute", width: 1080, height: 1920, clipPath: `inset(${y0 * 100}% ${(1 - x1) * 100}% ${(1 - y1) * 100}% ${x0 * 100}%)` }} />;
        })}
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
/** label di tengah ruangan (koordinat dalam lapisan rumah). */
const LabelRuang: React.FC<{ r: Ruang; dari: number; teks: string; warna?: string }> = ({ r, dari, teks, warna = W.magenta }) => {
  const [x0, y0, x1, y1] = RUANG[r];
  return <Stiker dari={dari} teks={teks} ukuran={34} latar={warna} x={((x0 + x1) / 2) * 1080} y={(y0 + (y1 - y0) * (r === "dapur" || r === "tamu" ? 0.22 : 0.78)) * 1920} miring={-4} />;
};

/* ───────────── kotak peringatan sensor ───────────── */
const SensorSys: React.FC<{ dari: number; x?: number; y?: number; baris1?: string; baris2?: React.ReactNode; tombol?: string }> = ({ dari, x = 120, y = 260, baris1 = "Gerakan tidak terdeteksi.", baris2, tombol = "LAMBAIKAN TANGAN" }) => {
  const f = useCurrentFrame();
  const kedip = Math.floor(f / 4) % 2 === 0;
  return (
    <Naik dari={dari} style={{ left: x, top: y, width: 840 }}>
      <div style={{ background: W.mint, borderRadius: 26, border: `6px solid ${W.malam}`, boxShadow: `12px 14px 0 ${W.malam}`, overflow: "hidden" }}>
        <div style={{ background: W.hutan, padding: "16px 26px", display: "flex", alignItems: "center", gap: 14, fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.mint }}>
          <span style={{ width: 22, height: 22, borderRadius: 11, background: W.koral, opacity: kedip ? 1 : 0.35 }} />SENSOR.SYS · PERINGATAN
        </div>
        <div style={{ padding: "24px 30px 28px", fontFamily: FONT, color: W.tinta }}>
          <div style={{ fontSize: 38, fontWeight: 700 }}>{baris1}</div>
          <div style={{ fontSize: 50, fontWeight: 900, marginTop: 6 }}>{baris2 ?? <>Manusia dianggap <span style={{ color: "#B42318" }}>TIDAK ADA.</span></>}</div>
          {tombol && (
            <div style={{ display: "flex", gap: 16, marginTop: 20 }}>
              <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, background: W.hutan, color: W.mint, padding: "10px 24px", borderRadius: 14 }}>{tombol}</span>
              <span style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, border: `3px solid ${W.tinta}`, padding: "8px 22px", borderRadius: 14, opacity: 0.45 }}>BATAL</span>
            </div>
          )}
        </div>
      </div>
    </Naik>
  );
};

const Gelapkan: React.FC<{ kuat: number }> = ({ kuat }) => <AbsoluteFill style={{ background: `rgba(0,10,8,${kuat})` }} />;

/* ═════════════════════════ ADEGAN ═════════════════════════ */

// 0.0 — bapak kesal sama tagihan listrik
export const A_Hook = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const m = interpolate(f, [at(1.5), at(3.5)], [0.2, 1], klem);
  return (
    <Gelap>
      <TagTitik teks="TAGIHAN LISTRIK · ILUSTRASI" x={AMAN.kiri} y={AMAN.atas + 20} warna={W.koral} />
      <Kinetik teks={"Bapak ini\n*kesel banget.*"} dari={2} y={300} ukuran={150} tinggiBaris={0.95} jeda={4} />
      <Naik dari={at(1.2)} style={{ left: 560, top: 640, width: 400 }}>
        <div style={{ background: W.mint, border: `6px solid ${W.malam}`, borderRadius: 24, padding: "20px 24px", boxShadow: `10px 12px 0 ${W.malam}`, transform: "rotate(4deg)", fontFamily: FONT, color: W.tinta }}>
          <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 24, letterSpacing: 2 }}>TAGIHAN LISTRIK</div>
          <div style={{ fontFamily: DISPLAY, fontSize: 64, marginTop: 4 }}>Rp ???.???</div>
          <div style={{ height: 22, borderRadius: 11, background: "#cfe3d8", marginTop: 12, overflow: "hidden" }}>
            <div style={{ width: `${m * 100}%`, height: "100%", background: `linear-gradient(90deg, ${W.magenta}, ${W.koral})` }} />
          </div>
        </div>
      </Naik>
      <Tokoh nama="bapak_berdiri_marah" x={330} kaki={1270} tinggi={620} masuk={4} goyang={at(2.4)} />
      <Stiker dari={at(2.6)} teks="naik terus" ukuran={58} latar={W.koral} x={770} y={970} miring={-8} />
    </Gelap>
  );
};

// 4.0 — lampu menyala di ruangan kosong satu per satu
export const A_Rumah = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const nyala = { kamar: f >= at(6.3), dapur: f >= at(8.9), mandi: f >= at(11.2) };
  return (
    <AbsoluteFill>
      <Rumah nyala={nyala}>
        <LabelRuang r="kamar" dari={at(6.4)} teks="anak: udah keluar" />
        <LabelRuang r="dapur" dari={at(9.0)} teks="istri: udah keluar" />
        <LabelRuang r="mandi" dari={at(11.3)} teks="kosong melompong" warna={W.koral} />
      </Rumah>
      <Tudung sampai={30} />
      <TagTitik teks="RUMAH SI BAPAK · MALAM" x={AMAN.kiri} y={AMAN.atas + 20} />
    </AbsoluteFill>
  );
};

// 12.4 — tiga penghuni, lampunya siap sambut seratus tamu
export const A_Seratus = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const m = interpolate(f, [at(13), at(16.5)], [0.3, 1], klem);
  return (
    <Rumah nyala={{ kamar: true, dapur: true, mandi: true, tamu: true }} skala={1.5} asal="50% 45%">
      <Gelapkan kuat={0.72} />
      <AbsoluteFill style={{ transform: `scale(${1 / 1.5})`, transformOrigin: "50% 45%" }}>
        <Naik dari={at(12.6)} style={{ left: 80, top: 300 }}><Tebal teks="Penghuninya" ukuran={86} warna={W.abu} garis={6} /></Naik>
        <Naik dari={at(13.6)} style={{ left: 80, top: 390 }}><Tebal teks="3 orang." ukuran={230} /></Naik>
        <Naik dari={at(14.8)} style={{ left: 80, top: 680 }}><Tebal teks="Lampunya siap" ukuran={86} warna={W.abu} garis={6} /></Naik>
        <Stiker dari={at(16.0)} teks="sambut 100 tamu" ukuran={104} latar={W.kuning} x={500} y={930} miring={-5} />
        <div style={{ position: "absolute", left: 80, top: 1080, fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.koral }}>METERAN: {m > 0.95 ? "PANIK" : "NAIK TERUS"}</div>
        <div style={{ position: "absolute", left: 80, top: 1130, width: 850, height: 50, borderRadius: 25, background: "rgba(225,243,233,.12)", border: `3px solid ${W.mint}` }}>
          <div style={{ width: `${m * 100}%`, height: "100%", borderRadius: 25, background: `linear-gradient(90deg, ${W.magenta}, ${W.koral})` }} />
        </div>
      </AbsoluteFill>
    </Rumah>
  );
};

// 17.2 — akhirnya si bapak menemukan solusi
export const A_Solusi = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Akhirnya…"} dari={at(17.4)} y={300} ukuran={100} warna={W.abu} />
      <Kinetik teks={"*solusi.*"} dari={at(18.6)} y={410} ukuran={230} />
      <Tokoh nama="bapak_tunjuk_senyum" x={430} kaki={1280} tinggi={640} masuk={at(17.5)} />
      <Ledak dari={at(18.6)} x={760} y={560} r={240} warna={W.kuning} />
    </Gelap>
  );
};

// 19.8 — lampu sensor gerak: ada orang nyala, nggak ada gerakan mati
export const A_Sensor = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const on = f >= at(22.6) && f < at(25.35);
  const kerucut = interpolate(f, [at(20.4), at(21.2)], [0, 1], klem);
  return (
    <Gelap>
      <Kinetik teks={"Lampu\n*sensor gerak.*"} dari={at(20.0)} y={250} ukuran={120} tinggiBaris={0.95} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: kerucut * (on ? 0.9 : 0.4) }}>
        <defs><linearGradient id="kr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={on ? "#FFE7A8" : W.kuning} stopOpacity=".55" /><stop offset="1" stopColor={on ? "#FFE7A8" : W.kuning} stopOpacity="0" /></linearGradient></defs>
        <path d="M540 760 L170 1300 L910 1300 Z" fill="url(#kr)" />
        {!on && [0, 1, 2].map((i) => <path key={i} d={`M${540 - 120 - i * 110} ${900 + i * 130} Q540 ${960 + i * 150} ${540 + 120 + i * 110} ${900 + i * 130}`} stroke={W.kuning} strokeWidth={5} fill="none" strokeDasharray="14 16" strokeDashoffset={-f * 2} />)}
      </svg>
      <Benda nama={on ? "lampu_sensor_nyala" : "lampu_sensor_mati"} x={540} y={700} lebar={560} masuk={at(19.9)} />
      <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, top: 1080, display: "flex", flexDirection: "column", gap: 20, alignItems: "center" }}>
        <Muncul dari={at(21.9)} style={{ position: "relative" }}><Chip teks="ADA ORANG  →  NYALA" tanda="ya" ukuran={50} /></Muncul>
        <Muncul dari={at(24.1)} style={{ position: "relative" }}><Chip teks="NGGAK GERAK  →  MATI" tanda="tidak" ukuran={50} /></Muncul>
      </div>
    </Gelap>
  );
};

// 25.9 — simpel, cerdas, hemat
export const A_Hemat = () => {
  const at = useAt();
  const t = [25.97, 26.71, 27.51];
  return (
    <Gelap>
      <TagTitik teks="KATA SI BAPAK" x={80} y={AMAN.atas + 20} />
      {["Simpel.", "Cerdas.", "Hemat."].map((s, i) => (
        <Naik key={s} dari={at(t[i])} style={{ left: 80, top: 360 + i * 200, display: "flex", alignItems: "center", gap: 28 }}>
          <div style={{ width: 120, height: 120, borderRadius: 28, background: i === 2 ? W.kuning : W.hutan, border: `6px solid ${W.malam}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 76, color: i === 2 ? W.malam : W.kuning }}>✓</div>
          <Tebal teks={s} ukuran={180} warna={i === 2 ? W.kuning : W.putih} />
        </Naik>
      ))}
    </Gelap>
  );
};

// 28.19 — dipasang di hampir seluruh ruangan
export const A_Pasang = () => {
  const at = useAt();
  const urut: Ruang[] = ["kamar", "mandi", "dapur", "tamu"];
  return (
    <AbsoluteFill>
      <Rumah nyala={{}} skala={1.2}>
        {urut.map((r, i) => <LabelRuang key={r} r={r} dari={at(28.5 + i * 0.45)} teks="sensor ✓" warna={W.kuning} />)}
      </Rumah>
      <Tudung sampai={30} />
      <Kinetik teks={"Dipasang di\n*hampir semua ruangan.*"} dari={at(28.3)} y={AMAN.atas + 30} ukuran={84} tinggiBaris={1.0} />
    </AbsoluteFill>
  );
};

// 30.87 — sebulan kemudian tagihan turun; si bapak bangga
export const A_Turun = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(31.6), at(32.8)], [0, 1], { ...klem, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const bar = (label: string, h: number, warna: string, x: number) => (
    <div style={{ position: "absolute", left: x, bottom: 1920 - 1120, width: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
      <div style={{ width: 200, height: h, borderRadius: 22, background: warna, border: `6px solid ${W.malam}`, boxShadow: `10px 10px 0 ${W.malam}` }} />
      <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 28, color: W.putih, position: "absolute", bottom: -50, whiteSpace: "nowrap" }}>{label}</div>
    </div>
  );
  return (
    <Gelap>
      <Kinetik teks={"Sebulan kemudian…"} dari={at(31.0)} y={250} ukuran={90} warna={W.abu} />
      <Kinetik teks={"Tagihan *turun.*"} dari={at(32.0)} y={350} ukuran={130} />
      {bar("Bulan lalu", 520, W.koral, 120)}
      {bar("Bulan ini", 520 - 300 * p, W.kuning, 380)}
      <LabelSimulasi x={120} y={1180} />
      <Tokoh nama="bapak_lipat_senyum" x={820} kaki={1180} tinggi={520} masuk={at(33.7)} />
      <Stiker dari={at(34.0)} teks="bangga banget" ukuran={60} x={820} y={640} miring={6} />
    </Gelap>
  );
};

// 35.1 — Elon Musk tingkat kecamatan
export const A_CEO = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = usePg(at(35.6), 9, 160);
  return (
    <Gelap>
      <Tokoh nama="bapak_lipat_senyum" x={540} kaki={1300} tinggi={760} />
      {f >= at(35.6) && <div style={{ position: "absolute", left: 0, top: 0, transform: `translateY(${(1 - p) * -300}px)` }}><Mahkota x={440} y={410} s={1.25} /></div>}
      <Ledak dari={at(36.4)} x={540} y={300} r={300} warna={W.magenta} />
      <Stiker dari={at(36.4)} teks={"CEO tingkat\nkecamatan"} ukuran={100} x={540} y={300} miring={-4} />
    </Gelap>
  );
};

// 38.5 — MASALAHNYAAA…
export const A_Masalah = () => {
  const f = useCurrentFrame();
  const g = Math.max(0, 1 - Math.max(0, f - 6) / 18) * 16;
  const huruf = "MASALAHNYAAA…".split("");
  return (
    <AbsoluteFill style={{ background: W.malam }}>
      <AbsoluteFill style={{ background: `repeating-linear-gradient(-45deg, ${W.magenta} 0 46px, ${W.malam} 46px 92px)`, opacity: 0.14, transform: `translateX(${(f * 3) % 130}px)` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", alignItems: "flex-end", transform: `translate(${Math.sin(f * 2.4) * g}px, ${Math.cos(f * 3.1) * g}px) rotate(-6deg)` }}>
        {huruf.map((h, i) => {
          const ekstra = i >= 9 && i < 12 ? (i - 8) * 0.28 : 0;
          return <Tebal key={i} teks={h} ukuran={112 * (1 + ekstra)} warna={ekstra ? W.magenta : W.putih} garis={9} style={{ opacity: f >= i * 1.2 ? 1 : 0, transform: `scaleY(${1 + ekstra * 0.4})`, transformOrigin: "50% 100%" }} />;
        })}
      </div>
      <Stiker dari={20} teks="plot twist" ukuran={60} latar={W.koral} x={760} y={600} miring={8} />
    </AbsoluteFill>
  );
};

// 40.5 — kamar mandi: lampu mati, melambai, nyala, mati lagi
export const A_KamarMandi = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const s = (x: number) => f >= at(x);
  const mati = (s(44.2) && !s(47.8)) || s(49.9);
  const melambai = s(45.9) && !s(48.0);
  const nama = melambai ? `kamar_mandi_lambai${Math.floor(f / 5) % 2 ? "A" : "B"}` : "kamar_mandi_diam";
  return (
    <Latar nama={nama} skala={1.08} zoom={0.05} asal="50% 45%">
      {mati && <Gelapkan kuat={0.86} />}
      <TagTitik teks="SUATU MALAM · KAMAR MANDI" x={AMAN.kiri} y={AMAN.atas + 20} warna={W.kuning} />
      {!s(44.2) && <Kinetik teks={"Lagi *buang\nair besar.*"} dari={at(41.6)} y={AMAN.atas + 80} ukuran={96} tinggiBaris={0.95} />}
      {s(44.2) && !s(45.9) && <Stiker dari={at(44.2)} teks="PET." ukuran={140} latar={W.koral} x={540} y={520} miring={-6} />}
      {melambai && <Stiker dari={at(46.0)} teks="dadah, sensor!" ukuran={64} x={700} y={460} miring={6} />}
      {s(47.8) && !s(49.9) && <Stiker dari={at(47.8)} teks="nyala lagi ✓" ukuran={64} latar={W.kuning} x={540} y={470} miring={-4} />}
      {s(49.9) && <Stiker dari={at(49.9)} teks="PET. (lagi)" ukuran={110} latar={W.koral} x={540} y={520} miring={5} />}
    </Latar>
  );
};

// 51.5 — melambai berkali-kali → senam pramuka
export const A_Senam = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const fase = Math.floor(f / 5) % 2;
  const kedip = Math.floor(f / 18) % 3 === 2;
  const hitung = Math.min(23, 1 + Math.floor(Math.max(0, f - at(51.7)) / 10));
  return (
    <Guncang dari={at(55.2)} kuat={10}>
      <Latar nama={`kamar_mandi_lambai${fase ? "A" : "B"}`} skala={1.12} zoom={0.04} asal="50% 45%">
        {kedip && <Gelapkan kuat={0.8} />}
        <div style={{ position: "absolute", left: AMAN.kiri, top: AMAN.atas + 20, fontFamily: DATA, fontWeight: 700, fontSize: 34, color: W.putih, background: "rgba(3,35,27,.85)", border: `3px solid ${W.kuning}`, borderRadius: 16, padding: "10px 20px" }}>LAMBAIAN KE-<span style={{ color: W.kuning, fontSize: 46 }}>{hitung}</span></div>
        {f < at(55.0) && <Kinetik teks={"*Berkali-kali.*"} dari={at(53.2)} y={AMAN.atas + 110} ukuran={110} />}
        <Stiker dari={at(55.6)} teks={"senam\npramuka"} ukuran={150} x={540} y={560} miring={-7} />
      </Latar>
    </Guncang>
  );
};

// 57.5 — anak belajar, istri baca buku, tamu duduk santai — semua melambai
const KartuOrang: React.FC<{ dari: number; lambaiDari: number; y: number; diam: string; orang: string; label: string; warna: string; cermin?: boolean }> = ({ dari, lambaiDari, y, diam, orang, label, warna, cermin = false }) => {
  const f = useCurrentFrame();
  const gerak = f >= lambaiDari;
  const gelap = gerak && Math.floor((f - lambaiDari) / 20) % 4 === 0;
  return (
    <Naik dari={dari} style={{ left: 80, top: y, width: 860, height: 300 }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 28, background: `linear-gradient(160deg, ${warna}, ${W.hutan})`, border: `6px solid ${W.malam}`, boxShadow: `12px 14px 0 ${W.malam}`, overflow: "hidden" }}>
        {gelap && <div style={{ position: "absolute", inset: 0, background: "rgba(0,10,8,.75)" }} />}
      </div>
      <div style={{ position: "absolute", left: 0, top: -60, width: 860, height: 360, overflow: "hidden", borderRadius: "0 0 28px 28px" }}>
        <Tokoh nama={gerak ? lambai(f, orang) : diam} x={cermin ? 640 : 220} kaki={420} tinggi={380} cermin={cermin} />
      </div>
      <div style={{ position: "absolute", [cermin ? "left" : "right"]: 34, top: 110, fontFamily: DISPLAY, fontSize: 64, color: W.putih, textTransform: "uppercase", WebkitTextStroke: `6px ${W.malam}`, paintOrder: "stroke fill" }}>{label}</div>
      {gerak && <div style={{ position: "absolute", [cermin ? "left" : "right"]: 34, top: 190, fontFamily: DATA, fontWeight: 700, fontSize: 28, color: W.magenta }}>+ wajib melambai</div>}
    </Naik>
  );
};
export const A_Semua = () => {
  const at = useAt();
  return (
    <Gelap>
      <KartuOrang dari={at(57.7)} lambaiDari={at(59.6)} y={AMAN.atas + 30} diam="anak_baca_mikir" orang="anak" label="Belajar" warna="#1D4E89" />
      <KartuOrang dari={at(61.5)} lambaiDari={at(62.8)} y={AMAN.atas + 380} diam="istri_baca_senyum" orang="istri" label="Baca buku" warna="#7A2E4A" cermin />
      <KartuOrang dari={at(64.0)} lambaiDari={at(66.5)} y={AMAN.atas + 730} diam="tamu_berdiri_senyum" orang="tamu" label="Duduk santai" warna="#1F6F5C" />
    </Gelap>
  );
};

// 69.1 — semua penghuni menyesuaikan perilaku demi sensor
export const A_Menyesuaikan = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const orang: [string, number][] = [["bapak", 200], ["istri", 540], ["anak", 880]];
  const panah = interpolate(f, [at(73.2), at(74.2)], [0, 1], klem);
  return (
    <Gelap>
      <Kinetik teks={"Semua\n*menyesuaikan diri*"} dari={at(69.4)} y={AMAN.atas + 10} ukuran={96} tinggiBaris={0.95} />
      <Benda nama="lampu_sensor_mati" x={540} y={660} lebar={360} masuk={at(69.6)} />
      <Stiker dari={at(73.6)} teks="demi sensor" ukuran={60} x={780} y={560} miring={6} />
      {orang.map(([o, x], i) => (
        <React.Fragment key={o}>
          <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: panah }}>
            <line x1={x} y1={980} x2={540 + (x - 540) * 0.25} y2={800} stroke={W.magenta} strokeWidth={10} strokeLinecap="round" strokeDasharray="20 18" strokeDashoffset={f * 3} />
          </svg>
          <Tokoh nama={lambai(f + i * 3, o)} x={x} kaki={1190} tinggi={o === "anak" ? 300 : 360} masuk={at(70 + i * 0.5)} />
        </React.Fragment>
      ))}
    </Gelap>
  );
};

// 76.53 — padahal sensor dipasang untuk kebutuhan manusia
export const A_Padahal = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(78), at(79)], [0, 1], klem);
  return (
    <Gelap>
      <Kinetik teks={"Padahal dipasang buat\n*kebutuhan manusia.*"} dari={at(76.8)} y={AMAN.atas + 10} ukuran={80} tinggiBaris={1.0} />
      <Benda nama="lampu_sensor_nyala" x={540} y={680} lebar={340} masuk={at(76.8)} />
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, opacity: p }}>
        <line x1={540} y1={820} x2={540} y2={980} stroke={W.kuning} strokeWidth={12} strokeLinecap="round" />
        <path d="M510 960 L540 1000 L570 960" stroke={W.kuning} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Tokoh nama="bapak_tunjuk_senyum" x={300} kaki={1190} tinggi={360} masuk={at(77)} />
      <Tokoh nama="istri_baca_senyum" x={560} kaki={1190} tinggi={360} masuk={at(77.3)} />
      <Tokoh nama="anak_baca_mikir" x={810} kaki={1190} tinggi={300} masuk={at(77.6)} />
    </Gelap>
  );
};

// 81.13 — KEBALIK, anjir.
export const A_Kebalik = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const balik = interpolate(f, [at(81.3), at(81.8)], [0, 180], { ...klem, easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <Guncang dari={at(81.8)} kuat={18}>
      <Gelap>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center" }}>
          <div style={{ transform: `rotate(${balik}deg)` }}><Tebal teks="KEBALIK" ukuran={190} warna={W.kuning} garis={12} /></div>
        </div>
        <Stiker dari={at(81.9)} teks="anjir." ukuran={90} x={800} y={1030} miring={10} />
      </Gelap>
    </Guncang>
  );
};

// 82.57 — alat bantu manusia → manusia bantu alat
export const A_Tukar = () => {
  const at = useAt();
  return (
    <Gelap>
      <TagTitik teks="SEHARUSNYA" x={80} y={AMAN.atas + 60} />
      <Naik dari={at(82.8)} style={{ left: 80, top: AMAN.atas + 120 }}><Tebal teks="Alat → bantu manusia" ukuran={96} /></Naik>
      <TagTitik teks="SEKARANG" x={80} y={AMAN.atas + 380} warna={W.koral} />
      <Naik dari={at(85.8)} style={{ left: 80, top: AMAN.atas + 440 }}><Tebal teks="Manusia → bantu alat" ukuran={96} warna={W.koral} /></Naik>
      <Tokoh nama="bapak_bingung_sedih" x={540} kaki={1290} tinggi={420} masuk={at(86.2)} />
    </Gelap>
  );
};

// 89.0 — hal seperti ini sering terjadi
export const A_Sering = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Dan ini\n*sering terjadi.*"} dari={at(89.2)} y={420} ukuran={150} tinggiBaris={0.95} />
      <Stiker dari={at(90.6)} teks="bukan cuma lampu" ukuran={70} latar={W.koral} x={600} y={1020} miring={-5} />
    </Gelap>
  );
};

// 92.03 — sistem dibuat mempermudah… malah menambah pekerjaan
export const A_Tambahan = () => {
  const at = useAt();
  const tugas: [number, string][] = [[96.6, "+ input ulang"], [97.2, "+ cek manual"], [97.8, "+ salin data"], [98.4, "+ rekap tiap malam"]];
  return (
    <Gelap>
      <Kinetik teks={"Sistem dibuat buat\n*mempermudah.*"} dari={at(92.3)} y={AMAN.atas + 20} ukuran={86} tinggiBaris={1.0} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 560, display: "flex", flexDirection: "column", gap: 18 }}>
        {tugas.map(([t, s], i) => (
          <Muncul key={i} dari={at(t)} style={{ position: "relative", transform: `rotate(${(i % 2 ? 2 : -2)}deg)` }}><Chip teks={s} tanda="tidak" ukuran={52} /></Muncul>
        ))}
      </div>
      <Stiker dari={at(97.4)} teks={"pekerjaan\ntambahan"} ukuran={90} x={760} y={1080} miring={-6} />
    </Gelap>
  );
};

// 99.23 — bukan karena rusak; bekerja sempurna sesuai aturan
export const A_Aturan = () => {
  const at = useAt();
  return (
    <Gelap>
      <Stiker dari={at(99.6)} teks="bukan rusak" ukuran={110} latar={W.kuning} x={540} y={AMAN.atas + 120} miring={-4} />
      <Naik dari={at(101.7)} style={{ left: 110, top: 560, width: 860 }}>
        <div style={{ background: "#021A14", border: `4px solid ${W.kuning}`, borderRadius: 26, padding: "28px 34px", fontFamily: DATA, fontWeight: 700, fontSize: 44, color: W.mint, lineHeight: 1.5, boxShadow: `12px 14px 0 ${W.malam}` }}>
          <div style={{ color: W.abu, fontSize: 30 }}>// aturan sensor</div>
          <div>JIKA <span style={{ color: W.kuning }}>ada gerak</span> → NYALA</div>
          <div>JIKA <span style={{ color: W.koral }}>diam</span> → MATI</div>
        </div>
      </Naik>
      <Stiker dari={at(103.2)} teks="bekerja sempurna ✓" ukuran={64} x={600} y={1060} miring={5} />
    </Gelap>
  );
};

// 105.27 — masalahnya: manusia diam = tidak ada
export const A_NggakAda = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const scan = ((f - at(106.6)) * 12) % 560;
  return (
    <Gelap>
      <Kinetik teks={"Masalahnya…"} dari={at(105.4)} y={AMAN.atas + 10} ukuran={96} warna={W.abu} />
      <SensorSys dari={at(106.6)} y={AMAN.atas + 130} tombol="" />
      <Tokoh nama="bapak_bingung_sedih" x={540} kaki={1300} tinggi={440} masuk={at(107)} />
      {f > at(107) && <div style={{ position: "absolute", left: 300, top: 860 + scan, width: 480, height: 6, background: W.koral, boxShadow: `0 0 24px ${W.koral}`, opacity: 0.85 }} />}
      <div style={{ position: "absolute", left: 650, top: 980, fontFamily: DATA, fontWeight: 700, fontSize: 34, color: W.koral, opacity: f > at(109.2) ? 1 : 0 }}>ORANG: 0</div>
    </Gelap>
  );
};

// 111.07 — bisa mendeteksi gerakan, tapi nggak memahami kebutuhan
export const A_GerakButuh = () => {
  const at = useAt();
  return (
    <Gelap>
      <TagTitik teks="SENSOR BISA" x={80} y={AMAN.atas + 60} />
      <Naik dari={at(111.3)} style={{ left: 80, top: AMAN.atas + 120, display: "flex", gap: 24, alignItems: "center" }}><Tebal teks="✓ Deteksi gerakan" ukuran={100} warna={W.kuning} /></Naik>
      <TagTitik teks="SENSOR NGGAK BISA" x={80} y={AMAN.atas + 380} warna={W.koral} />
      <Naik dari={at(113.4)} style={{ left: 80, top: AMAN.atas + 440 }}><Tebal teks="✗ Paham kebutuhan" ukuran={100} warna={W.koral} /></Naik>
      <Stiker dari={at(114.2)} teks="gerak ≠ butuh" ukuran={80} x={560} y={1040} miring={-5} />
    </Gelap>
  );
};

// 115.07 — sekarang bayangin lo punya bisnis
export const A_Bisnis = () => {
  const at = useAt();
  return (
    <Latar nama="latar_toko" skala={1.05} zoom={0.05} gelap={0.2}>
      <Tudung />
      <Kinetik teks={"Bayangin lo\npunya *bisnis.*"} dari={at(115.3)} y={AMAN.atas + 20} ukuran={120} tinggiBaris={0.95} />
      <Tokoh nama="juragan_hp_senyum" x={540} kaki={1300} tinggi={620} masuk={at(115.6)} />
      <Muncul dari={at(118.4)} style={{ left: 560, top: 720 }}><Chip teks="⚡ Sistem digital" tanda="ya" ukuran={46} /></Muncul>
    </Latar>
  );
};

// 121.3 — satu transaksi dicatat di tiga aplikasi
export const A_TigaApp = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const apps: [string, string, number, string][] = [["StokKu", "Stok", 125.8, W.hutan], ["JualCepat", "Penjualan", 127.7, W.hijauAksi], ["hitung_ulang.xls", "Laporan keuangan", 129.5, "#0F766E"]];
  return (
    <Gelap>
      <Kinetik teks={"1 transaksi →\n*3 aplikasi.*"} dari={at(121.6)} y={AMAN.atas + 10} ukuran={100} tinggiBaris={0.95} />
      {apps.map(([nama, isi, t, warna], i) => (
        <Naik key={nama} dari={at(t)} style={{ left: 80 + i * 30, top: 560 + i * 170, width: 830 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, background: W.mint, border: `5px solid ${W.malam}`, borderRadius: 22, padding: "20px 24px", boxShadow: `10px 12px 0 ${W.malam}`, fontFamily: FONT, color: W.tinta }}>
            <div style={{ width: 76, height: 76, borderRadius: 18, background: warna, color: W.mint, fontFamily: DISPLAY, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{nama[0].toUpperCase()}</div>
            <div style={{ flex: 1 }}><div style={{ fontWeight: 900, fontSize: 38 }}>{nama}</div><div style={{ fontSize: 27, color: "#4B5F57", fontWeight: 600 }}>{isi} · transaksi #017 dicatat lagi</div></div>
            <div style={{ fontFamily: DISPLAY, fontSize: 70, color: "#B42318" }}>{f > at(t) + 10 ? `${i + 1}×` : ""}</div>
          </div>
        </Naik>
      ))}
      <Stiker dari={at(132.9)} teks="digitalisasi?" ukuran={70} latar={W.koral} x={700} y={1110} miring={-6} />
      <div style={{ position: "absolute", left: 80, top: 1180, fontFamily: DATA, fontWeight: 700, fontSize: 24, color: W.abu, letterSpacing: 2 }}>NAMA APLIKASI FIKTIF</div>
    </Gelap>
  );
};

// 134.73 — kerja kelompok sama aplikasi
export const A_Kelompok = () => {
  const at = useAt();
  return (
    <Gelap>
      <Naik dari={at(135.0)} style={{ left: 80, top: AMAN.atas + 40 }}><Tebal teks="Kerja kelompok" ukuran={128} warna={W.kuning} /></Naik>
      <Naik dari={at(136.0)} style={{ left: 80, top: AMAN.atas + 180 }}><Tebal teks="sama aplikasi?" ukuran={110} /></Naik>
      <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1300} tinggi={620} masuk={at(135.2)} />
    </Gelap>
  );
};

// 137.5 — mengurangi beban, bukan memindahkan
export const A_Beban = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const kecil = interpolate(f, [at(139), at(140.4)], [1, 0.45], klem);
  const geser = interpolate(f, [at(141.5), at(142.8)], [0, 1], { ...klem, easing: (t) => 1 - Math.pow(1 - t, 3) });
  const Beban: React.FC<{ s: number; teks: string; warna: string }> = ({ s, teks, warna }) => (
    <div style={{ width: 260 * s, height: 200 * s, borderRadius: 26, background: warna, border: `6px solid ${W.malam}`, boxShadow: `10px 12px 0 ${W.malam}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 64 * s, color: W.malam }}>{teks}</div>
  );
  return (
    <Gelap>
      <TagTitik teks="SISTEM YANG BAIK" x={80} y={AMAN.atas + 30} />
      <Naik dari={at(137.8)} style={{ left: 80, top: AMAN.atas + 80 }}><Tebal teks="Mengurangi beban" ukuran={104} warna={W.kuning} /></Naik>
      <div style={{ position: "absolute", left: 80, top: 520, width: 400, height: 240, display: "flex", alignItems: "center", justifyContent: "center" }}><Beban s={kecil} teks="BEBAN" warna={W.kuning} /></div>
      {f >= at(140.9) && (
        <>
          <TagTitik teks="BUKAN SEKADAR" x={80} y={830} warna={W.koral} />
          <Naik dari={at(141.1)} style={{ left: 80, top: 880 }}><Tebal teks="Memindahkan beban" ukuran={96} warna={W.koral} /></Naik>
          <div style={{ position: "absolute", left: 80 + geser * 500, top: 1010 }}><Beban s={0.8} teks="BEBAN" warna={W.koral} /></div>
          <div style={{ position: "absolute", left: 80, top: 1200, width: 900, display: "flex", justifyContent: "space-between", fontFamily: DATA, fontWeight: 700, fontSize: 28, color: W.abu }}><span>DARI: MANUSIA</span><span>KE: APLIKASI (TETAP BERAT)</span></div>
        </>
      )}
    </Gelap>
  );
};

// 143.53 — alat bukan bikin manusia makin sibuk
export const A_Sibuk = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const notif = [[150, 620], [820, 560], [180, 900], [860, 860], [520, 520], [120, 1120], [880, 1120]];
  return (
    <Gelap>
      <Kinetik teks={"Bukan bikin lo\n*makin sibuk.*"} dari={at(143.8)} y={AMAN.atas + 10} ukuran={110} tinggiBaris={0.95} />
      <Tokoh nama="juragan_kaget_kaget" x={540} kaki={1300} tinggi={600} masuk={at(144)} goyang={at(146.4)} />
      {notif.map(([x, y], i) => f >= at(145 + i * 0.35) && (
        <div key={i} style={{ position: "absolute", left: x - 50, top: y, width: 100, height: 100, borderRadius: 50, background: W.koral, border: `5px solid ${W.malam}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 48, color: W.malam, transform: `scale(${Math.min(1, (f - at(145 + i * 0.35)) / 6)})` }}>+1</div>
      ))}
    </Gelap>
  );
};

// 148.73 — lebih banyak waktu untuk hal penting
export const A_Waktu = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const p = interpolate(f, [at(149.5), at(152.5)], [0, 0.72], klem);
  const r = 190;
  const c = 2 * Math.PI * r;
  return (
    <Gelap>
      <Kinetik teks={"Tapi bikin lo punya\n*lebih banyak waktu.*"} dari={at(149.0)} y={AMAN.atas + 10} ukuran={86} tinggiBaris={1.0} />
      <svg width={500} height={500} style={{ position: "absolute", left: 290, top: 520 }}>
        <circle cx={250} cy={250} r={r} stroke="rgba(225,243,233,.15)" strokeWidth={46} fill="none" />
        <circle cx={250} cy={250} r={r} stroke={W.kuning} strokeWidth={46} fill="none" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90 250 250)" strokeLinecap="round" />
        <text x={250} y={240} textAnchor="middle" fontFamily="Anton" fontSize={86} fill={W.putih}>WAKTU</text>
        <text x={250} y={300} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={32} fill={W.kuning}>LUANG</text>
      </svg>
      <div style={{ position: "absolute", left: AMAN.kiri, right: AMAN.kanan, top: 1080, display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        {["Keluarga", "Pelanggan", "Strategi"].map((t, i) => <Muncul key={t} dari={at(151.3 + i * 0.5)} style={{ position: "relative" }}><Chip teks={t} tanda="ya" ukuran={40} /></Muncul>)}
      </div>
    </Gelap>
  );
};

// 153.13 — gimana bisnis lo? sistem yang saling terhubung?
export const A_Terhubung = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Gimana dengan\n*bisnis lo?*"} dari={at(154.2)} y={AMAN.atas + 10} ukuran={96} tinggiBaris={0.95} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 520, display: "flex", flexDirection: "column", gap: 18 }}>
        {["Stok", "Penjualan", "Laporan"].map((t, i) => <Muncul key={t} dari={at(156.2 + i * 0.5)} style={{ position: "relative" }}><Chip teks={t} tanda="ya" ukuran={44} /></Muncul>)}
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[0, 1, 2].map((i) => <line key={i} x1={360} y1={560 + i * 98} x2={520} y2={760} stroke={W.kuning} strokeWidth={5} strokeDasharray="10 10" opacity={0.7} />)}
      </svg>
      <LayarPrasara x={520} y={460} lebar={400} masuk={[at(156.4), at(157.0), at(157.6)]} />
      <Stiker dari={at(157.6)} teks="saling terhubung" ukuran={56} latar={W.kuning} x={330} y={980} miring={-5} />
    </Gelap>
  );
};

// 159.7 — atau lo yang sibuk melayani sistemnya? (balik ke kamar mandi)
export const A_Melayani = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Latar nama={`kamar_mandi_lambai${Math.floor(f / 5) % 2 ? "A" : "B"}`} skala={1.1} zoom={0.04} asal="50% 45%">
      {Math.floor(f / 18) % 3 === 2 && <Gelapkan kuat={0.8} />}
      <Gelapkan kuat={0.35} />
      <Kinetik teks={"Atau lo yang\nsibuk *melayani\nsistemnya?*"} dari={at(159.9)} y={AMAN.atas + 10} ukuran={96} tinggiBaris={0.95} />
    </Latar>
  );
};

// 163.13 — penasaran gimana caranya?
export const A_Penasaran = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Penasaran\n*gimana caranya?*"} dari={at(163.3)} y={620} ukuran={130} tinggiBaris={0.95} rata="center" x={60} lebar={960} />
    </Gelap>
  );
};

// 165.2 — penutup hitam
export const A_Penutup = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const a = interpolate(f, [at(165.55), at(165.9)], [0, 1], klem);
  const p = usePg(at(167.0), 14, 120);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 64, color: W.putih, marginBottom: 20, opacity: a }}>Komen satu kata:</div>
      <div style={{ fontFamily: DISPLAY, fontSize: 200, color: W.kuning, opacity: f >= at(167.0) ? p : 0, transform: `scale(${0.85 + 0.15 * p})`, textShadow: "0 0 50px rgba(74,222,128,.45)" }}>PRASARA</div>
    </AbsoluteFill>
  );
};
