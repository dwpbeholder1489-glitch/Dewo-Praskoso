import React from "react";
import { AbsoluteFill, Html5Audio, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Cetak, Coret, Di, Isi, Kata, ketik, Lembar, lingkar, Rekam, W } from "./bahan";
import { KARAOKE, T } from "./teks";
import { hentak, kameraDi, ke, KETUK, pantul, useB } from "./waktu";

const WA = "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z";

/** Hanya menggambar adegan saat dekat dengan waktunya. */
const Pada: React.FC<{ a: number; z: number; children: React.ReactNode }> = ({ a, z, children }) => {
  const b = useB();
  return b >= a && b <= z ? <>{children}</> : null;
};
const Tulis: React.FC<{ x: number; y: number; r?: number; children: React.ReactNode }> = ({ x, y, r, children }) => (
  <Di x={x} y={y} r={r} style={{ whiteSpace: "nowrap", textAlign: "center" }}>{children}</Di>
);

const Buka: React.FC = () => {
  const b = useB();
  const t = ketik(b, 4, 6, T.buka[2]);
  return (
    <>
      <Rekam x={-190} y={-520}>REC 00:00 — catatan kita</Rekam>
      <Di x={0} y={-60} w={860}>
        <Kata b0={-0.6} u={92} c={W.abu}>{T.buka[0]}</Kata><br />
        <Kata b0={2} u={260}>{T.buka[1]}</Kata><br />
        <span style={{ font: "800 112px sans", letterSpacing: "-0.045em", color: W.tinta, whiteSpace: "nowrap" }}>{t}<span style={{ color: W.merah, opacity: b > 3.6 && b % 1 < 0.6 ? 1 : 0 }}>|</span></span>
      </Di>
      <Coret d="M -410 0 C -200 -14, 120 16, 330 -6" b0={5.4} b1={6.4} y={175} />
      <Cetak n="8483" b0={4.6} x={60} y={880} w={900} h={660} r={4} fx={54} fy={40} zoom={1.25} ket="hari itu" />
    </>
  );
};

const Penuh: React.FC<{ x: number; no: string; b0: number; n: string; teks: string; fx: number; fy: number; zoom?: number }> = ({ x, no, b0, n, teks, fx, fy, zoom }) => {
  const b = useB();
  return (
    <Di x={x} y={0} w={1120} h={2060} style={{ background: "#fffefa", padding: 14, boxSizing: "border-box", boxShadow: "0 20px 60px #0005" }}>
      <div style={{ width: "100%", height: "100%", overflow: "hidden" }}><Isi n={n} fx={fx} fy={fy} zoom={zoom} /></div>
      <Di x={330} y={1290} s={pantul(b, b0)} style={{ font: "800 330px sans", letterSpacing: "-0.06em", color: "transparent", WebkitTextStroke: "4px #fffd" }}>{no}</Di>
      <Di x={560} y={1500} o={ke(b, b0 + 0.3, b0 + 0.8, 0, 1)} style={{ background: "#141218e6", color: "#fff", borderRadius: 60, padding: "22px 44px", font: "800 62px sans", letterSpacing: "-0.03em", whiteSpace: "nowrap" }}>
        {ketik(b, b0 + 0.4, b0 + 1.8, teks)}&nbsp;
        <div style={{ font: "500 25px sans5", letterSpacing: 0, opacity: 0.75, marginTop: 4 }}>♫ Marry You · Bruno Mars</div>
      </Di>
    </Di>
  );
};

const Kolase: React.FC = () => (
  <>
    <Lembar x={5500} y={2750} w={1900} h={2700} warna="#f6f1e6" garis r={-1} />
    <Rekam x={5000} y={1640}>HALAMAN 02 — kolase</Rekam>
    <Tulis x={5100} y={1790} r={-4}><Kata b0={22} f="script" u={118} c={W.abu}>{T.kolase[0]}</Kata></Tulis>
    <Tulis x={5180} y={1950} r={-4}><Kata b0={23} f="script" u={166}>{T.kolase[1]}</Kata></Tulis>
    <Coret d="M -330 20 C -100 -20, 150 0, 360 -34" b0={23.4} b1={24.2} x={5180} y={2060} />
    <Cetak n="8829" b0={21.6} x={5080} y={2480} w={600} h={780} r={-5} fx={50} fy={38} zoom={1.25} ket="cek 01" />
    <Cetak n="8483" b0={24} x={5720} y={2370} w={640} h={500} r={6} fx={58} fy={38} zoom={1.45} z={2} />
    <Cetak n="8831" b0={25.7} x={5930} y={2850} w={560} h={700} r={4} fx={40} fy={42} zoom={1.3} ket="cek 02" z={2} />
    <Pada a={26} z={40}><Di x={5620} y={3180} r={-3} z={3} style={{ background: "#fffefa", padding: "20px 46px 26px", boxShadow: "0 10px 26px #0003" }}><Kata b0={26.4} f="script" u={120}>{T.kolase[2]}</Kata></Di></Pada>
    <Cetak n="8837" b0={27.7} x={5160} y={3230} w={560} h={620} r={-4} fx={48} fy={46} zoom={1.7} ket="cek 03" z={1} />
    <Tulis x={5290} y={3640} r={-3}><Kata b0={29} f="script" u={130}>{T.kolase[3]}</Kata></Tulis>
    <Pada a={29.8} z={40}><Kamu /></Pada>
  </>
);
const Kamu: React.FC = () => {
  const b = useB();
  const p = pantul(b, 30);
  return <Di x={5680} y={3860} r={-6 + (1 - p) * 20} s={p} z={4} style={{ background: W.merah, borderRadius: 26, padding: "6px 60px 24px", boxShadow: "0 14px 34px #0004" }}><Kata b0={30} f="script" u={190} c="#fff">{T.kolase[4]}</Kata></Di>;
};

const Kotak: React.FC = () => {
  const b = useB();
  const kol = 3, bar = 4, lw = 370, lh = 415;
  const kata: Record<number, [string, number]> = { 0: [T.kotak[0], 32], 1: [T.kotak[1], 34], 9: [T.kotak[2], 36] };
  return (
    <>
      <Rekam x={2860} y={1760}>POTONGAN FOTO — 12 / 12</Rekam>
      <Di x={3100} y={2700} w={kol * lw + 18} h={bar * lh + 18} style={{ background: "#17151a", borderRadius: 30, boxShadow: "0 30px 80px #0006" }}>
        {Array.from({ length: 12 }, (_, i) => {
          const c = i % kol, r = Math.floor(i / kol);
          const m = 30.7 + random("k" + i) * 3.6;
          const p = kata[i] ? pantul(b, kata[i][1] - 0.3) : pantul(b, m);
          const pergi = ke(b, 40.9 + i * 0.05, 42 + i * 0.05, 0, 1, (t) => t * t);
          const merah = i === 9;
          return (
            <div key={i} style={{ position: "absolute", left: 14 + c * lw, top: 14 + r * lh, width: lw - 10, height: lh - 10, borderRadius: 16, overflow: "hidden", transform: `perspective(900px) translateY(${pergi * 2200}px) rotate(${pergi * (i % 2 ? 40 : -40)}deg) rotateY(${(1 - p) * 90}deg) scale(${1 + (merah ? 0.05 * hentak(b) : 0)})`, opacity: p < 0.05 ? 0 : 1, zIndex: merah ? 2 : 1 }}>
              <div style={{ position: "absolute", left: -c * lw, top: -r * lh, width: kol * lw, height: bar * lh }}><Isi n="8841" fx={50} fy={52} zoom={1.12} /></div>
              {kata[i] ? <div style={{ position: "absolute", inset: 0, background: merah ? "#c22f36ee" : "#17151a88", display: "flex", alignItems: "center", justifyContent: "center", font: `800 ${merah ? 96 : 92}px sans`, letterSpacing: "-0.045em", color: "#fff" }}>{kata[i][0]}</div> : null}
            </div>
          );
        })}
      </Di>
    </>
  );
};

const Google: React.FC<{ u: number }> = ({ u }) => (
  <span style={{ font: `500 ${u}px logo`, letterSpacing: "-0.055em" }}>
    {["G", "o", "o", "g", "l", "e"].map((h, i) => <span key={i} style={{ color: ["#4285F4", "#EA4335", "#FBBC05", "#4285F4", "#34A853", "#EA4335"][i] }}>{h}</span>)}
  </span>
);
const Kaca: React.FC = () => <svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="#9aa0a6" strokeWidth={2.4} strokeLinecap="round"><circle cx={10} cy={10} r={7} /><path d="M15.5 15.5 21 21" /></svg>;
const Kursor: React.FC = () => <svg width={74} height={90} viewBox="0 0 20 24"><path d="M2 1v18l4.6-4.3L9.8 22l3.2-1.4-3.1-7H16z" fill="#fff" stroke="#111" strokeWidth={1.3} /></svg>;

const Cari: React.FC = () => {
  const b = useB();
  const klik = b > 50.8 && b < 51.6;
  const tombol = (t: string, aktif = false): React.ReactNode => <div style={{ background: aktif ? "#8ab4f8" : "#303134", color: aktif ? "#111" : "#e8eaed", borderRadius: 14, padding: "24px 34px", font: "500 32px sans5", transform: `scale(${aktif ? 0.93 : 1})` }}>{t}</div>;
  return (
    <>
      <Lembar x={900} y={2700} w={1900} h={2600} warna="#1c1d21" />
      <Tulis x={900} y={2380}><Google u={230} /></Tulis>
      <Di x={900} y={2640} w={940} h={124} style={{ background: "#26272b", border: "2px solid #5f6368", borderRadius: 70, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 26, padding: "0 40px" }}>
        <Kaca />
        <span style={{ font: "500 58px sans5", color: "#e8eaed", whiteSpace: "nowrap" }}>{ketik(b, 42.5, 47.5, T.cari)}<span style={{ color: "#8ab4f8", opacity: b % 1 < 0.6 ? 1 : 0 }}>|</span></span>
      </Di>
      <Di x={900} y={2800} style={{ display: "flex", gap: 26, whiteSpace: "nowrap" }}>{tombol("Penelusuran Google", klik)}{tombol("Saya Lagi Beruntung")}</Di>
      <Di x={ke(b, 48.5, 50.4, 1350, 800)} y={ke(b, 48.5, 50.4, 3250, 2850)} s={klik ? 0.85 : 1} o={ke(b, 48.4, 48.8, 0, 1)}><Kursor /></Di>
    </>
  );
};

const Hasil: React.FC = () => {
  const b = useB();
  const kartu = pantul(b, 53.3);
  const sorot = ke(b, 53, 54.2, 1700, 2990);
  return (
    <>
      <Lembar x={-1500} y={2800} w={1500} h={2900} warna="#1c1d21">
        <div style={{ position: "absolute", left: 210, top: 200, width: 1080, color: "#e8eaed" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 28 }}><Google u={74} /><div style={{ flex: 1, background: "#303134", borderRadius: 50, padding: "20px 34px", font: "500 36px sans5" }}>{T.cari}</div></div>
          <div style={{ font: "500 30px sans5", color: "#9aa0a6", marginTop: 32 }}>Semua&emsp;Gambar&emsp;Video&emsp;Maps</div>
          <div style={{ font: "500 28px sans5", color: "#9aa0a6", marginTop: 44 }}>Sekitar 1 hasil (0,21 detik)</div>
          <div style={{ font: "500 50px sans5", color: "#8ab4f8", marginTop: 14 }}>Jodohmu sudah ditemukan</div>
          <div style={{ font: "500 32px sans5", color: "#bdc1c6", marginTop: 10 }}>Pencarian selesai. Tidak perlu cari yang lain lagi.</div>
          <div style={{ font: "800 38px sans", marginTop: 44 }}>Gambar</div>
          <div style={{ display: "flex", gap: 18, marginTop: 20 }}>
            {([["8829", 50, 38], ["8748", 49, 40], ["8831", 42, 42]] as const).map(([n, fx, fy], i) => (
              <div key={n} style={{ width: 348, height: 300, borderRadius: 22, overflow: "hidden", transform: `scale(${pantul(b, 51.7 + i * 0.35)})` }}><Isi n={n} fx={fx} fy={fy} zoom={n === "8748" ? 1.25 : 1.6} /></div>
            ))}
          </div>
        </div>
      </Lembar>
      <Di x={-1500} y={sorot} w={1900} h={1500} o={0.16} style={{ background: "radial-gradient(closest-side, #fff, transparent)" }} />
      <Di x={-1500} y={3180 + (1 - kartu) * 500} w={960} h={1130} r={(1 - kartu) * 8} o={ke(b, 53.2, 53.6, 0, 1)} style={{ background: "#fffefb", borderRadius: 40, overflow: "hidden", boxShadow: "0 0 160px #fff5" }}>
        <div style={{ height: 590, overflow: "hidden" }}><Isi n="8748" fx={47} fy={30} zoom={1.12} /></div>
        <div style={{ padding: "34px 54px", whiteSpace: "nowrap" }}>
          <Kata b0={54} u={76} c={W.abu}>{T.hasil[0]}</Kata><br />
          <Kata b0={54.6} u={104}>{T.hasil[1]}</Kata><br />
          <Kata b0={55.4} u={150} c={W.tinta}>{T.hasil[2]}</Kata>
          <div style={{ font: "500 28px sans5", color: W.abu, marginTop: 66 }}>Kecocokan: <span style={{ color: "#1a73e8" }}>100%</span></div>
        </div>
      </Di>
      <Coret d={lingkar(425, 108)} b0={56.2} b1={57.6} w={11} x={-1530} y={3528} />
    </>
  );
};

const Uang: React.FC = () => {
  const b = useB();
  const n = Math.floor(ke(b, 60, 65, 0, 1, (t) => t ** 3) * 1e9);
  return (
    <>
      <Lembar x={-1450} y={5500} w={2900} h={2700} warna="#dfe7dc" r={1} />
      <Pada a={62.8} z={76}>
        {Array.from({ length: 34 }, (_, i) => {
          const q = (k: string) => random(k + i);
          const t = b - 62.8 - q("t") * 2;
          if (t < 0) return null;
          // Uang berhenti di pinggir: kolom tengah (tempat tulisan) dibiarkan kosong.
          const kiri = i % 2 ? 1 : -1;
          const y0 = 4500, y1 = 4880 + q("y") * 1300;
          const tengah = y1 > 5080 && y1 < 5720;
          const x = -2000 + kiri * (tengah ? 650 + q("x") * 130 : 80 + q("x") * 560);
          return (
            <Di key={i} x={x + Math.sin(t * 2 + i) * 22} y={ke(t, 0, 2.6, y0, y1)} r={q("r") * 360 + t * 14} w={200} h={96} style={{ background: "#a9c39b", border: "4px solid #5e7f55", borderRadius: 8, boxSizing: "border-box", boxShadow: "0 6px 14px #0003", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: 62, height: 62, borderRadius: 40, border: "4px solid #5e7f55", display: "flex", alignItems: "center", justifyContent: "center", font: "800 30px sans", color: "#3e5c37" }}>Rp</div>
            </Di>
          );
        })}
      </Pada>
      <Rekam x={-2230} y={4960}>TARGET — orang lain</Rekam>
      <Tulis x={-2000} y={5250}><Kata b0={60} u={80} c="#55604f">{T.uang[0]}</Kata></Tulis>
      <Tulis x={-2000} y={5420}><Kata b0={62} u={186} c="#2d352a" hentakan={0.04}>{T.uang[1]}</Kata></Tulis>
      <Di x={-2000} y={5620} style={{ background: "#fffefa", borderRadius: 60, padding: "20px 44px", font: "500 52px mono", color: "#2d352a", whiteSpace: "nowrap", boxShadow: "0 8px 24px #0002" }}>Rp {n.toLocaleString("id-ID")}</Di>
      <Coret d="M -560 80 L 1900 -230" b0={65} b1={66.3} w={16} x={-2000} y={5430} />
    </>
  );
};

const Chat: React.FC = () => {
  const b = useB();
  const p = ke(b, 65.4, 67, 0, 1);
  const g1 = pantul(b, 68), g2 = pantul(b, 70), hati = pantul(b, 72);
  return (
    <Di x={-700} y={5500 + (1 - p) * 1900} w={860} h={1700} r={(1 - p) * 10} style={{ background: "#111", borderRadius: 120, padding: 22, boxSizing: "border-box", boxShadow: "0 40px 100px #0007" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 100, overflow: "hidden", background: "#efe7dc", position: "relative" }}>
        <div style={{ position: "absolute", left: "50%", top: 24, width: 230, height: 58, borderRadius: 40, background: "#111", transform: "translateX(-50%)", zIndex: 2 }} />
        <div style={{ background: "#fffefb", padding: "112px 40px 28px", display: "flex", alignItems: "center", gap: 24 }}>
          <span style={{ font: "500 60px sans5", color: "#1a73e8", lineHeight: 0.8 }}>‹</span>
          <div style={{ width: 100, height: 100, borderRadius: 60, overflow: "hidden" }}><Isi n="8748" fx={49} fy={38} zoom={1.9} /></div>
          <div style={{ flex: 1 }}><div style={{ font: "800 44px sans", letterSpacing: "-0.02em", color: W.tinta }}>{T.chat.nama}</div><div style={{ font: "500 28px sans5", color: "#1fa855" }}>{b > 66.8 && b < 68 ? "sedang mengetik…" : "online"}</div></div>
          <svg width={70} height={70} viewBox="0 0 24 24" fill="#25D366"><path d={WA} /></svg>
        </div>
        <div style={{ textAlign: "center", font: "500 26px sans5", color: W.abu, marginTop: 26 }}>Hari ini</div>
        <div style={{ position: "absolute", left: 34, top: 350, background: "#fff", borderRadius: "8px 34px 34px 34px", padding: "24px 34px", font: "500 45px sans5", letterSpacing: "-0.02em", color: W.tinta, whiteSpace: "nowrap", transform: `scale(${g1})`, transformOrigin: "0 0" }}>{T.chat.tanya}</div>
        <div style={{ position: "absolute", right: 34, top: 500, width: 660, background: "#d9fdd3", borderRadius: "34px 8px 34px 34px", padding: 16, boxSizing: "border-box", transform: `scale(${g2})`, transformOrigin: "100% 0" }}>
          <div style={{ height: 600, borderRadius: 24, overflow: "hidden" }}><Isi n="8684" fx={50} fy={42} zoom={1.15} /></div>
          <div style={{ font: "500 45px sans5", letterSpacing: "-0.03em", color: W.tinta, padding: "18px 12px 4px", whiteSpace: "nowrap" }}>{T.chat.jawab}</div>
          <div style={{ textAlign: "right", font: "500 26px sans5", color: "#667", paddingRight: 8 }}>10.08 <span style={{ color: "#34b7f1" }}>✓✓</span></div>
          <div style={{ position: "absolute", left: 24, bottom: -46, background: "#fff", borderRadius: 50, padding: "8px 18px", fontSize: 50, boxShadow: "0 6px 16px #0003", transform: `scale(${hati * (1 + 0.15 * hentak(b))})` }}>❤️</div>
        </div>
      </div>
    </Di>
  );
};

const Gelap: React.FC = () => (
  <>
    <Lembar x={1400} y={5500} w={2000} h={2700} warna={W.gelap} />
    <Di x={1550} y={5700} w={1500} h={1300} style={{ background: "radial-gradient(closest-side, #c22f3666, transparent)" }} />
    <Di x={1420} y={5470} w={900} style={{ whiteSpace: "nowrap" }}>
      <Kata b0={74.8} u={130} c="#cfc9c0">{T.gelap[0]}</Kata><br />
      <Kata b0={75.8} u={260} c="#fff">{T.gelap[1]}</Kata><br />
      <Kata b0={76.8} u={214} c="#ea3d44" hentakan={0.05}>{T.gelap[2]}</Kata>
    </Di>
    <Coret d="M -440 0 C -150 -16, 200 14, 430 -8" b0={77.3} b1={78} w={12} c="#ea3d44" x={1400} y={5850} />
  </>
);

const Akad: React.FC = () => {
  const b = useB();
  const sah = b >= 84;
  const p = pantul(b, 81.7);
  return (
    <>
      <Lembar x={3600} y={5600} w={1500} h={2000} warna="#f6f1e6" r={-1} />
      <Tulis x={3480} y={4870} r={-3}><Kata b0={79} f="Miring" u={150}>{T.akad[0]}</Kata></Tulis>
      <Cetak n="8532" b0={78.3} x={3600} y={5330} w={980} h={700} r={-2} fx={50} fy={45} ket="doa kita" />
      <Cetak n="8483" b0={80} x={3660} y={6010} w={860} h={640} r={3} fx={56} fy={38} zoom={1.2} ket="malu-malu" z={2} />
      <Tulis x={3480} y={6430} r={-3}><Kata b0={80.6} f="Miring" u={120} c={W.merah}>{T.akad[1]}</Kata></Tulis>
      {sah ? Array.from({ length: 70 }, (_, i) => {
        const q = (k: string) => random("s" + k + i);
        const t = b - 84, sd = q("a") * Math.PI * 2, j = ke(t, 0, 2.4, 0.2, 1) * (480 + q("j") * 520);
        return <Di key={i} x={3600 + Math.cos(sd) * j * 0.75} y={7150 + Math.sin(sd) * j + t * t * 40} w={20 + q("w") * 18} h={34} r={q("r") * 360 + t * 160} style={{ background: ["#c22f36", "#e9d9a0", "#8ea6d8", "#e5a4ad", "#fff"][i % 5], borderRadius: i % 3 ? 4 : 30 }} />;
      }) : null}
      {b > 81.4 ? (
        <Di x={3600} y={7150} w={860} h={430} r={sah ? -3 : 2} s={p * (sah ? 1 + 0.06 * hentak(b) : 1)} style={{ background: sah ? W.merah : "#1d1a1e", borderRadius: 44, boxShadow: "0 24px 60px #0005", display: "flex", alignItems: "center", justifyContent: "center", font: `800 ${sah ? 300 : 210}px sans`, letterSpacing: "-0.05em", color: "#fff" }}>{T.sah[sah ? 1 : 0]}</Di>
      ) : null}
    </>
  );
};

const Akhir: React.FC = () => {
  const b = useB();
  const warna = ke(b, 86.4, 87.2, 0, 1);
  return (
    <>
      <Rekam x={5420} y={4660}>REC — bagian favoritku</Rekam>
      <Tulis x={5700} y={4810}><Kata b0={85.4} u={98} c={W.tinta}>{T.akhir[0]}</Kata></Tulis>
      <Di x={5700} y={5480} w={900} h={1110} r={-1} s={1 + 0.006 * hentak(b)} style={{ background: "#fffefa", padding: "22px 22px 70px", boxSizing: "border-box", boxShadow: "0 24px 60px #0004" }}>
        <div style={{ width: "100%", height: "100%", overflow: "hidden" }}><Isi n="8801" fx={43} fy={35} zoom={1.05} filter={`grayscale(${1 - warna}) contrast(${1.08 - 0.08 * warna})`} /></div>
        <div style={{ position: "absolute", left: 26, right: 26, bottom: 20, display: "flex", justifyContent: "space-between", font: "500 25px mono", color: W.abu }}><span>KITA BERDUA</span><span style={{ color: W.merah }}>∞ / ∞ ♥</span></div>
      </Di>
      <Tulis x={5700} y={6190}><Kata b0={85.7} f="Miring" u={172} c={W.merah} hentakan={0.012}>{T.akhir[1]}</Kata></Tulis>
      <Coret d={lingkar(500, 125)} b0={87.4} b1={89} w={10} x={5690} y={6200} />
    </>
  );
};

/** Baris karaoke di bawah layar: kata menyala satu per satu mengikuti vokal. */
const Karaoke: React.FC = () => {
  const t = useCurrentFrame() / 30;
  const baris = KARAOKE.find(([a, , z]) => t >= a - 0.08 && t < z);
  if (!baris) return null;
  const [a, m, z, teks] = baris;
  const judul = teks.startsWith("Marry");
  const kata = teks.split(" ");
  const masuk = ke(t, a - 0.08, a + 0.16, 0, 1), keluar = ke(t, z - 0.12, z, 0, 1);
  return (
    <Di x={540} y={1750 + (1 - masuk) * 60} r={judul ? -2 : -1} o={masuk * (1 - keluar)} s={judul ? 1.12 : 1} style={{ background: judul ? W.merah : "#fffefa", borderRadius: 18, padding: "12px 44px 22px", boxShadow: "0 12px 34px #0005", whiteSpace: "nowrap", font: `400 ${judul ? 108 : 74}px script` }}>
      {kata.map((k, i) => {
        const nyala = ke(t, a + ((m - a) * i) / kata.length, a + ((m - a) * i) / kata.length + 0.12, 0, 1);
        return <span key={i} style={{ display: "inline-block", marginRight: i < kata.length - 1 ? "0.24em" : 0, color: judul ? "#fff" : W.tinta, opacity: 0.25 + 0.75 * nyala, transform: `translateY(${(1 - nyala) * 10}px)` }}>{k}</span>;
      })}
    </Di>
  );
};

const Kabur: React.FC<{ vx: number; vy: number; children: React.ReactNode }> = ({ vx, vy, children }) => {
  const s = (v: number) => Math.min(34, Math.abs(v) * 0.16);
  const nyala = s(vx) + s(vy) > 1.6;
  return (
    <>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="kabur" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation={`${s(vx).toFixed(1)} ${s(vy).toFixed(1)}`} edgeMode="duplicate" /></filter></svg>
      <AbsoluteFill style={{ overflow: "hidden", perspective: 1900, filter: nyala ? "url(#kabur)" : undefined, background: W.krem }}>{children}</AbsoluteFill>
    </>
  );
};

export const Kita: React.FC = () => {
  const frame = useCurrentFrame();
  const b = useB();
  const k = kameraDi(b), l = kameraDi(b - 1 / 30 / KETUK);
  return (
    <AbsoluteFill style={{ background: W.krem }}>
      <Kabur vx={(k.x - l.x) * k.z} vy={(k.y - l.y) * k.z}>
        <div style={{ position: "absolute", left: 540, top: 960, width: 0, height: 0, transform: `rotateX(${k.rx}deg) rotateY(${k.ry}deg) rotate(${k.r}deg) scale(${k.z}) translate(${-k.x}px, ${-k.y}px)` }}>
          {/* Benang merah yang menyambung semua lembar */}
          <Coret d="M -300 1300 C 300 1700, 900 900, 1200 1150 S 4800 1300, 5000 900" b0={5} b1={20} w={7} />
          <Coret d="M 4600 4000 C 4300 4300, 4000 3300, 3700 3700 S 2100 3900, 1900 3500" b0={29} b1={42} w={7} />
          <Coret d="M 2300 6000 C 2700 6300, 2600 6900, 3200 7100 S 4600 7000, 5000 6500 S 4900 5600, 5260 5500" b0={76} b1={87} w={7} />
          <Pada a={-1} z={9}><Buka /></Pada>
          <Pada a={6.8} z={21}>
            <Penuh x={1700} no="01" b0={8} n="8837" teks={T.foto[0]} fx={49} fy={47} />
            <Penuh x={2880} no="02" b0={12} n="8801" teks={T.foto[1]} fx={33} fy={40} zoom={1.1} />
            <Penuh x={4060} no="03" b0={16} n="8748" teks={T.foto[2]} fx={46} fy={42} />
          </Pada>
          <Pada a={19} z={23}>
            <Lembar x={5500} y={0} w={1500} h={2100} warna="#fffefa" />
            <Tulis x={5500} y={0}><Kata b0={19.6} u={390} hentakan={0.06}>{T.kita}</Kata></Tulis>
            <Coret d="M -430 0 C -150 -18, 180 16, 420 -10" b0={20.8} b1={21.4} w={16} x={5500} y={230} />
          </Pada>
          <Pada a={20.8} z={32.5}><Kolase /></Pada>
          <Pada a={30.6} z={43}><Kotak /></Pada>
          <Pada a={40.8} z={52.5}><Cari /></Pada>
          <Pada a={50.8} z={60.5}><Hasil /></Pada>
          <Pada a={58.8} z={75.5}><Uang /></Pada>
          <Pada a={65} z={75.5}><Chat /></Pada>
          <Pada a={73.8} z={79.5}><Gelap /></Pada>
          <Pada a={77.8} z={86.5}><Akad /></Pada>
          <Pada a={84.7} z={99}><Akhir /></Pada>
        </div>
      </Kabur>
      <AbsoluteFill style={{ background: "radial-gradient(120% 75% at 50% 48%, transparent 55%, #2b1d1444 100%)" }} />
      <Karaoke />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(frame, [1150, 1175], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }} />
      <Html5Audio src={staticFile("musik/campuran.wav")} />
    </AbsoluteFill>
  );
};
