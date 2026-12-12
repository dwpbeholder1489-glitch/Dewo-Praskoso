import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Latar, Tokoh } from "../komponen";
import { Chip, Ledak, Muncul, PunchIn, useAt } from "../gerak";
import { LayarPrasara } from "../LayarPrasara";
import { Bilah, GrafikGaris, Kinetik, LabelSimulasi, Stabilo, Tag } from "../mg";
import { AMAN, DATA, DISPLAY, SERIF, W } from "../tema";

const Atas = () => <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(7,10,20,.88) 0%, rgba(7,10,20,0) 42%)" }} />;

// 47 — Oh, jadi ternyata selama ini…
export const A_Ternyata = () => (
  <Latar nama="gudang_museum" skala={1.15} gelap={0.5} blur={6} zoom={0.06}>
    <Atas />
    <Kinetik teks={"Oh, jadi ternyata\n_selama ini…_"} dari={6} y={280} ukuran={110} jeda={5} />
    <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1330} tinggi={620} kedip />
  </Latar>
);

// 48–49 — bukan jenius, pasar sedang berpihak
export const A_Jenius = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tag teks="Kenapa dulu laris?" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Muncul dari={at(135.9)} style={{ left: AMAN.kiri, top: 300 }}><Chip teks="Pemiliknya jenius" tanda="tidak" coret ukuran={52} warna={W.abu} /></Muncul>
      <Muncul dari={at(140.5)} style={{ left: AMAN.kiri, top: 420 }}><Chip teks="Pasar lagi berpihak" tanda="ya" ukuran={52} warna={W.kuning} /></Muncul>
      <Bilah dari={at(137.2)} x={AMAN.kiri} y={600} lebar={850} label="Andil kemampuan" nilai={20} warna={W.abu} />
      <Bilah dari={at(140.6)} x={AMAN.kiri} y={720} lebar={850} label="Andil kondisi pasar" nilai={80} warna={W.kuning} />
      <LabelSimulasi y={850} teks="ILUSTRASI" />
      <Tokoh nama="juragan_kertas_sedih" x={540} kaki={1300} tinggi={400} kedip />
    </Gelap>
  );
};

// 50–52 — tiga salah kaprah
export const A_Mitos = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const rows: [number, string, string][] = [[143.4, "Keberuntungan", "kemampuan"], [147.5, "Tren", "kebutuhan"], [149.2, "Omzet", "keuntungan"]];
  return (
    <Gelap>
      <Kinetik teks={"Dikira sama,\npadahal _beda_"} dari={2} y={240} ukuran={96} />
      {rows.map(([t, a, b], i) =>
        f >= at(t) ? (
          <Muncul key={i} dari={at(t)} style={{ left: AMAN.kiri, right: AMAN.kanan, top: 520 + i * 230 }} skala={false}>
            <div style={{ display: "flex", alignItems: "center", gap: 26, padding: "22px 30px", borderRadius: 26, background: "linear-gradient(160deg, rgba(36,49,84,.92), rgba(16,23,42,.92))", border: "2px solid rgba(255,255,255,.12)" }}>
              <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 30, color: W.abu, width: 40 }}>0{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: DISPLAY, fontSize: 66, color: W.kuning, textTransform: "uppercase", lineHeight: 1 }}>{a}</div>
                <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 46, color: W.putih }}>≠ {b}</div>
              </div>
            </div>
          </Muncul>
        ) : null,
      )}
    </Gelap>
  );
};

// 53 — baru sadar
export const A_Sadar = () => {
  const at = useAt();
  return (
    <PunchIn dari={0} ke={1.08}>
      <Latar nama="gudang_museum" skala={1.06} gelap={0.3}>
        <Atas />
        <Ledak dari={at(151.2)} x={540} y={760} r={380} warna={W.kuning} />
        <Tokoh nama="juragan_kaget_kaget" x={540} kaki={1330} tinggi={700} goyang={at(151.2)} />
        <Kinetik teks="Baru *sadar.*" dari={at(152.2)} y={270} ukuran={130} />
      </Latar>
    </PunchIn>
  );
};

// 54 — yang viral produknya, yang permanen utangnya (grafik dua garis)
export const A_Utang = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Yang viral: *produknya*" dari={at(153.6)} y={240} ukuran={84} />
      <Kinetik teks={"Yang permanen: ~utangnya~"} dari={at(155.8)} y={340} ukuran={84} />
      <GrafikGaris dari={at(153.5)} durasi={at(157.0) - at(153.5)} x={AMAN.kiri + 30} y={560} lebar={800} tinggi={520} max={110}
        seri={[
          { nilai: [5, 45, 100, 70, 30, 12, 6], warna: W.kuning, label: "Penjualan" },
          { nilai: [0, 20, 60, 60, 60, 60, 60], warna: W.magenta, label: "Utang ke supplier", isi: false },
        ]} sumbuX={["Mg 1", "", "", "Mg 12"]} />
      <LabelSimulasi y={1250} teks="ANGKA SIMULASI" />
    </Gelap>
  );
};

// 55–57 — pertanyaan + layar PRASARA tiruan (DATA CONTOH)
export const A_Data = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sorot = f >= at(166.9) ? 2 : f >= at(163.9) ? 1 : f >= at(161.2) ? 0 : -1;
  const lebar = 460, sk = lebar / 500;
  return (
    <Gelap>
      <Kinetik teks="Coba _lihat lagi._" dari={at(158.0)} y={235} ukuran={80} />
      <Tokoh nama="juragan_hp_mikir" x={190} kaki={1300} tinggi={480} kedip ganti={[at(167.5), "juragan_hp_senyum"]} />
      <LayarPrasara x={440} y={360} lebar={lebar} masuk={[at(161.2), at(163.9), at(166.9)]} />
      {sorot >= 0 && (
        <div style={{ position: "absolute", left: 440, top: 360, width: lebar, height: lebar * 2.05, pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: 22 * sk, right: 22 * sk, top: [212, 465, 600][sorot] * sk, height: [250, 125, 160][sorot] * sk, border: `6px solid ${W.kuning}`, borderRadius: 26, boxShadow: `0 0 30px ${W.kuning}` }} />
        </div>
      )}
      {sorot >= 0 && (
        <div key={sorot} style={{ position: "absolute", left: AMAN.kiri, top: 400 + sorot * 0 }}>
          <Tag teks={["01 · Tren", "02 · Margin", "03 · Stok"][sorot]} dari={[at(161.2), at(163.9), at(166.9)][sorot]} x={0} y={0} ukuran={26} />
        </div>
      )}
    </Gelap>
  );
};

// 58 — kerajaan bisnis vs gudang kardus
export const A_Kerajaan = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Kerajaan bisnis?" dari={at(171.3)} y={260} ukuran={110} />
      <Stabilo dari={at(175.0)} x={70} y={315} lebar={880} tinggi={14} warna={W.magenta} miring={-3} />
      <Kinetik teks="…atau _gudang kardus?_" dari={at(175.2)} y={420} ukuran={86} />
      <Benda nama="tumpukan_dus" x={540} y={950} lebar={600} masuk={at(175.1)} />
    </Gelap>
  );
};

// 59 — Penasaran?
export const A_Penasaran = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Gimana caranya\nbiar nggak cuma\n_feeling?_"} dari={at(178.7)} y={240} ukuran={96} />
      <Benda nama="nanas_sombong" x={540} y={900} lebar={460} />
      <Muncul dari={at(183.3)} style={{ left: 0, right: 0, top: 1130 }} skala>
        <div style={{ textAlign: "center", fontFamily: DISPLAY, fontSize: 110, color: W.kuning, textTransform: "uppercase" }}>Penasaran?</div>
      </Muncul>
    </Gelap>
  );
};

// 60 — penutup hitam: Komen satu kata PRASARA
export const A_Penutup = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const o = interpolate(f, [at(186.2), at(186.6)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Kinetik teks="Komen satu kata:" dari={at(184.5)} y={760} ukuran={60} gaya="data" rata="center" x={40} lebar={1000} warna={W.abu} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: DISPLAY, fontSize: 200, color: "#22C55E", letterSpacing: 4, opacity: o, transform: `scale(${0.9 + 0.1 * o})` }}>PRASARA</div>
    </AbsoluteFill>
  );
};
