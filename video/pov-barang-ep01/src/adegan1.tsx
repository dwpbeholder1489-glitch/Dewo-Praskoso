import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Banting, Cap, GarisFokus, Gelombang, Gores, Hitung, Judul, Kam, Kartu, klem, Konfeti, Lapis, Latar, masukKeluar, Muncul, seg, Simulasi, TanganRaih, useBicara, usePop, useT } from "./alat";
import { Dompet, Kardus, Keranjang, Label, Meja, Mi, MiKecil, Panci, Rak, Stick, Uap } from "./rig";
import { C, DATA, DISPLAY, FONT } from "./tema";

/** Judul kecil adegan di kiri atas (area aman). */
const Tagar: React.FC<{ teks: string; dari?: number; warna?: string }> = ({ teks, dari = 0, warna = C.arang }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ position: "absolute", left: 108, top: 300, opacity: seg(f, dari, dari + 8), display: "flex", alignItems: "center", gap: 12, fontFamily: FONT, fontWeight: 800, fontSize: 30, letterSpacing: 3, color: warna }}>
      <div style={{ width: 16, height: 16, borderRadius: 99, background: C.merah }} />{teks}
    </div>
  );
};

/* ───────── 01 · Siklus hidup mi (0–14) ───────── */
export const S1 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tP = T("pabrik"), tG = T("gudang"), tC = T("panci");
  if (f < tP) {
    const z = interpolate(f, [0, T("modal")], [1.7, 1], { ...klem, easing: masukKeluar });
    const bahu = f >= T("sederhana");
    return (
      <Latar>
        <Kam z={z} ax={50} ay={36}>
          <Mi x={540} y={830} s={1.55} ekspresi={bahu ? "datar" : "pede"} bicara={bicara} tangan={bahu ? "bahu" : "none"} />
        </Kam>
        <Muncul dari={6} x={540} y={330} tengah><div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 6, color: C.putih, background: C.arang, padding: "10px 26px", borderRadius: 999 }}>POV BARANG · EP 01</div></Muncul>
        {f < T("sederhana") && <>
          <Kartu dari={T("modal", 0.2)} x={108} y={1190} lebar={410} label="Modal" nilai={<Hitung dari={T("modal", 0.3)} ke={2700} />} />
          <Kartu dari={T("jual", 0.2)} x={562} y={1190} lebar={410} label="Harga jual" nilai={<Hitung dari={T("jual", 0.3)} ke={3000} />} />
          <Simulasi x={330} y={1372} dari={T("modal", 0.4)} />
        </>}
      </Latar>
    );
  }
  if (f < tG) {
    // pabrik: lateral tracking 3 lapis mengikuti konveyor (kiri → kanan)
    const g = -(f - tP) * 9;
    return (
      <Latar warna="#E9E2D2" titik={false}>
        <Lapis geser={g} faktor={0.4}>
          {[0, 1, 2, 3, 4, 5].map((i) => <div key={i} style={{ position: "absolute", left: i * 380 - 100, top: 470 + (i % 2) * 60, width: 260, height: 520, background: "#CFC6B3", border: `6px solid ${C.abu}`, borderRadius: 16 }}><div style={{ margin: 30, height: 80, borderRadius: 999, background: "#BDB39D" }} /></div>)}
        </Lapis>
        <Lapis geser={g} faktor={1}>
          <div style={{ position: "absolute", left: -400, top: 1060, width: 4000, height: 70, background: C.arang2, borderRadius: 20 }} />
          {Array.from({ length: 40 }).map((_, i) => <div key={i} style={{ position: "absolute", left: -400 + i * 100, top: 1074, width: 42, height: 42, borderRadius: 99, background: C.abu, border: `5px solid ${C.arang}` }} />)}
          {Array.from({ length: 14 }).map((_, i) => <MiKecil key={i} x={i * 230 - 200} y={995} w={120} />)}
        </Lapis>
        <Mi x={540} y={900} s={0.95} ekspresi="pede" bicara={bicara} r={Math.sin(f / 4) * 2} />
        <Lapis geser={g} faktor={1.3}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: "absolute", left: i * 700 + 120, top: 1150, width: 70, height: 200, background: C.arang, borderRadius: 12 }} />)}
        </Lapis>
        <Judul dari={tP + 2} teks="PABRIK" />
      </Latar>
    );
  }
  if (f < tC) {
    // gudang: mi jatuh ke kardus (posisi sama dengan shot sebelumnya = match cut bentuk)
    const jatuh = seg(f, tG + 4, tG + 16, (t) => t * t);
    const tutup = seg(f, tG + 18, tG + 26);
    return (
      <Latar warna="#E4D6BC" titik={false}>
        {[0, 1, 2].map((i) => <Kardus key={i} x={180 + i * 360} y={720} s={1.05} tutup={1} />)}
        <Kardus x={180} y={1260} s={1.05} tutup={1} /><Kardus x={900} y={1260} s={1.05} tutup={1} />
        {tutup < 1 && <Mi x={540} y={900 + jatuh * 300} s={0.95} ekspresi={jatuh > 0.6 ? "kaget" : "pede"} bicara={bicara} r={jatuh * 20} opacity={1 - tutup} />}
        <Kardus x={540} y={1300} s={1.25} tutup={tutup} />
        <Judul dari={tG + 2} teks="GUDANG" />
      </Latar>
    );
  }
  // panci (top-down, imajinasi): tepi bergaris putus-putus = bayangan
  return (
    <Latar warna="#EFE6D3">
      <div style={{ position: "absolute", left: 90, top: 520, width: 900, height: 900, borderRadius: 60, border: `8px dashed ${C.abu}` }} />
      <Panci x={540} y={970} s={1.15}>
        <Mi x={356} y={360} s={0.95} ekspresi="datar" bicara={bicara} r={-12} kedip={false} />
      </Panci>
      <Uap x={540} y={560} s={1.4} />
      <Judul dari={tC + 2} teks="PANCI." />
      <Muncul dari={tC + 10} x={700} y={330}><div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 30, color: C.arang2 }}>(nasib semua mi)</div></Muncul>
    </Latar>
  );
};

/* ───────── 02 · Bos pengen viral (14–28): POV dari rak ───────── */
export const S2 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const tV = T("viral"), tPr = T("promo");
  // snap zoom ke bos saat "pengen viral", kembali saat promo
  const zIn = seg(f, tV, tV + 7);
  const zOut = seg(f, tPr, tPr + 12, masukKeluar);
  const z = 1 + 0.55 * zIn * (1 - zOut);
  const angkat = f >= tPr;
  const turun = f >= T("turun", 0.4);
  const pTurun = usePop(T("turun", 0.4), 9, 220);
  const pPapan = usePop(tPr);
  const bicara = useBicara();
  return (
    <Latar warna={C.krem2}>
      <Kam z={z} ax={50} ay={34}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, height: 26, background: C.kayu, borderTop: `6px solid ${C.arang}`, borderBottom: `6px solid ${C.arang}` }} />
        <Stick x={540} y={1240} s={1.15} apron={C.zaitun} rambut pose={angkat ? "angkat" : f >= T("suatu", 0.3) ? "pikir" : "diri"} wajah={f >= tV ? "pede" : "senyum"} />
        {angkat && (
          <div style={{ position: "absolute", left: 540, top: 470 - 30 * (1 - pPapan), transform: "translate(-50%,-50%)" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 86, color: C.kuning, background: C.merah, border: `7px solid ${C.arang}`, borderRadius: 18, padding: "8px 34px", boxShadow: `10px 10px 0 ${C.arang}`, transform: "rotate(-3deg)" }}>PROMO!</div>
          </div>
        )}
      </Kam>
      {/* depan: tepi kemasan tetangga (buram) = sudut pandang barang di rak */}
      <div style={{ position: "absolute", inset: 0, filter: "blur(5px)" }}>
        <MiKecil x={40} y={1180} w={330} r={-4} />
        <MiKecil x={1060} y={1200} w={330} r={5} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1170, height: 230, background: C.kayu, borderTop: `8px solid ${C.arang}` }} />
      <div style={{ position: "absolute", left: 540, top: 1196, transform: `translateX(-50%) scale(${turun ? 0.7 + 0.3 * pTurun : 1})` }}>
        {turun ? <Label harga="Rp2.500" coret="Rp3.000" promo /> : <div style={{ position: "relative" }}><Label harga="Rp3.000" />{f >= T("turun") && <div style={{ position: "absolute", left: -10, right: -10, top: "48%", height: 10, background: C.merah, borderRadius: 6, transform: `rotate(-8deg) scaleX(${seg(f, T("turun"), T("turun", 0.3))})`, transformOrigin: "0 50%" }} />}</div>}
      </div>
      {f >= T("bahaya") && f < tPr && (
        <Muncul dari={T("bahaya")} x={108} y={300}>
          <div style={{ background: C.putih, border: `5px solid ${C.arang}`, borderRadius: 22, padding: "16px 24px", boxShadow: `9px 9px 0 ${C.arang}`, width: 600 }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 28, letterSpacing: 2, color: C.arang2 }}>HASIL DIAGNOSA PEDAGANG</div>
            <div style={{ fontFamily: DISPLAY, fontSize: f >= tV ? 96 : 60, color: f >= tV ? C.merah : C.abu, lineHeight: 1.05, textShadow: f >= tV && f < tV + 10 ? `${(f % 3) * 4 - 4}px 0 0 #3FB6C9, ${4 - (f % 3) * 4}px 0 0 ${C.kuning}` : undefined }}>{f >= tV ? "PENGEN VIRAL" : "memeriksa…"}</div>
          </div>
        </Muncul>
      )}
      {f >= tV && f < tPr && <GarisFokus dari={tV} x={540} y={700} />}
      <Mi x={930} y={1040} s={0.62} pose="tq" ekspresi={f >= T("rame") ? "curiga" : "pede"} lirik={-1} bicara={bicara} />
      <Simulasi x={108} y={1290} dari={T("turun", 0.6)} />
    </Latar>
  );
};

/* ───────── 03 · Best seller (28–46) ───────── */
export const S3 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tD = T("dicuekin"), tS = T("senyum"), tO = T("soldout"), tM = T("mikir");
  if (f < tD) {
    // wide: rak kiri → kasir kanan, antrean
    return (
      <Latar warna={C.krem}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, bottom: 0, background: C.krem2, borderTop: `6px solid ${C.arang}` }} />
        <Rak x={230} y={1260} s={0.62} isi={5} harga={<Label harga="Rp2.500" promo s={0.7} />} />
        <Meja x={850} y={1260} s={0.72} sinar={Math.floor(f / 8) % 2 === 0} layar="Rp2.500" />
        <Stick x={930} y={1120} s={0.62} apron={C.abuBiru} pose={Math.floor(f / 6) % 2 ? "scan1" : "scan2"} wajah="datar" />
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 380 + i * 92 - ((f * 1.2) % 92);
          return <Stick key={i} x={x} y={1330} s={0.55} pose={Math.floor((f + i * 5) / 7) % 2 ? "jalan1" : "jalan2"} wajah="senyum" siluet={i % 2 ? "#5E6B7A" : "#7A6A5E"} />;
        })}
        <Stick x={560} y={1000} s={0.5} apron={C.zaitun} rambut pose="bangga" wajah="lebar" />
        <Judul dari={4} teks="ANTRE." />
        <Cap dari={T("antre", 0.5)} teks="rame bener" x={760} y={420} warna={C.kuning} teksWarna={C.arang} ukuran={58} miring={5} />
      </Latar>
    );
  }
  if (f < tS) {
    // POV rak: tangan-tangan merebut si mi
    const rebut = f >= T("greenflag");
    const p1 = seg(f, T("greenflag"), T("greenflag", 0.5)), p2 = seg(f, T("greenflag", 0.3), T("greenflag", 0.8)), p3 = seg(f, T("greenflag", 0.6), T("greenflag", 1.1));
    return (
      <Latar warna={C.krem2}>
        <Kam z={rebut ? 1 + 0.12 * seg(f, T("greenflag"), T("greenflag", 1.5)) : 1} ay={45}>
          <Mi x={540} y={860} s={1.35} ekspresi={rebut ? "senyum" : "sedih"} bicara={bicara} r={rebut ? Math.sin(f / 2) * 3 : 0} sq={rebut ? 0.04 * Math.sin(f / 2) : 0} />
        </Kam>
        <TanganRaih dariX={-80} dariY={420} x={330} y={720} p={p1} />
        <TanganRaih dariX={1160} dariY={600} x={760} y={800} p={p2} warna="#F2D9C7" />
        <TanganRaih dariX={300} dariY={-80} x={520} y={560} p={p3} warna="#E7C9A8" />
        {!rebut && <Muncul dari={tD + 6} x={108} y={300}><div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 40, color: C.arang2 }}>dulu: dicuekin 3 minggu</div></Muncul>}
        {rebut && (
          <Muncul dari={T("greenflag", 0.8)} x={540} y={330} tengah miring={-4}>
            <div style={{ display: "flex", alignItems: "center", gap: 18, background: C.putih, border: `6px solid ${C.arang}`, borderRadius: 18, padding: "10px 26px", boxShadow: `9px 9px 0 ${C.arang}` }}>
              <svg width={60} height={70} viewBox="0 0 60 70"><path d="M10 4 L10 66" stroke={C.arang} strokeWidth={7} strokeLinecap="round" /><path d="M12 8 L54 18 L12 32 Z" fill={C.hijau} stroke={C.arang} strokeWidth={5} strokeLinejoin="round" /></svg>
              <span style={{ fontFamily: DISPLAY, fontSize: 62, color: C.arang, whiteSpace: "nowrap" }}>COWOK GREEN FLAG</span>
            </div>
          </Muncul>
        )}
      </Latar>
    );
  }
  if (f < tO) {
    // tracking ke kasir: bip terus
    const scan = Math.floor((f - tS) / 9);
    const x = 540 - ((f - tS) % 9) * 0;
    return (
      <Latar warna={C.krem}>
        <div style={{ position: "absolute", left: 0, right: 0, top: 1240, bottom: 0, background: C.krem2, borderTop: `6px solid ${C.arang}` }} />
        <Stick x={240} y={1240} s={0.95} apron={C.zaitun} rambut pose="bangga" wajah="lebar" />
        <Meja x={700} y={1250} s={1.0} sinar={(f - tS) % 9 < 4} layar={`×${37 + scan}`} />
        <Stick x={830} y={1040} s={0.8} apron={C.abuBiru} pose={(f - tS) % 9 < 4 ? "scan2" : "scan1"} wajah="datar" />
        <MiKecil x={x + 80 - ((f - tS) % 9) * 22} y={960} w={110} r={-8} />
        <Judul dari={tS + 2} teks={"KASIR\nBUNYI TERUS"} ukuran={120} sorot={["BUNYI"]} />
        <Gelombang x={586} y={1030} pemicu={Array.from({ length: 30 }, (_, i) => tS + i * 9)} />
      </Latar>
    );
  }
  if (f < tM) {
    // story HP: SOLD OUT
    return (
      <Latar warna={C.krem2}>
        <div style={{ position: "absolute", left: 220, top: 340, width: 640, height: 1060, borderRadius: 70, background: C.arang, padding: 24 }}>
          <div style={{ width: "100%", height: "100%", borderRadius: 50, background: "#F7EBD0", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 30, right: 30, top: 34, height: 8, borderRadius: 9, background: "rgba(0,0,0,.15)" }}><div style={{ width: `${seg(f, tO, tO + 90, (t) => t) * 100}%`, height: "100%", borderRadius: 9, background: C.arang }} /></div>
            <div style={{ position: "absolute", left: 30, top: 66, display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ width: 64, height: 64, borderRadius: 99, background: C.zaitun, border: `4px solid ${C.arang}` }} />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.arang }}>Toko Bos · 2 mnt</div>
            </div>
            <Rak x={300} y={900} s={0.66} isi={0} />
          </div>
        </div>
        <Cap dari={tO + 8} teks="SOLD OUT" x={540} y={760} ukuran={130} miring={-10} />
        <Konfeti dari={tO + 8} x={540} y={760} />
        <Simulasi x={108} y={300} teks="APLIKASI CHAT FIKTIF" />
      </Latar>
    );
  }
  // masa depan di industri hiburan: lampu sorot
  const sorot = seg(f, tM, tM + 10);
  return (
    <Latar warna="#2B2622" titik={false}>
      <div style={{ position: "absolute", left: 240, top: -100, width: 600, height: 1500, background: `linear-gradient(180deg, rgba(255,240,190,${0.55 * sorot}), rgba(255,240,190,0))`, clipPath: "polygon(40% 0, 60% 0, 100% 100%, 0 100%)" }} />
      <div style={{ position: "absolute", left: 140, top: 1170, width: 800, height: 120, borderRadius: "50%", background: `rgba(255,240,190,${0.35 * sorot})` }} />
      <Kam z={1 + 0.12 * seg(f, tM, T("hiburan", 1.5))} ay={45}>
        <Mi x={540} y={900} s={1.25} ekspresi={f >= T("hiburan") ? "bintang" : "kaget"} bicara={bicara} />
      </Kam>
      <Cap dari={T("mikir", 0.9)} teks="ANJIR." x={830} y={430} warna={C.kuning} teksWarna={C.arang} ukuran={80} miring={8} />
      {f >= T("hiburan", 0.6) && <Muncul dari={T("hiburan", 0.6)} x={540} y={300} tengah><div style={{ fontFamily: DISPLAY, fontSize: 64, color: C.kuning, letterSpacing: 2 }}>★ CALON ARTIS ★</div></Muncul>}
    </Latar>
  );
};

/* ───────── 04 · Matematika yang merusak suasana (46–65) ───────── */
export const S4 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tM = T("modal2"), tS = T("seratus"), tL = T("listrik"), tW = T("lewat");
  if (f < tM) {
    // freeze + crash zoom ke mata
    const z = 1 + 0.35 * seg(f, 4, 11);
    const scan = seg(f, 0, 8, (t) => t);
    return (
      <Latar warna="#2B2622" titik={false}>
        <div style={{ position: "absolute", inset: 0, filter: "grayscale(1) contrast(1.1)" }}>
          <Kam z={z} ax={50} ay={41}>
            <Mi x={540} y={900} s={1.25} ekspresi={f >= 10 ? "datar" : "bintang"} kedip={false} bicara={f >= 12 && bicara} />
          </Kam>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: `${scan * 100}%`, height: 10, background: C.merah, opacity: scan < 1 ? 1 : 0 }} />
        <div style={{ position: "absolute", left: 108, top: 300, fontFamily: DATA, fontWeight: 700, fontSize: 34, color: C.putih, letterSpacing: 3, opacity: Math.floor(f / 8) % 2 ? 1 : 0.3 }}>❚❚ JEDA</div>
      </Latar>
    );
  }
  if (f < tS) {
    // ruang angka, tampak atas: input → operasi → hasil
    const hasil = T("dijual2", 1.0);
    const beep = f >= tW ? Math.floor((f - tW) / 14) : -1;
    return (
      <Latar>
        <Kartu dari={tM} x={108} y={360} lebar={400} label="Modal" nilai="Rp2.700" />
        <Kartu dari={T("dijual2")} x={572} y={360} lebar={400} label="Harga promo" nilai="Rp2.500" />
        <Gores d="M300 560 Q330 610 400 640" dari={hasil - 20} durasi={8} warna={C.arang2} tebal={7} panah />
        <Gores d="M780 560 Q750 610 680 640" dari={hasil - 18} durasi={8} warna={C.arang2} tebal={7} panah />
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center", gap: 22, fontFamily: DATA, fontWeight: 700, fontSize: 70, color: C.arang2 }}>
          {["2.500", "−", "2.700", "="].map((t, i) => <span key={i} style={{ opacity: seg(f, hasil - 16 + i * 4, hasil - 12 + i * 4), transform: `translateY(${(1 - seg(f, hasil - 16 + i * 4, hasil - 10 + i * 4)) * 30}px)`, color: t === "−" ? C.merah : undefined }}>{t}</span>)}
        </div>
        <Banting dari={hasil}><Muncul dari={hasil} x={540} y={760} tengah>
          <div style={{ background: C.merah, border: `7px solid ${C.arang}`, borderRadius: 28, boxShadow: `12px 12px 0 ${C.arang}`, padding: "10px 40px", textAlign: "center" }}>
            <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 150, color: C.putih, lineHeight: 1 }}>−Rp200</div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.putih }}>per bungkus · margin bruto</div>
          </div>
        </Muncul></Banting>
        {beep >= 0 && <>
          <Meja x={540} y={1370} s={0.6} sinar={(f - tW) % 14 < 5} layar="−200" />
          {Array.from({ length: beep + 1 }).map((_, i) => {
            const t = (f - tW - i * 14) / 30;
            if (t > 1.4) return null;
            return <div key={i} style={{ position: "absolute", left: 420 + ((i * 130) % 260), top: 1080 - t * 160, fontFamily: DATA, fontWeight: 700, fontSize: 52, color: C.merah, opacity: Math.max(0, 1 - t / 1.4) }}>−Rp200</div>;
          })}
        </>}
        <Simulasi x={108} y={300 - 10} dari={tM + 8} />
      </Latar>
    );
  }
  // 100 bungkus: grid 10×10 terisi, lalu biaya lain yang belum dihitung
  const isi = Math.round(100 * seg(f, tS, tS + 45, (t) => t));
  const z = interpolate(f, [tS, tS + 60], [1.12, 1], { ...klem, easing: masukKeluar });
  return (
    <Latar>
      <div style={{ position: "absolute", left: 0, right: 0, top: 296, textAlign: "center", fontFamily: DATA, fontWeight: 700, fontSize: 40, color: C.arang2, zIndex: 2 }}>TERJUAL: <span style={{ color: C.arang, fontSize: 52 }}>{isi}</span> bungkus</div>
      <Kam z={z} ay={45}>
        {Array.from({ length: 100 }).map((_, i) => i < isi && <MiKecil key={i} x={280 + (i % 10) * 58} y={430 + Math.floor(i / 10) * 52} w={44} />)}
      </Kam>
      <Muncul dari={tS + 46} x={540} y={960} tengah>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 52, color: C.arang2 }}>100 × −Rp200 =</div>
          <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 120, color: C.merah, lineHeight: 1 }}><Hitung dari={tS + 50} ke={-20000} durasi={24} /></div>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 28, color: C.arang2, marginTop: 6 }}>margin bruto produk promo · 100 bungkus · bukan rugi bersih toko · ANGKA SIMULASI</div>
        </div>
      </Muncul>
      {f >= tL && ["Listrik", "Pegawai", "Operasional"].map((t, i) => (
        <Muncul key={t} dari={tL + i * 8} x={108 + i * 296} y={1240}>
          <div style={{ width: 268, border: `4px dashed ${C.arang2}`, borderRadius: 20, padding: "12px 0", textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.arang2, background: "rgba(255,255,255,.5)" }}>+ {t}<div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>BELUM DIHITUNG</div></div>
        </Muncul>
      ))}
      
    </Latar>
  );
};

/* ───────── 05 · Yang mateng (65–72) ───────── */
export const S5 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tM = T("mateng");
  const z = f >= tM ? 1 + 0.6 * seg(f, tM, tM + 6) : 1;
  return (
    <Latar warna="#EFE6D3">
      <Kam z={z} ax={74} ay={63}>
        <Panci x={470} y={820} s={1.05}>
          <Dompet x={310} y={300} s={1.2} layu={seg(f, 8, 50)} />
        </Panci>
        <Uap x={470} y={540} s={1.2} />
        <Muncul dari={14} x={330} y={330}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.arang2, background: C.putih, border: `4px solid ${C.arang}`, borderRadius: 12, padding: "6px 16px" }}>dompet bos</div></Muncul>
        <Mi x={800} y={1210} s={0.7} ekspresi={f >= tM ? "datar" : "curiga"} lirik={f >= tM ? 0 : -1} bicara={bicara} kedip={false} />
      </Kam>
      <Cap dari={tM + 8} teks="KEUANGAN: MATENG" x={540} y={340} ukuran={70} miring={-5} />
    </Latar>
  );
};

export { Tagar, Keranjang };
