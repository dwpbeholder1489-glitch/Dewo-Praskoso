import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Benda, Gelap, Gelembung, Latar, Tokoh } from "../komponen";
import { Chip, Guncang, KataBesar, Muncul, useAt } from "../gerak";
import { Bilah, Donat, GrafikGaris, Hitung, Kinetik, LabelSimulasi, Panel, Tag } from "../mg";
import { BarisBanding, Debu, Kabut, KepalaBanding, Sejarah, Stempel, Tudung } from "../ku";
import { LayarPrasara } from "../LayarPrasara";
import { AMAN, DATA, DISPLAY, W } from "../tema";

const klem = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 26 — bisnis zaman sekarang
export const A_Sekarang = () => {
  const at = useAt();
  return (
    <Latar nama="latar_toko" skala={1.02} zoom={0.08}>
      <Tudung sampai={45} />
      <Tag teks="Zaman sekarang" dari={at(120.8)} x={AMAN.kiri} y={AMAN.atas + 20} />
      <Kinetik teks={"Sekarang\nlihat bisnis _kita._"} dari={at(121.0)} y={300} ukuran={110} tinggiBaris={0.95} />
    </Latar>
  );
};

// 27 — bangga 20 tahun
export const A_DuaPuluh = () => {
  const at = useAt();
  return (
    <Latar nama="latar_toko" skala={1.1} zoom={0.04} gelap={0.4}>
      <Tudung sampai={55} kuat={0.85} />
      <Kinetik teks="Bisnisnya udah jalan" dari={at(123.2)} y={250} ukuran={76} />
      <Muncul dari={at(125.3)} style={{ left: AMAN.kiri, top: 340 }} skala>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 250, color: W.kuning, letterSpacing: -10, lineHeight: 1 }}>
          <Hitung dari={at(125.3)} durasi={24} ke={20} /><span style={{ fontSize: 90, color: W.putih, letterSpacing: 0 }}> tahun</span>
        </div>
      </Muncul>
      <Tokoh nama="juragan_lipat_senyum" x={560} kaki={1270} tinggi={600} kedip />
    </Latar>
  );
};

// 28 — pencatatan manual, stok pakai ingatan
export const A_Manual = () => {
  const at = useAt();
  return (
    <Gelap>
      <Tag teks="Cara kerjanya" dari={2} x={AMAN.kiri} y={AMAN.atas + 20} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 320, display: "flex", flexDirection: "column", gap: 24 }}>
        <Muncul dari={at(127.8)} style={{ position: "relative" }}><Chip teks="Pencatatan: manual" tanda="tidak" ukuran={50} /></Muncul>
        <Muncul dari={at(129.8)} style={{ position: "relative" }}><Chip teks="Stok: pakai ingatan" tanda="tidak" ukuran={50} /></Muncul>
      </div>
      <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1260} tinggi={560} kedip />
    </Gelap>
  );
};

// 29 — buku utang tanpa identitas
export const A_Buku = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Kinetik teks="Utang pelanggan dicatat di…" dari={at(131.7)} y={240} ukuran={72} />
      <Benda nama="buku_utang" x={600} y={720} lebar={620} masuk={at(132.4)} putar={Math.sin(f / 14) * 2} />
      <Stempel dari={at(134.2)} teks="Sampul: ???" x={600} y={560} ukuran={66} miring={-8} />
      <Tokoh nama="juragan_buku_senyum" x={250} kaki={1260} tinggi={440} kedip masuk={at(131.8)} />
    </Gelap>
  );
};

// 30 — Laporan keuangan? "Nanti kalau sempet."
export const A_Laporan = () => {
  const at = useAt();
  return (
    <Gelap>
      <KataBesar dari={at(136.1)} teks={"Laporan\nkeuangan?"} y={250} ukuran={140} warna={W.putih} miring={-3} />
      <Tokoh nama="juragan_lipat_senyum" x={330} kaki={1260} tinggi={540} kedip />
      <div style={{ position: "relative" }}>
        {useCurrentFrame() >= at(137.8) && <Gelembung teks="Nanti kalau sempet." x={500} y={690} lebar={460} ekor="kiri" />}
      </div>
    </Gelap>
  );
};

// 31 — kompetitor: lebih cepat, praktis, efisien
export const A_Datang = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Lalu kompetitor datang." dari={at(139.7)} y={240} ukuran={84} />
      <KepalaBanding dari={at(140.6)} y={420} kiri={"Bisnis\nlo"} kanan={"Kompe-\ntitor"} />
      <BarisBanding dari={at(142.6)} y={500} label="Lebih cepat" kiri={false} kanan />
      <BarisBanding dari={at(143.9)} y={620} label="Lebih praktis" kiri={false} kanan />
      <BarisBanding dari={at(145.4)} y={740} label="Lebih efisien" kiri={false} kanan />
      <Tokoh nama="juragan_kaget_kaget" x={540} kaki={1260} tinggi={300} kedip masuk={at(145.6)} />
    </Gelap>
  );
};

// 32 — "persaingan nggak sehat!"
export const A_NggakSehat = () => {
  const at = useAt();
  return (
    <Guncang dari={at(147.3)} kuat={10}>
      <Gelap>
        <Tokoh nama="juragan_tunjuk_marah" x={360} kaki={1260} tinggi={620} kedip />
        <Gelembung teks="Persaingan nggak sehat!" x={420} y={360} lebar={540} ekor="kiri" teriak />
      </Gelap>
    </Guncang>
  );
};

// 33 — Lah, Bang… update software vs update status
export const A_LahBang = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const kartu = (dari: number, judul: string, isi: string, sub: string, warna: string, y: number) => (
    <Muncul dari={dari} style={{ left: AMAN.kiri, top: y }}>
      <div style={{ width: 850, boxSizing: "border-box", padding: "22px 28px", borderRadius: 26, background: "linear-gradient(160deg, rgba(36,49,84,.95), rgba(16,23,42,.95))", border: `3px solid ${warna}` }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: warna, textTransform: "uppercase" }}>{judul}</div>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 48, color: W.putih, marginTop: 6 }}>{isi}</div>
        <div style={{ fontFamily: DATA, fontSize: 28, color: W.abu, marginTop: 4 }}>{sub}</div>
      </div>
    </Muncul>
  );
  const awal = f < at(151.3);
  return (
    <Gelap>
      {awal ? (
        <KataBesar dari={at(150.05)} teks="Lah, Bang…" y={520} ukuran={180} warna={W.kuning} />
      ) : (
        <>
          {kartu(at(151.5), "Kompetitor", "Update software ✓", "Versi baru · laporan otomatis", W.kuning, 300)}
          {kartu(at(154.0), "Bisnis lo", "Update status chat", "“Ready stok, gan! 🙏”", W.magenta, 560)}
          <Tokoh nama="juragan_hp_senyum" x={540} kaki={1260} tinggi={360} kedip masuk={at(154.0)} />
        </>
      )}
    </Gelap>
  );
};

// 34 — Oh, jadi ternyata selama ini…
export const A_Ternyata = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"_Oh, jadi_\n_ternyata_\n_selama ini…_"} dari={at(156.15)} y={420} ukuran={150} gaya="serif" rata="center" x={60} lebar={960} tinggiBaris={1.05} aksen={W.putih} />
    </Gelap>
  );
};

// 35 — bisnis nggak selalu mati karena produk jelek / pelayanan buruk
export const A_Mati = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Bisnis mati karena:" dari={at(159.4)} y={240} ukuran={92} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 400, display: "flex", flexDirection: "column", gap: 24 }}>
        <Muncul dari={at(161.3)} style={{ position: "relative" }}><Chip teks="Produk jelek?" ukuran={56} /></Muncul>
        <Muncul dari={at(162.4)} style={{ position: "relative" }}><Chip teks="Pelayanan buruk?" ukuran={56} /></Muncul>
      </div>
      <Stempel dari={at(160.0)} teks="Nggak selalu" x={600} y={860} warna={W.kuning} ukuran={90} />
    </Gelap>
  );
};

// 36 — dunia menemukan cara yang lebih baik untuk masalah yang sama
export const A_CaraBaru = () => {
  const at = useAt();
  const tahap: [number, string, string][] = [[165.6, "1800-an", "Ketuk jendela"], [166.9, "1900-an", "Jam weker"], [168.3, "Sekarang", "Alarm HP"]];
  return (
    <Gelap>
      <Kinetik teks="_Kadang,_" dari={at(163.75)} y={240} ukuran={84} gaya="serif" aksen={W.putih} />
      <Muncul dari={at(164.9)} style={{ left: AMAN.kiri, top: 360 }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 34, letterSpacing: 2, color: W.malam, background: W.kuning, borderRadius: 999, padding: "8px 24px" }}>MASALAH SAMA: BANGUN PAGI</div>
      </Muncul>
      <div style={{ position: "absolute", left: AMAN.kiri + 30, top: 470, width: 6, height: 640, background: "rgba(148,163,184,.3)", borderRadius: 3 }} />
      {tahap.map(([t, th, s], i) => (
        <Muncul key={i} dari={at(t)} style={{ left: AMAN.kiri, top: 500 + i * 210 }} dariBawah={30}>
          <div style={{ display: "flex", alignItems: "center", gap: 30 }}>
            <div style={{ width: 66, height: 66, borderRadius: 40, background: i === 2 ? W.kuning : W.malam, border: `5px solid ${W.kuning}` }} />
            <div>
              <div style={{ fontFamily: DATA, fontWeight: 600, fontSize: 28, letterSpacing: 3, color: W.abu, textTransform: "uppercase" }}>{th}</div>
              <div style={{ fontFamily: DISPLAY, fontSize: 84, color: i === 2 ? W.kuning : W.putih, textTransform: "uppercase", lineHeight: 1 }}>{s}</div>
            </div>
          </div>
        </Muncul>
      ))}
      <Benda nama="jam_weker" x={830} y={790} lebar={240} masuk={at(166.9)} />
    </Gelap>
  );
};

// 37 — pengalaman puluhan tahun ≠ kebal perubahan
export const A_Kebal = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Pengalaman ≠\n*kebal perubahan.*"} dari={at(169.8)} y={250} ukuran={100} />
      <Panel dari={at(170.6)} x={AMAN.kiri - 24} y={520} lebar={898} tinggi={300} />
      <Bilah dari={at(170.7)} x={AMAN.kiri} y={550} lebar={850} label="Pengalaman" nilai={100} teks={() => "30 thn"} />
      <Bilah dari={at(172.4)} x={AMAN.kiri} y={680} lebar={850} label="Kebal perubahan" nilai={4} warna={W.magenta} teks={() => "nggak otomatis"} />
      <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1260} tinggi={340} kedip masuk={at(172.5)} />
      <LabelSimulasi x={AMAN.kiri} y={1200} teks="ILUSTRASI" />
    </Gelap>
  );
};

// 38 — pasar nggak peduli senior/junior. Pasar bukan grup alumni.
export const A_Pasar = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      {f < at(177.8) ? (
        <>
          <Kinetik teks="Pasar nggak peduli:" dari={at(175.2)} y={260} ukuran={92} />
          <div style={{ position: "absolute", left: AMAN.kiri, top: 420, display: "flex", gap: 22 }}>
            <Muncul dari={at(176.2)} style={{ position: "relative" }}><Chip teks="Senior" coret={f > at(176.6)} ukuran={60} /></Muncul>
            <Muncul dari={at(177.0)} style={{ position: "relative" }}><Chip teks="Junior" coret={f > at(177.3)} ukuran={60} /></Muncul>
          </div>
        </>
      ) : (
        <KataBesar dari={at(177.9)} teks={"Pasar bukan\ngrup alumni."} y={360} ukuran={140} warna={W.kuning} />
      )}
    </Gelap>
  );
};

// 39 — pelanggan memilih yang paling menguntungkan
export const A_Pilih = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks={"Pelanggan pilih yang\n*paling menguntungkan.*"} dari={at(180.0)} y={250} ukuran={80} />
      <Donat dari={at(181.0)} x={540} y={760} r={210} nilai={72} label="beralih" durasi={40} />
      <LabelSimulasi x={AMAN.kiri} y={1200} teks="ANGKA SIMULASI" />
    </Gelap>
  );
};

// 40 — tanya diri sendiri
export const A_Tanya = () => {
  const at = useAt();
  return (
    <Gelap>
      <Kinetik teks="Sebelum nyalahin kompetitor…" dari={at(184.4)} y={240} ukuran={60} lebar={920} />
      <Kinetik teks="tanya _diri sendiri._" dari={at(187.8)} y={330} ukuran={110} lebar={920} />
      <Tokoh nama="juragan_bingung_sedih" x={540} kaki={1260} tinggi={620} kedip />
    </Gelap>
  );
};

// 41 — berkembang atau cuma bertahan?
export const A_DuaJalan = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Kinetik teks={f < at(191.2) ? "Masih *berkembang?*" : "Atau cuma _bertahan?_"} key={f < at(191.2) ? "a" : "b"} dari={f < at(191.2) ? at(189.5) : at(191.3)} y={250} ukuran={100} />
      <GrafikGaris dari={at(189.5)} durasi={at(194.0) - at(189.5)} x={AMAN.kiri + 20} y={600} lebar={810} tinggi={440} max={110}
        judul="Dua kemungkinan"
        seri={[
          { nilai: [30, 34, 40, 48, 58, 70, 84, 98], warna: W.kuning, label: "Berkembang" },
          { nilai: [30, 31, 30, 31, 30, 30, 29, 28], warna: W.abu, label: "Cuma bertahan", isi: false, putus: true },
        ]} sumbuX={["Tahun 1", "", "Tahun 8"]} />
      <LabelSimulasi x={AMAN.kiri} y={1200} teks="ILUSTRASI" />
    </Gelap>
  );
};

// 42 — sibuk membangunkan orang lain
export const A_Bangunin = () => {
  const at = useAt();
  return (
    <Sejarah kuat={0.25}>
      <Latar nama="jalan_inggris" skala={1.06} zoom={0.06} gelap={0.2}>
        <Kabut />
        <Tudung sampai={45} />
        <Kinetik teks={"Jangan sibuk\n*bangunin orang lain…*"} dari={at(195.4)} y={260} ukuran={96} />
        <Tokoh nama="knocker_galah_senyum" x={430} kaki={1270} tinggi={580} kedip />
      </Latar>
    </Sejarah>
  );
};

// 43 — bisnis lo sendiri masih ketiduran
export const A_Ketiduran = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const z = (i: number) => (f - at(199.0) - i * 10) / 40;
  return (
    <Latar nama="kamar_tidur" skala={1.12} zoom={0.06} asal="60% 50%" gelap={0.2}>
      <Debu x={700} y={150} lebar={380} tinggi={700} n={16} warna="200,215,255" />
      <Tudung sampai={40} />
      <Muncul dari={at(198.6)} style={{ left: 440, top: 610 }}>
        <div style={{ fontFamily: DATA, fontWeight: 700, fontSize: 40, color: W.malam, background: W.kuning, borderRadius: 999, padding: "8px 26px" }}>BISNIS LO ↓</div>
      </Muncul>
      {[0, 1, 2].map((i) => {
        const t = z(i) % 1.5;
        if (z(i) < 0 || t > 1) return null;
        return <div key={i} style={{ position: "absolute", left: 760 + t * 80 + i * 20, top: 620 - t * 160, fontFamily: DISPLAY, fontSize: 70 + i * 16, color: W.putih, opacity: 1 - t }}>Z</div>;
      })}
      <KataBesar dari={at(199.6)} teks={"Masih\nketiduran."} y={250} ukuran={140} warna={W.magenta} />
    </Latar>
  );
};

// 44 — bisnis adaptif, terukur, nggak ketinggalan zaman (layar tiruan DATA CONTOH)
export const A_Adaptif = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const sorot = f >= at(206.8) ? 2 : f >= at(205.7) ? 1 : f >= at(203.4) ? 0 : -1;
  const label: [number, string][] = [[203.4, "Adaptif"], [205.7, "Terukur"], [206.8, "Nggak ketinggalan"]];
  return (
    <Gelap>
      <Kinetik teks="Terus, _gimana caranya?_" dari={at(201.6)} y={240} ukuran={76} lebar={940} />
      <div style={{ position: "absolute", left: AMAN.kiri, top: 430, display: "flex", flexDirection: "column", gap: 18 }}>
        {label.map(([t, s], i) => (
          <Muncul key={i} dari={at(t)} style={{ position: "relative" }}><Chip teks={s} tanda="ya" ukuran={34} /></Muncul>
        ))}
      </div>
      <div style={{ position: "absolute", left: 505, top: 420, width: 500, height: 1025, transform: "scale(0.82)", transformOrigin: "0 0" }}>
        <LayarPrasara x={0} y={0} lebar={500} masuk={[at(202.0), at(202.4), at(202.8)]} sorot={sorot} />
      </div>
    </Gelap>
  );
};

// 45 — Penasaran?
export const A_Penasaran = () => {
  const at = useAt();
  const f = useCurrentFrame();
  return (
    <Gelap>
      <Benda nama="jam_weker" x={540} y={760} lebar={480} putar={f > at(208.8) ? Math.sin(f * 1.6) * 3 : 0} />
      <Muncul dari={at(208.75)} style={{ left: 0, right: 0, top: 1060 }} skala>
        <div style={{ textAlign: "center", fontFamily: DISPLAY, fontSize: 130, color: W.kuning, textTransform: "uppercase" }}>Penasaran?</div>
      </Muncul>
    </Gelap>
  );
};

// 46 — penutup hitam: Komen satu kata PRASARA
export const A_Penutup = () => {
  const at = useAt();
  const f = useCurrentFrame();
  const o = interpolate(f, [at(211.4), at(211.8)], [0, 1], klem);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Kinetik teks="Komen satu kata:" dari={at(209.95)} y={760} ukuran={60} gaya="data" rata="center" x={40} lebar={1000} warna={W.abu} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 860, textAlign: "center", fontFamily: DISPLAY, fontSize: 200, color: "#22C55E", letterSpacing: 4, opacity: o, transform: `scale(${0.9 + 0.1 * o})` }}>PRASARA</div>
    </AbsoluteFill>
  );
};
