import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Gelembung, Label, Latar, TandaSeri, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Ledak, Muncul, PunchIn, useAt, usePegas } from "../gerak";
import { AMAN, FONT, W } from "../tema";


// 0 — Hook: "Manusia emang makhluk yang aneh."
export const A_Hook = () => {
  const f = useCurrentFrame();
  const p = usePegas(0, 9, 170);
  return (
    <Gelap>
      <TandaSeri />
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 104, lineHeight: 1, color: W.putih, letterSpacing: -2, transform: `translateY(${(1 - p) * -300}px)` }}>
        MANUSIA<br />
        <span style={{ color: W.kuning }}>EMANG ANEH</span>
      </div>
      <Benda nama="nanas_sombong" x={540} y={900} lebar={640} masuk={8} putar={Math.sin(f / 9) * 3} />
    </Gelap>
  );
};

// 1 — pesta zaman sekarang → bikin rujak
export const A_Rujak1 = () => {
  const at = useAt();
  return (
    <Gelap>
      <Label teks="PESTA ZAMAN SEKARANG" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
      <Benda nama="nanas" x={300} y={760} lebar={560} />
      <Muncul dari={at(6.2)} style={{ left: 470, top: 700 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 110, color: W.kuning }}>→</div>
      </Muncul>
      <Benda nama="gerobak_rujak" x={790} y={800} lebar={560} masuk={at(6.4)} />
      <Muncul dari={at(6.8)} style={{ left: 560, top: 1070 }}>
        <Chip teks="Bantuin bikin rujak" tanda="ya" />
      </Muncul>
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
        <Muncul dari={at(10.4)} style={{ left: AMAN.kiri, right: AMAN.kanan, top: 330 }}>
          <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, color: W.putih, textShadow: "0 6px 20px rgba(0,0,0,.6)" }}>
            <div style={{ fontSize: 44, letterSpacing: 6, color: W.kuning }}>INGGRIS</div>
            <div style={{ fontSize: 130, letterSpacing: -3, lineHeight: 1 }}>ABAD KE-18</div>
          </div>
        </Muncul>
      </Latar>
    </AbsoluteFill>
  );
};

// 3 — Selamat, kasta sosial naik
export const A_Kasta = () => {
  const at = useAt();
  return (
    <Latar nama="latar_istana" skala={1.08} zoom={0.04}>
      <Tokoh nama="nyonya_berdiri_senyum" x={250} kaki={1290} tinggi={600} kedip geser={1} />
      <Tokoh nama="bangsawan_pamer_senyum" x={790} kaki={1300} tinggi={640} cermin kedip masuk={4} />
      <Muncul dari={at(13.6)} style={{ left: 330, top: 330 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 84, color: W.kuning, textShadow: "0 6px 0 rgba(0,0,0,.4)" }}>KASTA ↑↑</div>
      </Muncul>
      <Ledak dari={at(13.6)} x={540} y={380} r={200} garis={false} />
    </Latar>
  );
};

// 4 — fakta nanas zaman itu
export const A_Fakta = () => {
  const at = useAt();
  const butir: [number, string][] = [[16.9, "Susah didapat"], [18.6, "Mahal dibudidayakan"], [20.2, "Simbol kekayaan"]];
  return (
    <Latar nama="meja_nanas" skala={1.05} gelap={0.5} zoom={0.06} blur={4}>
      <Label teks="ZAMAN ITU" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
      <Benda nama="nanas" x={540} y={560} lebar={560} />
      {butir.map(([t, s], i) => (
        <Muncul key={i} dari={at(t)} style={{ left: AMAN.kiri + 40, top: 860 + i * 110 }}>
          <Chip teks={s} tanda="ya" ukuran={48} />
        </Muncul>
      ))}
    </Latar>
  );
};

// 5 — meja pesta (close-up)
export const A_Meja = () => (
  <Latar nama="meja_nanas" skala={1.04} zoom={0.1} asal="50% 45%">
    <Label teks="DIPAJANG DI TENGAH MEJA" x={AMAN.kiri} y={AMAN.atas + 10} warna={W.kuning} />
  </Latar>
);

// 6 — Bukan buat dimakan
export const A_Bukan = () => (
  <Latar nama="meja_nanas" skala={1.16} zoom={0.03} asal="50% 45%">
    <Muncul dari={4} style={{ left: 640, top: 380 }}>
      <div style={{ width: 210, height: 210, borderRadius: 105, border: `16px solid ${W.magenta}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 110, background: "rgba(14,20,36,.6)" }}>🍴</div>
      <div style={{ position: "absolute", left: 95, top: -10, width: 16, height: 230, background: W.magenta, transform: "rotate(45deg)" }} />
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
      <KataBesar dari={at(27.5)} teks="PAMER." y={1020} ukuran={200} />
    </Guncang>
  );
};

// 8 — dandan mahal, jas mewah, gelar bangsawan
export const A_Dandan = () => {
  const at = useAt();
  const butir: [number, string][] = [[30.3, "Dandan mahal"], [31.6, "Jas mewah"], [32.9, "Gelar bangsawan"]];
  return (
    <Latar nama="latar_istana" skala={1.25} zoom={0.04} asal="50% 80%" blur={3} gelap={0.2}>
      <Tokoh nama="bangsawan_berdiri_senyum" x={360} kaki={1320} tinggi={820} kedip />
      {butir.map(([t, s], i) => (
        <Muncul key={i} dari={at(t)} style={{ left: 600, top: 520 + i * 110 }}>
          <Chip teks={s} tanda="ya" ukuran={40} />
        </Muncul>
      ))}
    </Latar>
  );
};

// 9 — kalah pamor sama buah berambut berdiri
export const A_KalahPamor = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tokoh nama="bangsawan_kaget_kaget" x={260} kaki={1250} tinggi={440} />
      <Benda nama="nanas_sombong" x={680} y={760} lebar={760} masuk={4} />
      <Muncul dari={at(35.6)} style={{ left: 120, top: 330 }}>
        <div style={{ display: "flex", gap: 40, fontFamily: FONT, fontWeight: 900, fontSize: 54 }}>
          <span style={{ color: W.abu }}>PAMOR: 2</span>
          <span style={{ color: W.kuning }}>PAMOR: 99</span>
        </div>
      </Muncul>
    </Gelap>
  );
};

// 10 — tamu mau motong nanas
export const A_Tamu = () => (
  <Latar nama="latar_istana" skala={1.08}>
    <Tokoh nama="tamu_pisau_senyum" x={330} kaki={1300} tinggi={660} kedip />
    <Benda nama="nanas" x={760} y={1020} lebar={420} />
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
        <Muncul dari={at(40.8)} style={{ left: 300, top: 330 }}>
          <Gelembung teks="WOI! Jangan dimakan!" x={0} y={0} lebar={600} ekor="kanan" teriak />
        </Muncul>
        <Muncul dari={at(43.75)} style={{ left: 110, top: 560 }}>
          <Chip teks="Harga diri keluarga" tanda={null} warna={W.kuning} ukuran={44} />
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
      <div style={{ position: "absolute", left: 210, top: 300, width: 660, height: 940, borderRadius: 60, border: `10px solid ${W.putih}`, background: "#16213B", transform: `rotate(-4deg) scale(${0.8 + 0.2 * p})` }}>
        <div style={{ display: "flex", gap: 18, padding: 30 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 100, height: 100, borderRadius: 50, border: `6px solid ${i === 0 ? W.magenta : W.abu}`, background: "#22304F" }} />
          ))}
        </div>
        <div style={{ textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, color: W.abu, marginTop: 20 }}>STORY · TAHUN 17XX</div>
      </div>
      <Benda nama="nanas_sombong" x={540} y={830} lebar={520} putar={-4} />
      <Muncul dari={at(49.9)} style={{ left: 230, top: 1050 }}>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 46, color: W.putih, background: W.magenta, padding: "14px 26px", borderRadius: 18, transform: "rotate(-4deg)" }}>Fitur belum tersedia</div>
      </Muncul>
    </Gelap>
  );
};
