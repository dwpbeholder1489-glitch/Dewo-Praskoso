import { interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Ledak, Muncul, useAt } from "../gerak";
import { GrafikGaris, Hitung, KartuData, Kinetik, LabelSimulasi, Tag } from "../mg";
import { BarisBanding, KepalaBanding, Ponsel, Stempel } from "../ku";
import { AMAN, DATA, DISPLAY, FONT, W } from "../tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HARI = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

// 16 — pelanggan bayar mingguan
export const A_Mingguan = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Tag teks="Cara bayarnya" dari={at(61.3)} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Kinetik teks="Bayar *mingguan.*" dari={at(62.6)} y={290} ukuran={120} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 500, width: 850, display: "flex", gap: 10 }}>
        {HARI.map((h, i) => {
          const on = f >= at(62.9) + i * 4;
          return (
            <div key={i} style={{ flex: 1, height: 170, borderRadius: 20, background: on ? "rgba(255,210,63,.16)" : "rgba(148,163,184,.08)", border: `2px solid ${on ? W.kuning : "rgba(148,163,184,.25)"}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", padding: "16px 0", boxSizing: "border-box" }}>
              <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 26, color: W.abu }}>{h}</div>
              <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 40, color: on ? W.kuning : "transparent" }}>✓</div>
            </div>
          );
        })}
      </div>
      <Muncul dari={at(63.6)} style={{ left: AMAN.kiri, top: 720 }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 40, color: W.malam, background: W.kuning, borderRadius: 999, padding: "10px 28px" }}>1× bayar → 7 hari dibangunin</div>
      </Muncul>
      <Tokoh nama="knocker_berdiri_senyum" x={760} kaki={1260} tinggi={420} kedip masuk={at(61.4)} />
      <LabelSimulasi x={AMAN.kiri} y={1190} teks="ILUSTRASI" />
    </Gelap>
  );
};

// 17 — Bro… subscription model sebelum Netflix lahir
export const A_Langganan = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="_Bro…_" dari={at(64.65)} y={250} ukuran={110} gaya="serif" aksen={W.putih} />
      <Kinetik teks={"Model\n*langganan.*"} dari={at(65.5)} y={380} ukuran={140} tinggiBaris={0.92} />
      <KartuData dari={at(66.0)} x={AMAN.kiri} y={720} lebar={850} label="Paket “Bangun Pagi”" nilai={<span>per <span style={{ color: W.kuning }}>minggu</span></span>} chip="Perpanjang otomatis*">
        <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
          <Chip teks="1800-an" ukuran={30} />
          <Chip teks="belum ada streaming" ukuran={30} />
        </div>
      </KartuData>
      <LabelSimulasi x={AMAN.kiri} y={1190} teks="*ILUSTRASI · PAKET FIKTIF" />
    </Gelap>
  );
};

// 18 — kayak aplikasi ojek online, yang dijemput kesadaran lo
export const A_Ojek = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const jalan = interpolate(f, [at(68.4), at(71.5)], [0, 1], klem);
  const titik: [number, number][] = [[90, 520], [180, 420], [300, 400], [380, 280], [480, 220]];
  const pos = (u: number) => {
    const n = titik.length - 1;
    const k = Math.min(n - 1, Math.floor(u * n));
    const t = u * n - k;
    return [titik[k][0] + (titik[k + 1][0] - titik[k][0]) * t, titik[k][1] + (titik[k + 1][1] - titik[k][1]) * t];
  };
  const [px, py] = pos(jalan);
  return (
    <Gelap>
      <Kinetik teks="Kayak *ojek online.*" dari={at(68.1)} y={240} ukuran={92} />
      <Ponsel x={190} y={380} lebar={600} tinggi={820} terang dari={at(68.2)}>
        <div style={{ position: "absolute", inset: 0, background: "#E8EFEA" }}>
          <svg width={572} height={600} style={{ position: "absolute", top: 0, left: 0 }}>
            {[80, 200, 320, 440].map((y) => <line key={y} x1={0} y1={y} x2={572} y2={y + 40} stroke="#fff" strokeWidth={22} />)}
            {[120, 300, 460].map((x) => <line key={x} x1={x} y1={0} x2={x - 40} y2={600} stroke="#fff" strokeWidth={22} />)}
            <polyline points={titik.map((t) => t.join(",")).join(" ")} fill="none" stroke="#15803D" strokeWidth={10} strokeDasharray="20 14" strokeLinecap="round" />
            <circle cx={480} cy={220} r={20} fill="#DC2626" />
            <circle cx={px} cy={py} r={18} fill="#14251F" stroke="#fff" strokeWidth={5} />
          </svg>
          <div style={{ position: "absolute", left: 20, right: 20, bottom: 20, background: "#fff", borderRadius: 26, padding: "20px 24px", boxShadow: "0 10px 30px rgba(0,0,0,.12)" }}>
            <div style={{ fontFamily: FONT, fontSize: 22, color: "#64746D", fontWeight: 700 }}>JEMPUT</div>
            <div style={{ fontFamily: FONT, fontSize: 40, fontWeight: 800, color: "#14251F", lineHeight: 1.1 }}>
              {f < at(72.98) ? <span>Badan lo</span> : <span><s style={{ color: "#94A3B8" }}>Badan lo</s> → <span style={{ color: "#15803D" }}>Kesadaran lo</span></span>}
            </div>
            <div style={{ fontFamily: FONT, fontSize: 22, color: "#64746D", marginTop: 6 }}>Pengemudi: si pengetuk jendela · 05.00</div>
          </div>
        </div>
      </Ponsel>
      <Stempel dari={at(73.0)} teks="Kesadaran" x={700} y={420} warna={W.kuning} ukuran={64} miring={8} />
      <LabelSimulasi x={AMAN.kiri} y={1220} teks="ILUSTRASI · APLIKASI FIKTIF" />
    </Gelap>
  );
};

// 19 — keunggulan dibanding alarm HP: memastikan benar-benar bangun
export const A_Keunggulan = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Satu *keunggulan:*" dari={at(74.8)} y={240} ukuran={100} />
      <KepalaBanding dari={at(76.0)} y={420} kiri={"Alarm\nHP"} kanan={"Knocker-\nUpper"} />
      <BarisBanding dari={at(76.6)} y={500} label="Bunyi tepat waktu" kiri kanan />
      <BarisBanding dari={at(77.6)} y={620} label="Bisa di-snooze" kiri kanan={false} />
      <BarisBanding dari={at(79.6)} y={740} label="Pastikan lo bangun" kiri={false} kanan />
      <Muncul dari={at(80.6)} style={{ left: AMAN.kiri, top: 900 }}>
        <div style={{ fontFamily: DISPLAY, fontSize: 92, color: W.kuning, textTransform: "uppercase", lineHeight: 1 }}>Benar-benar bangun.</div>
      </Muncul>
    </Gelap>
  );
};

// 20 — nggak ada snooze sembilan kali sampai izin sakit
export const A_Snooze = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Kinetik teks="Tanpa fitur *snooze.*" dari={at(83.5)} y={240} ukuran={96} />
      <Ponsel x={240} y={390} lebar={500} tinggi={760} dari={at(83.6)}>
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 70 }}>
          <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 120, letterSpacing: -4, color: W.putih }}>05:{String(Math.min(45, Math.floor(interpolate(f, [at(84.4), at(86.0)], [0, 45], klem)))).padStart(2, "0")}</div>
          <div style={{ fontFamily: DATA, fontSize: 30, color: W.abu, marginTop: 4 }}>Alarm · Bangun kerja</div>
          <div style={{ marginTop: 60, fontFamily: DATA, fontWeight: 700, fontSize: 40, color: W.malam, background: W.kuning, borderRadius: 999, padding: "14px 40px" }}>
            Snooze ×<Hitung dari={at(84.4)} durasi={at(86.0) - at(84.4)} ke={9} awal={1} />
          </div>
          <div style={{ marginTop: 26, fontFamily: DATA, fontWeight: 700, fontSize: 34, color: W.abu, border: "2px solid rgba(148,163,184,.4)", borderRadius: 999, padding: "12px 40px" }}>Matikan</div>
        </div>
      </Ponsel>
      <Stempel dari={at(86.1)} teks="Izin sakit" x={540} y={1000} ukuran={84} />
    </Gelap>
  );
};

// 21 — profesi dibutuhkan → teknologi → jam murah → pelanggan berkurang
export const A_Kurva = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Kinetik teks={f < at(91.1) ? "Bertahun-tahun *dibutuhkan.*" : "Lalu _teknologi_ datang."} dari={f < at(91.1) ? at(87.9) : at(91.25)} y={250} ukuran={84} key={f < at(91.1) ? "a" : "b"} />
      <GrafikGaris dari={at(88.1)} durasi={at(98.6) - at(88.1)} x={AMAN.kiri + 20} y={600} lebar={810} tinggi={460} max={150}
        judul="Pelanggan vs harga jam alarm"
        seri={[
          { nilai: [20, 45, 70, 90, 100, 96, 80, 55, 30, 14], warna: W.kuning, label: "Pelanggan knocker-upper" },
          { nilai: [100, 98, 95, 90, 80, 62, 44, 30, 20, 14], warna: W.magenta, label: "Harga jam alarm", isi: false, putus: true },
        ]}
        sumbuX={["1800-an", "", "", "", "1900-an"]}
        catatan={[[4, "Puncak", at(90.0)], [8, "Pelanggan turun", at(96.6)]]} />
      <Muncul dari={at(93.8)} style={{ left: AMAN.kiri, top: 360 }}><Chip teks="Jam alarm makin murah" tanda="tidak" ukuran={36} /></Muncul>
      <LabelSimulasi x={AMAN.kiri} y={1200} teks="ANGKA SIMULASI · ILUSTRASI" />
    </Gelap>
  );
};

// 22 — punya pelanggan tetap, pengalaman, reputasi
export const A_Reputasi = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Bayangin lo udah punya:" dari={at(99.7)} y={240} ukuran={76} />
      <KartuData dari={at(100.3)} x={AMAN.kiri} y={380} lebar={560} label="Pelanggan tetap" nilai={<Hitung dari={at(100.3)} ke={120} />} />
      <KartuData dari={at(101.9)} x={AMAN.kiri} y={610} lebar={560} label="Pengalaman" nilai={<span><Hitung dari={at(101.9)} ke={15} /> thn</span>} />
      <KartuData dari={at(104.0)} x={AMAN.kiri} y={840} lebar={560} label="Reputasi" nilai={<span style={{ color: W.kuning }}>★★★★★</span>} />
      <Tokoh nama="knocker_berdiri_senyum" x={830} kaki={1250} tinggi={520} kedip />
      <LabelSimulasi x={AMAN.kiri} y={1100} teks="ANGKA SIMULASI" />
    </Gelap>
  );
};

// 23 — terus kompetitor lo muncul
export const A_Kompetitor = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Guncang dari={at(106.6)} kuat={20}>
      <Gelap>
        <Ledak dari={at(106.6)} x={540} y={860} r={380} warna={W.magenta} />
        <KataBesar dari={at(106.5)} teks={"Kompetitor\nmuncul"} y={260} ukuran={150} warna={W.magenta} />
        <Benda nama="jam_weker_sombong" x={540} y={880} lebar={560} masuk={at(106.6)} putar={Math.sin(f / 5) * 3} />
      </Gelap>
    </Guncang>
  );
};

// 24 — nggak perlu tidur / makan / THR / kerja tiap hari
export const A_Spek = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const butir: [number, string][] = [[108.0, "Nggak perlu tidur"], [109.64, "Nggak perlu makan"], [110.9, "Nggak minta THR"], [112.75, "Kerja setiap hari"]];
  return (
    <Gelap>
      <Tag teks="Spesifikasi kompetitor" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} warna={W.magenta} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 320, display: "flex", flexDirection: "column", gap: 22 }}>
        {butir.map(([t, s], i) => (
          <Muncul key={i} dari={at(t)} style={{ position: "relative" }}>
            <Chip teks={s} tanda="ya" ukuran={50} />
          </Muncul>
        ))}
      </div>
      <Benda nama="jam_weker_sombong" x={760} y={1000} lebar={420} putar={Math.sin(f / 6) * 3} />
      <Tokoh nama="knocker_bingung_sedih" x={260} kaki={1250} tinggi={400} kedip masuk={at(109.0)} />
    </Gelap>
  );
};

// 25 — kompetitornya bukan manusia, cuma jam alarm. Plot twist menyakitkan.
export const A_BukanManusia = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Bukan _manusia._" dari={at(114.8)} y={240} ukuran={110} keluarDi={at(116.9)} />
      <KataBesar dari={at(117.0)} teks={"Cuma\njam alarm."} y={240} ukuran={150} warna={W.kuning} />
      <Tokoh nama="knocker_kaget_kaget" x={300} kaki={1250} tinggi={520} kedip ganti={[at(118.6), "knocker_kertas_sedih"]} />
      <Benda nama="jam_weker_sombong" x={790} y={1030} lebar={360} masuk={at(117.0)} />
      <Stempel dari={at(118.7)} teks="Plot twist" x={560} y={700} ukuran={74} />
    </Gelap>
  );
};

