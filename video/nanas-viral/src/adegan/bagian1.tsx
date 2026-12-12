import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Gelembung, Latar, TandaSeri, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Ledak, Muncul, PunchIn, useAt, usePegas } from "../gerak";
import { Bilah, GrafikBatang, Hitung, Kinetik, LabelSimulasi, Panel, Stabilo, Tag } from "../mg";
import { AMAN, DATA, DISPLAY, W } from "../tema";

// 0 — Hook: "Manusia emang makhluk yang aneh."
export const A_Hook = () => {
  const f = useCurrentFrame();
  return (
    <Gelap>
      <TandaSeri />
      <Kinetik teks={"Manusia\nemang ~aneh.~"} dari={2} y={330} x={60} lebar={960} rata="center" ukuran={180} tinggiBaris={0.95} jeda={4} />
      <Benda nama="nanas_sombong" x={540} y={900} lebar={620} masuk={10} putar={Math.sin(f / 9) * 3} />
    </Gelap>
  );
};

// 1 — pesta zaman sekarang → bikin rujak
export const A_Rujak1 = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tag teks="Pesta · 2026" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Kinetik teks={"Bawa nanas\nke pesta?"} dari={4} y={300} ukuran={130} />
      <Benda nama="nanas" x={270} y={840} lebar={460} masuk={6} />
      <Muncul dari={at(6.2)} style={{ left: 470, top: 780 }}>
        <svg width={120} height={60}><path d="M5 30 H95 M70 8 L100 30 L70 52" stroke={W.kuning} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </Muncul>
      <Benda nama="gerobak_rujak" x={800} y={840} lebar={520} masuk={at(6.4)} />
      <Kinetik teks="Hasil: disuruh bikin _rujak._" dari={at(6.8)} y={1130} ukuran={60} gaya="sans" warna={W.putih} lebar={900} />
    </Gelap>
  );
};

// 2 — Inggris abad ke-18 (aula istana)
export const A_Inggris = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sepia = interpolate(f, [0, 20], [1, 0.25], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ filter: `sepia(${sepia})` }}>
      <Latar nama="latar_istana" skala={1.02} zoom={0.12} asal="50% 55%">
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.75) 0%, rgba(7,10,20,0) 45%)" }} />
        <Tag teks="Inggris · 1700-an" dari={at(9.0)} x={AMAN.kiri} y={AMAN.atas + 20} />
        <Kinetik teks={"_Abad_\n_ke-18._"} dari={at(10.4)} y={300} ukuran={190} gaya="serif" tinggiBaris={0.92} aksen={W.putih} />
      </Latar>
    </AbsoluteFill>
  );
};

// 3 — Selamat, kasta sosial naik
export const A_Kasta = () => {
  const at = useAt();
  return (
    <Latar nama="latar_istana" skala={1.08} zoom={0.04}>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.8) 0%, rgba(7,10,20,0) 42%)" }} />
      <Tokoh nama="nyonya_berdiri_senyum" x={250} kaki={1290} tinggi={560} kedip geser={1} />
      <Tokoh nama="bangsawan_pamer_senyum" x={790} kaki={1300} tinggi={600} cermin kedip masuk={4} />
      <Kinetik teks="Kasta sosial" dari={at(13.3)} y={260} ukuran={110} />
      <Panel dari={at(13.5)} x={AMAN.kiri - 24} y={396} lebar={898} tinggi={124} />
      <Bilah dari={at(13.6)} x={AMAN.kiri} y={420} lebar={850} label="Status sosial" nilai={22} ke={96} warna={W.kuning} durasi={40} />
    </Latar>
  );
};

// 4 — fakta nanas zaman itu (grafik batang ilustrasi)
export const A_Fakta = () => {
  const at = useAt();
  const butir: [number, string][] = [[16.9, "Susah didapat"], [18.6, "Mahal dibudidayakan"], [20.2, "Simbol kekayaan"]];
  return (
    <Gelap>
      <Tag teks="Zaman itu" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 290, display: "flex", flexDirection: "column", gap: 18 }}>
        {butir.map(([t, s], i) => (
          <Muncul key={i} dari={at(t)} style={{ position: "relative" }}>
            <Chip teks={s} tanda="ya" ukuran={40} />
          </Muncul>
        ))}
      </div>
      <GrafikBatang dari={at(16.6)} x={AMAN.kiri + 20} y={760} lebar={820} tinggi={420} judul="Harga satu buah · ilustrasi" max={40} data={[
        { label: "Roti", nilai: 2, warna: W.abu, teks: "×1" },
        { label: "Daging", nilai: 8, warna: W.abu, teks: "×4" },
        { label: "Nanas", nilai: 50, warna: W.kuning, teks: "×?? 🤯" },
      ]} />
      <LabelSimulasi y={1255} teks="ILUSTRASI · BUKAN DATA SEJARAH" />
    </Gelap>
  );
};

// 5 — meja pesta (close-up)
export const A_Meja = () => (
  <Latar nama="meja_nanas" skala={1.04} zoom={0.1} asal="50% 45%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.85) 0%, rgba(7,10,20,0) 40%)" }} />
    <Kinetik teks={"Dipajang di\ntengah *meja*"} dari={4} y={260} ukuran={120} />
  </Latar>
);

// 6 — Bukan buat dimakan
export const A_Bukan = () => (
  <Latar nama="meja_nanas" skala={1.16} zoom={0.03} asal="50% 45%">
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.85) 0%, rgba(7,10,20,0) 40%)" }} />
    <Kinetik teks={"Bukan buat\n~dimakan~"} dari={2} y={260} ukuran={130} />
    <Muncul dari={8} style={{ left: 700, top: 560 }}>
      <div style={{ width: 190, height: 190, borderRadius: 95, border: `14px solid ${W.magenta}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 96, background: "rgba(14,20,36,.6)" }}>🍴</div>
      <div style={{ position: "absolute", left: 87, top: -10, width: 14, height: 210, background: W.magenta, transform: "rotate(45deg)" }} />
    </Muncul>
  </Latar>
);

// 7 — Buat PAMER (momen satir)
export const A_Pamer = () => {
  const at = useAt();
  return (
    <Guncang dari={at(27.5)}>
      <PunchIn dari={at(27.45)} ke={1.12}>
        <Latar nama="meja_nanas" skala={1.16} zoom={0} asal="50% 45%" />
      </PunchIn>
      <Ledak dari={at(27.45)} x={540} y={760} r={300} warna={W.magenta} />
      <KataBesar dari={at(27.5)} teks="PAMER." y={980} ukuran={220} />
    </Guncang>
  );
};

// 8 — dandan mahal, jas mewah, gelar bangsawan → poin gengsi naik
export const A_Dandan = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const butir: [number, string, number][] = [[30.3, "Dandan mahal", 25], [31.6, "Jas mewah", 30], [32.9, "Gelar bangsawan", 40]];
  const total = butir.reduce((s, [t, , v]) => s + (f >= at(t) ? v : 0), 0);
  return (
    <Latar nama="latar_istana" skala={1.25} zoom={0.04} asal="50% 80%" blur={4} gelap={0.45}>
      <Tokoh nama="bangsawan_berdiri_senyum" x={260} kaki={1320} tinggi={760} kedip />
      <Panel dari={1} x={490} y={270} lebar={530} tinggi={660} />
      <Tag teks="Poin gengsi" dari={2} x={520} y={300} />
      {butir.map(([t, s, v], i) => (
        <Bilah key={i} dari={at(t)} x={520} y={380 + i * 120} lebar={470} label={s} nilai={v * 2} teks={() => `+${v}`} />
      ))}
      <div style={{ position: "absolute", left: 520, top: 760, fontFamily: DATA, fontWeight: 700, color: W.putih }}>
        <div style={{ fontSize: 26, letterSpacing: 3, color: W.abu }}>TOTAL</div>
        <div style={{ fontSize: 120, letterSpacing: -4, color: W.kuning, lineHeight: 1 }}><Hitung dari={at(30.3)} durasi={at(33.6) - at(30.3)} ke={total} awal={0} /></div>
      </div>
    </Latar>
  );
};

// 9 — kalah pamor sama buah berambut berdiri
export const A_KalahPamor = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tag teks="Adu pamor" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <GrafikBatang dari={at(35.0)} x={AMAN.kiri + 40} y={480} lebar={780} tinggi={520} max={100} jeda={22} data={[
        { label: "Bangsawan", nilai: 95, warna: W.abu, teks: "95" },
        { label: "Nanas", nilai: 160, warna: W.kuning, teks: "999+" },
      ]} />
      <Benda nama="nanas_sombong" x={760} y={420} lebar={300} masuk={at(36.0)} />
      <Kinetik teks="Rambutnya _berdiri_ doang." dari={at(36.2)} y={1140} ukuran={56} gaya="sans" />
    </Gelap>
  );
};

// 10 — tamu mau motong nanas
export const A_Tamu = () => (
  <Latar nama="latar_istana" skala={1.08}>
    <Tokoh nama="tamu_pisau_senyum" x={330} kaki={1300} tinggi={660} kedip />
    <Benda nama="nanas" x={760} y={1020} lebar={420} />
    <Tag teks="Seorang tamu…" dari={4} x={AMAN.kiri} y={AMAN.atas + 20} warna={W.putih} />
  </Latar>
);

// 11–12 — "WOI! Jangan dimakan! Itu harga diri keluarga!"
export const A_Woi = () => {
  const at = useAt();
  return (
    <Guncang dari={at(40.8)} kuat={22}>
      <Latar nama="latar_istana" skala={1.08}>
        <Tokoh nama="tamu_pisau_senyum" ganti={[at(40.9), "tamu_kaget_kaget"]} x={290} kaki={1300} tinggi={600} />
        <Tokoh nama="bangsawan_tunjuk_marah" x={800} kaki={1300} tinggi={660} goyang={at(40.8)} />
        <Ledak dari={at(40.75)} x={700} y={460} r={260} />
        <Muncul dari={at(40.8)} style={{ left: 280, top: 300 }}>
          <Gelembung teks="WOI! Jangan dimakan!" x={0} y={0} lebar={620} ekor="kanan" teriak />
        </Muncul>
        <Stabilo dari={at(43.75)} x={90} y={575} lebar={560} tinggi={74} />
        <Muncul dari={at(43.75)} style={{ left: 110, top: 560 }} skala={false}>
          <div style={{ fontFamily: DISPLAY, fontSize: 76, color: W.malam, textTransform: "uppercase" }}>Harga diri keluarga!</div>
        </Muncul>
      </Latar>
    </Guncang>
  );
};

// 13–14 — flexing sebelum Instagram, belum ada fitur story
export const A_Story = () => {
  const at = useAt();
  const p = usePegas(0, 12);
  return (
    <Gelap>
      <Kinetik teks="_Flexing_ abad ke-18" dari={2} y={250} ukuran={86} rata="center" x={40} lebar={1000} />
      <div style={{ position: "absolute", left: 230, top: 400, width: 620, height: 860, borderRadius: 60, border: `10px solid ${W.putih}`, background: "#16213B", transform: `rotate(-4deg) scale(${0.8 + 0.2 * p})` }}>
        <div style={{ display: "flex", gap: 18, padding: 30 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 96, height: 96, borderRadius: 50, border: `6px solid ${i === 0 ? W.magenta : W.abu}`, background: "#22304F" }} />
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 40, left: 40, fontFamily: DATA, fontWeight: 700, fontSize: 40, color: W.putih }}>
          ❤ <Hitung dari={6} durasi={70} ke={1700} />
        </div>
      </div>
      <Benda nama="nanas_sombong" x={540} y={830} lebar={480} putar={-4} />
      <Muncul dari={at(49.9)} style={{ left: 230, top: 1060 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 58, color: W.putih, background: W.magenta, padding: "10px 26px", borderRadius: 14, transform: "rotate(-4deg)", textTransform: "uppercase" }}>Fitur belum tersedia</div>
      </Muncul>
    </Gelap>
  );
};
