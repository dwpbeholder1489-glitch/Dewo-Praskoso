import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Cap, Gores, Hitung, Judul, Kam, klem, Latar, masukKeluar, Muncul, seg, Simulasi, useBicara, useT } from "./alat";
import { Barang, Keranjang, Label, Meja, Mi, MiKecil, Rak, Stick } from "./rig";
import { C, DATA, DISPLAY, FONT } from "./tema";

const Lantai: React.FC<{ y?: number }> = ({ y = 1240 }) => <div style={{ position: "absolute", left: 0, right: 0, top: y, bottom: 0, background: C.krem2, borderTop: `6px solid ${C.arang}` }} />;

/* ───────── 06 · Omzet naik (72–92) ───────── */
export const S6 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tY = T("yanaik"), tD = T("duitmasuk"), tG = T("gaji");
  if (f < tY) {
    // low angle bos + grafik omzet (ilustrasi)
    const z = interpolate(f, [0, tY], [1, 1.12], klem);
    const tinggi = [160, 220, 300, 430].map((h, i) => h * seg(f, T("omzet", i * 0.15), T("omzet", i * 0.15 + 0.5)));
    return (
      <Latar warna={C.krem}>
        <Kam z={z} ay={70}>
          <div style={{ position: "absolute", left: 560, top: 380, width: 420, height: 560, background: C.putih, border: `6px solid ${C.arang}`, borderRadius: 24, boxShadow: `10px 10px 0 ${C.arang}` }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 64, color: C.arang, margin: "16px 26px 0" }}>OMZET ↑</div>
            {tinggi.map((h, i) => <div key={i} style={{ position: "absolute", left: 40 + i * 92, bottom: 40, width: 66, height: h, background: i === 3 ? C.hijau : C.abu, border: `5px solid ${C.arang}`, borderRadius: 10 }} />)}
          </div>
          <div style={{ transform: "skewY(-4deg)", position: "absolute", inset: 0 }}>
            <Stick x={330} y={1420} s={1.55} apron={C.zaitun} rambut pose={f >= T("omzet") ? "tunjuk" : "bangga"} wajah="lebar" />
          </div>
        </Kam>
        <Gores d="M620 840 L712 790 L804 720 L900 600" dari={T("omzet", 0.6)} durasi={14} warna={C.hijauTua} tebal={9} panah />
        <Simulasi x={560} y={960} teks="ILUSTRASI" />
      </Latar>
    );
  }
  if (f < tG) {
    // uang masuk vs yang tersisa
    const masuk = seg(f, tD, tD + 25);
    const sisa = f >= T("tersisa");
    return (
      <Latar>
        {f < tD + 4 && <Mi x={540} y={860} s={1.3} ekspresi="datar" tangan="pinggang" bicara={bicara} />}
        {f >= tD && <>
          <div style={{ position: "absolute", left: 160, top: 1260, width: 320, height: 760 * masuk, transform: "translateY(-100%)", background: C.abu, border: `6px solid ${C.arang}`, borderRadius: 22 }} />
          <div style={{ position: "absolute", left: 160, top: 1290, width: 320, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.arang }}>UANG MASUK</div>
          {sisa && <Muncul dari={T("tersisa")} x={600} y={1110}>
            <div style={{ width: 320, height: 150, border: `6px dashed ${C.arang}`, borderRadius: 22, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: DISPLAY, fontSize: 110, color: C.merah }}>?</div>
            <div style={{ width: 320, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 36, color: C.arang, marginTop: 30 }}>YANG TERSISA</div>
          </Muncul>}
          <Judul dari={tD + 2} teks={"MASUK ≠\nTERSISA"} ukuran={120} sorot={["TERSISA"]} />
        </>}
      </Latar>
    );
  }
  // analogi gaji: layar terbagi
  const tF = T("freedom");
  return (
    <Latar>
      <div style={{ position: "absolute", left: 0, top: 0, width: 540, bottom: 0, background: "#EAF3E5", borderRight: `6px solid ${C.arang}` }} />
      <div style={{ position: "absolute", left: 540, top: 0, right: 0, bottom: 0, background: "#F6E0DA" }} />
      <Muncul dari={tG} x={270} y={360} tengah><div style={{ textAlign: "center" }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.arang2 }}>GAJI</div><div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 88, color: C.arang, whiteSpace: "nowrap" }}><Hitung dari={tG + 4} ke={5} durasi={14} format={(n) => `Rp${Math.round(n)} jt`} /></div></div></Muncul>
      <Muncul dari={T("keluar")} x={810} y={360} tengah><div style={{ textAlign: "center" }}><div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.arang2 }}>PENGELUARAN</div><div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 88, color: C.merah, whiteSpace: "nowrap" }}><Hitung dari={T("keluar", 0.1)} ke={6} durasi={14} format={(n) => `Rp${Math.round(n)} jt`} /></div></div></Muncul>
      <Stick x={270} y={1240} s={1.0} pose="pegang" wajah={f >= T("keluar") ? "cemas" : "lebar"} />
      {f >= T("keluar") && [0, 1, 2].map((i) => <Muncul key={i} dari={T("keluar", 0.15 * i)} x={620 + i * 70} y={600 + i * 80} miring={i * 6 - 6}><div style={{ width: 230, height: 140, background: C.putih, border: `5px solid ${C.arang}`, borderRadius: 14, padding: 16, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.merah }}>TAGIHAN<div style={{ height: 10, background: C.krem3, marginTop: 14, borderRadius: 5 }} /><div style={{ height: 10, width: "60%", background: C.krem3, marginTop: 10, borderRadius: 5 }} /></div></Muncul>)}
      {f >= tF && (
        <Muncul dari={tF} x={540} y={1000} tengah miring={-3}>
          <div style={{ width: 760, background: C.arang, borderRadius: 26, padding: 18, boxShadow: `12px 12px 0 rgba(0,0,0,.25)` }}>
            <div style={{ background: C.kuning, borderRadius: 16, padding: "20px 26px", position: "relative" }}>
              <div style={{ fontFamily: DISPLAY, fontSize: 82, color: C.arang, lineHeight: 0.95 }}>TUTORIAL<br />FINANCIAL FREEDOM</div>
              <div style={{ position: "absolute", right: 20, bottom: 14, fontFamily: DATA, fontWeight: 700, fontSize: 26, background: C.arang, color: C.putih, padding: "2px 10px", borderRadius: 8 }}>12:47</div>
            </div>
          </div>
        </Muncul>
      )}
      <Cap dari={tF + 20} teks="−Rp1 jt/bln" x={800} y={1290} ukuran={64} miring={6} />
      <Simulasi x={108} y={290} teks="ANALOGI · BUKAN DATA TOKO" />
    </Latar>
  );
};

/* ───────── 07 · Promo bukan musuh (92–116) ───────── */
const KartuTanya: React.FC<{ dari: number; tanda: number; y: number; teks: string }> = ({ dari, tanda, y, teks }) => {
  const f = useCurrentFrame();
  return (
    <Muncul dari={dari} x={108} y={y}>
      <div style={{ width: 864, display: "flex", alignItems: "center", justifyContent: "space-between", background: C.putih, border: `6px solid ${C.arang}`, borderRadius: 24, boxShadow: `10px 10px 0 ${C.arang}`, padding: "18px 30px" }}>
        <span style={{ fontFamily: DISPLAY, fontSize: 76, color: C.arang }}>{teks}</span>
        {f >= tanda && <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: 32, color: C.putih, background: C.merah, borderRadius: 12, padding: "8px 16px", transform: `rotate(-6deg) scale(${2 - Math.min(1, (f - tanda) / 5)})`, opacity: Math.min(1, (f - tanda) / 3) }}>NGGAK TAHU</span>}
      </div>
    </Muncul>
  );
};
export const S7 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tS = T("strategi"), tR = T("rugiberapa"), tSd = T("sedekah");
  if (f < tS) {
    return (
      <Latar>
        <Mi x={540} y={880} s={1.35} ekspresi={f >= T("cumami") ? "datar" : "pede"} tangan="bahu" bicara={bicara} sq={0.03 * Math.sin(f / 5)} />
        <Muncul dari={T("cumami", 0.4)} x={540} y={1250} tengah miring={-3}><div style={{ fontFamily: DISPLAY, fontSize: 80, color: C.arang, background: C.putih, border: `6px solid ${C.arang}`, borderRadius: 18, padding: "4px 26px", boxShadow: `9px 9px 0 ${C.arang}` }}>CUMA MI.</div></Muncul>
      </Latar>
    );
  }
  if (f < tR) {
    // tampak atas: dua keranjang, kamera menggeser dari kiri ke kanan
    const pan = interpolate(f, [tS, T("baranglain", 0.4)], [180, -180], { ...klem, easing: masukKeluar });
    const tag = (x: number, y: number, t: string, merah: boolean, dari: number) => <Muncul dari={dari} x={x} y={y} tengah><div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 40, color: C.putih, background: merah ? C.merah : C.hijauTua, border: `4px solid ${C.arang}`, borderRadius: 12, padding: "2px 12px", whiteSpace: "nowrap" }}>{t}</div></Muncul>;
    return (
      <Latar warna={C.krem2}>
        <Kam x={pan}>
          <Keranjang x={160} y={820} s={1.0}><MiKecil x={168} y={110} w={130} /></Keranjang>
          {tag(160, 1060, "−Rp200", true, tS + 8)}
          <div style={{ position: "absolute", left: 160, top: 1120, transform: "translateX(-50%)", fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.arang2, whiteSpace: "nowrap" }}>cuma beli promo</div>
          <Keranjang x={920} y={820} s={1.0}>
            <MiKecil x={80} y={80} w={100} /><Barang x={210} y={80} jenis="kopi" w={90} /><Barang x={90} y={175} jenis="telur" w={110} /><Barang x={240} y={170} jenis="sabun" w={100} />
          </Keranjang>
          {tag(830, 1060, "−Rp200", true, T("baranglain"))}
          {tag(1010, 1060, "+ ?", false, T("baranglain", 0.4))}
          <div style={{ position: "absolute", left: 920, top: 1120, transform: "translateX(-50%)", fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.arang2, whiteSpace: "nowrap" }}>beli barang lain juga</div>
        </Kam>
        <Muncul dari={T("baranglain", 0.8)} x={540} y={330} tengah><div style={{ fontFamily: DISPLAY, fontSize: 70, color: C.arang, textAlign: "center" }}>MARGIN BARANG LAIN<br /><span style={{ color: C.hijauTua }}>HARUS DIHITUNG</span></div></Muncul>
        <Simulasi x={108} y={1280} teks="ILUSTRASI" />
      </Latar>
    );
  }
  if (f < tSd) {
    const tb = T("bukan");
    return (
      <Latar>
        <KartuTanya dari={tR} tanda={tR + 20} y={380} teks="RUGI BERAPA?" />
        <KartuTanya dari={T("beliapa")} tanda={T("beliapa", 0.6)} y={600} teks="BELI APA LAGI?" />
        <KartuTanya dari={T("berhenti")} tanda={T("berhenti", 0.8)} y={820} teks="KAPAN BERHENTI?" />
        <Cap dari={tb} teks="BUKAN STRATEGI" x={540} y={1180} ukuran={96} miring={-6} />
      </Latar>
    );
  }
  // sedekah berkedok marketing: hening sejenak, bos berhenti sebelum menempel poster baru
  return (
    <Latar>
      <Stick x={800} y={1300} s={0.95} apron={C.zaitun} rambut pose="henti" wajah="o" bawa={<g transform="translate(-60 -160)"><rect x={0} y={0} width={120} height={150} rx={10} fill={C.merah} stroke={C.arang} strokeWidth={6} /><text x={60} y={92} textAnchor="middle" fontFamily={DISPLAY} fontSize={44} fill={C.kuning}>PROMO</text></g>} />
      <Judul dari={tSd + 4} teks="SEDEKAH" y={360} ukuran={190} warna={C.merah} jeda={1.2} />
      <Judul dari={tSd + 16} teks={"BERKEDOK\nMARKETING"} y={560} ukuran={130} sorot={["MARKETING"]} jeda={1} />
    </Latar>
  );
};

/* ───────── 08 · Rak kosong (116–140) ───────── */
export const S8 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const bicara = useBicara();
  const tK = T("rakkosong");
  if (f < tK) {
    const item = ["MODAL", "HARGA JUAL", "MARGIN", "ISI KERANJANG"];
    return (
      <Latar>
        <Kam z={interpolate(f, [0, tK], [1, 1.06], klem)} ax={77} ay={60}>
          <Stick x={830} y={1330} s={0.9} apron={C.zaitun} rambut pose={Math.floor(f / 40) % 2 ? "pegang" : "pikir"} wajah="datar" />
        </Kam>
        <Judul dari={4} teks={"CEK DULU\nSEBELUM PROMO"} ukuran={104} sorot={["DULU"]} />
        <div style={{ position: "absolute", left: 108, top: 1270, width: 560 }}><div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 34, color: C.arang2, marginBottom: 8 }}>{Math.min(4, Math.max(0, [0.33, 1.23, 2.18, 3.28].filter((o) => f >= T("cek", o) + 8).length))}/4 dicek</div><div style={{ height: 18, borderRadius: 9, background: C.krem2, border: `4px solid ${C.arang}` }}><div style={{ height: "100%", borderRadius: 9, background: C.hijau, width: `${Math.min(1, Math.max(0, [0.33, 1.23, 2.18, 3.28].filter((o) => f >= T("cek", o) + 8).length / 4)) * 100}%` }} /></div></div>
        {item.map((t, i) => {
          const d = T("cek", [0.33, 1.23, 2.18, 3.28][i]);
          return (
            <Muncul key={t} dari={d} x={108} y={560 + i * 170}>
              <div style={{ width: 560, display: "flex", alignItems: "center", gap: 20, background: C.putih, border: `6px solid ${C.arang}`, borderRadius: 22, boxShadow: `9px 9px 0 ${C.arang}`, padding: "14px 22px" }}>
                <div style={{ width: 60, height: 60, borderRadius: 14, background: f >= d + 8 ? C.hijau : C.krem2, border: `5px solid ${C.arang}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {f >= d + 8 && <svg width={36} height={30} viewBox="0 0 36 30"><path d="M3 15 L13 25 L33 4" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - seg(f, d + 8, d + 14)} stroke={C.arang} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </div>
                <span style={{ fontFamily: DISPLAY, fontSize: 56, color: C.arang }}>{t}</span>
              </div>
            </Muncul>
          );
        })}
      </Latar>
    );
  }
  // rak kosong, dolly out; lalu mi menatap kamera
  const tU = T("untung");
  const z = interpolate(f, [tK, tK + 70], [1.18, 1], { ...klem, easing: masukKeluar });
  const push = f >= tU ? 1 + 0.18 * seg(f, tU, tU + 90, masukKeluar) : 1;
  return (
    <Latar warna={C.krem}>
      <Kam z={z * push} ax={f >= tU ? 78 : 40} ay={f >= tU ? 62 : 55}>
        <Lantai y={1270} />
        <Rak x={360} y={1290} s={0.95} kosong harga={<Label harga="Rp2.500" promo s={0.8} />} />
        <Stick x={760} y={1300} s={0.62} apron={C.zaitun} rambut pose="bangga" wajah="lebar" />
        {f >= tU && <Muncul dari={tU + 6} x={680} y={420}>
          <div style={{ width: 300, height: 260, border: `6px dashed ${C.arang}`, borderRadius: 30, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.5)" }}>
            <div style={{ fontFamily: DISPLAY, fontSize: 120, color: C.merah, lineHeight: 1, transform: `scale(${1 + 0.08 * Math.sin(f / 5)})` }}>?</div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 32, color: C.arang }}>KEUNTUNGAN</div>
          </div>
        </Muncul>}
        <Mi x={975} y={1160} s={0.5} ekspresi="datar" bicara={bicara} lirik={f >= tU ? 0 : -1} />
      </Kam>
      {f < tU && <Judul dari={tK + 2} teks="RAK KOSONG" ukuran={130} sorot={["KOSONG"]} />}
    </Latar>
  );
};

/* ───────── 09 · Pertanyaan (140–157) ───────── */
export const S9 = () => {
  const f = useCurrentFrame();
  const { T, A } = useT();
  const bicara = useBicara();
  const dur = A("penasaran", 1.0);
  const z = interpolate(f, [0, dur], [1, 1.1], klem);
  const gelap = seg(f, 0, T("produk"), (t) => t);
  const teksMuncul = T("produk", 0.3), teksHilang = T("penasaran", -0.2);
  const pudar = 1 - seg(f, A("penasaran", -0.35), A("penasaran", 0.15), (t) => t);
  return (
    <div style={{ position: "absolute", inset: 0, background: C.hitam }}>
      <div style={{ position: "absolute", inset: 0, opacity: pudar }}>
        <Latar warna={C.krem}>
          <div style={{ position: "absolute", inset: 0, filter: "blur(10px)", opacity: 0.55 * (1 - gelap) }}>
            <Meja x={830} y={1250} s={0.8} layar="" />
            <Stick x={900} y={1060} s={0.6} apron={C.abuBiru} pose="diri" wajah="datar" />
          </div>
          <div style={{ position: "absolute", inset: 0, background: `rgba(20,18,16,${0.82 * gelap})` }} />
          <Kam z={z} ay={44}>
            <Mi x={540} y={880} s={1.7} ekspresi="datar" bicara={bicara} kedip />
          </Kam>
          {f >= teksMuncul && f < teksHilang && (
            <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center", opacity: seg(f, teksMuncul, teksMuncul + 10) * (1 - seg(f, teksHilang - 10, teksHilang)) }}>
              <Judul dari={teksMuncul} teks={"LARIS ≠\nOTOMATIS UNTUNG"} ukuran={104} warna={C.putih} tengah y={0} sorot={["UNTUNG"]} stabilo={C.merah} />
            </div>
          )}
        </Latar>
      </div>
    </div>
  );
};

/* ───────── 10 · Ending ───────── */
export const S10 = () => {
  const f = useCurrentFrame();
  const { T } = useT();
  const tk = T("komen"), tp = T("prasara");
  const teks = "Komen satu kata:";
  const n = Math.round(teks.length * seg(f, tk, tk + 18, (t) => t));
  const p = seg(f, tp, tp + 8);
  return (
    <div style={{ position: "absolute", inset: 0, background: C.hitam, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
      <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 64, color: C.putih, minHeight: 80 }}>{teks.slice(0, n)}<span style={{ opacity: f < tp && Math.floor(f / 8) % 2 === 0 ? 1 : 0, color: C.hijau }}>▍</span></div>
      <div style={{ fontFamily: DISPLAY, fontSize: 220, color: C.hijau, letterSpacing: 6, opacity: p, transform: `scale(${0.9 + 0.1 * p})` }}>PRASARA</div>
    </div>
  );
};
