import { Img, useCurrentFrame } from "remotion";
import { BIRU, Bola, Contoh, Di, Gambar, HP, Judul, Kartu, Latar, Nama, penuh, TINTA, aset } from "./bahan";
import { ayun, Bunyi, Gerak, halus, ip, jalur, Kata, masuk, pantul } from "./gerak";

const PENUH = 4600; // diameter titik saat menutup seluruh layar

/* 1 · Pertanyaan lewat chat (120 frame) */
export const Pertanyaan: React.FC = () => {
  const f = useCurrentFrame();
  const k = (di: number, t: string, warna = "#fff") => (
    <Kata f={f} di={di} warna={warna}>
      {t}
    </Kata>
  );
  const balon = pantul(f, 6, 14);
  const balas = pantul(f, 75, 12);
  const b = jalur(f, [
    [0, 540, 960, 90],
    [8, 120, 640, 60, 120],
    [20, 660, 655, 60, 90],
    [32, 690, 775, 60, 80],
    [46, 850, 895, 60, 80],
    [60, 650, 1010, 60, 80],
    [66, 650, 1010, 60],
    [80, 882, 1406, 52, 260],
    [90, 882, 1300, 118],
    [96, 882, 1300, 112],
    [108, 882, 1318, 100],
    [120, 540, 960, PENUH],
  ]);
  const zoom = ip(f, 0, 64, 1.22, 1) * ip(f, 72, 108, 1, 1.05);
  return (
    <Latar bg="radial-gradient(900px 700px at 88% 72%, #16267a 0%, #0a0e26 52%, #06070b 100%)">
      <Gerak ox={300} oy={760} t={`scale(${zoom}) rotate(${ip(f, 0, 60, -2.5, 0)}deg) translateY(${ip(f, 68, 88, 0, -70)}px)`}>
        <Di x={0} y={430} w={1080} s={{ textAlign: "center", fontSize: 34, color: "#7d8496", fontWeight: 500, opacity: ip(f, 10, 20, 0, 1) }}>
          Hari ini
        </Di>
        <Gerak ox={90} oy={1080} t={`scale(${balon}) rotate(${(1 - balon) * -14 + ayun(f, 0.5, 90)}deg)`}>
          <Di
            x={76}
            y={520}
            w={900}
            s={{
              background: "linear-gradient(160deg,#2b2f3b,#1b1e27)",
              borderRadius: "70px 70px 70px 18px",
              padding: "62px 64px 70px",
              fontSize: 119,
              lineHeight: 1,
              fontWeight: 600,
              letterSpacing: "-0.045em",
              color: "#fff",
              transform: `perspective(1800px) rotateY(${11 + ayun(f, 3, 120)}deg) rotateX(5deg) rotate(-2.5deg)`,
              boxShadow: "inset 0 2px 0 rgba(255,255,255,.14), 0 60px 90px rgba(0,0,0,.55)",
            }}
          >
            {k(12, "Kamar ")}
            {k(17, "kos")}
            <br />
            {k(24, "mana ")}
            {k(29, "yang")}
            <br />
            {k(36, "sudah ", "#8fa5ff")}
            {k(41, "dibayar", "#8fa5ff")}
            <br />
            {k(50, "bulan ")}
            {k(56, "ini?")}
          </Di>
        </Gerak>
        <Gerak ox={950} oy={1510} t={`scale(${balas})`}>
          <Di
            x={600}
            y={1340}
            w={370}
            h={184}
            s={{ background: "linear-gradient(160deg,#4668ff,#2042ea)", borderRadius: "80px 80px 18px 80px", transform: "perspective(1800px) rotateY(-10deg) rotate(2deg)", boxShadow: "0 40px 90px rgba(40,79,255,.45)" }}
          >
            {[88, 185].map((l, i) => (
              <Di key={l} x={l - 24} y={68 - Math.max(0, Math.sin((f - 80 - i * 5) / 3.4)) * 22} w={48} h={48} s={{ borderRadius: 48, background: "#fff" }} />
            ))}
          </Di>
        </Gerak>
        <Bola x={b.x} y={b.y} d={b.d} pijar={0.9} s={{ border: f > 82 && f < 106 ? "5px solid rgba(255,255,255,.85)" : undefined }} />
      </Gerak>
      <Bunyi di={6} f="pop" />
      {[12, 24, 36, 50].map((d) => (
        <Bunyi key={d} di={d} f="tik" v={0.5} />
      ))}
      <Bunyi di={76} f="notif" v={0.35} />
      <Bunyi di={100} f="whoosh" />
    </Latar>
  );
};

/* 2 · Catatan menumpuk (90 frame) */
const Baris: React.FC<{ a: string; b: string; tanda: string; coret?: boolean }> = ({ a, b, tanda, coret }) => (
  <div style={{ display: "flex", height: 78, alignItems: "center", borderBottom: "3px solid #b9cdf3", fontSize: 58, letterSpacing: 0 }}>
    <span style={{ width: 120 }}>{a}</span>
    <span style={{ width: 84, color: tanda === "✓" ? "#157a43" : "#d6293e", fontSize: 72 }}>{tanda}</span>
    <span style={{ textDecoration: coret ? "line-through" : undefined }}>{b}</span>
  </div>
);
export const Catatan: React.FC = () => {
  const f = useCurrentFrame();
  /** Benda dibanting ke meja di frame `di`, lalu semuanya jatuh di akhir adegan. */
  const banting = (di: number, x: number, y: number, putar: number, tunda: number, isi: React.ReactNode) => {
    const p = pantul(f, di, 15);
    const jatuh = ip(f, 78 + tunda * 2, 94 + tunda * 2, 0, 1, masuk);
    return (
      <Gerak ox={x} oy={y} o={ip(f, di, di + 3, 0, 1)} t={`translateY(${jatuh * 1500}px) rotate(${(1 - p) * putar + jatuh * putar * 1.6}deg) scale(${1 + (1 - p) * 0.9})`}>
        {isi}
      </Gerak>
    );
  };
  const guncang = [8, 30, 60].reduce((n, d) => n + (f >= d && f < d + 9 ? Math.sin((f - d) * 2.4) * (9 - (f - d)) * 1.5 : 0), 0);
  const b = jalur(f, [
    [0, 540, 960, 3000],
    [11, 858, 925, 78],
    [22, 858, 925, 78],
    [32, 985, 1005, 78, 120],
    [44, 985, 1215, 78, 60],
    [50, 985, 1215, 78],
    [62, 330, 1440, 78, 260],
    [76, 330, 1440, 78],
    [90, 540, 2100, 90, 330],
  ]);
  const tutup = ip(f, 80, 94, 0, 1, masuk);
  return (
    <Latar bg="linear-gradient(180deg,#f7f7f5,#dfe3ec)">
      <Gerak ox={540} oy={900} t={`translateY(${guncang}px) rotate(${ip(f, 0, 14, 0, -1.5) + ip(f, 28, 36, 0, 3) - ip(f, 58, 66, 0, 2.5)}deg) scale(${ip(f, 0, 76, 1, 1.05)})`}>
        <Gerak ox={540} oy={480} t={`translateY(${tutup * -900}px)`}>
          <Judul y={236} ukuran={164}>
            <Kata f={f} di={6}>{"Cek "}</Kata>
            <Kata f={f} di={9}>buku.</Kata>
            <br />
            <Kata f={f} di={28}>{"Cek "}</Kata>
            <Kata f={f} di={31}>chat.</Kata>
            <br />
            <Kata f={f} di={57} warna={BIRU}>{"Cek "}</Kata>
            <Kata f={f} di={60} warna={BIRU}>lagi.</Kata>
          </Judul>
        </Gerak>
        {banting(6, 370, 1150, -26, 0, (
          <Di x={56} y={810} w={640} h={690} s={{ background: "#fffdf4", borderRadius: 14, transform: "rotate(-8deg)", boxShadow: "0 40px 70px rgba(20,30,60,.25)", fontFamily: "Caveat", padding: "44px 46px 0 84px", color: "#1c2f6b" }}>
            <Di x={62} y={0} w={3} h={690} s={{ background: "#f0a3ad" }} />
            {[90, 330, 570].map((t) => (
              <Di key={t} x={18} y={t} w={28} h={28} s={{ borderRadius: 28, background: "#d3d9e6", boxShadow: "inset 0 4px 5px rgba(0,0,0,.25)" }} />
            ))}
            <div style={{ fontSize: 74, lineHeight: 1, marginBottom: 12, letterSpacing: 0 }}>Uang kos Desember</div>
            <Baris a="A01" b="Rina" tanda="✓" />
            <Baris a="A02" b="Budi" tanda="?" />
            <Baris a="A03" b="Siti" tanda="?" />
            <Baris a="A05" b="Dimas" tanda="½" />
            <Baris a="A06" b="Ayu" tanda="✓" coret />
          </Di>
        ))}
        {banting(28, 760, 1080, 22, 1, (
          <Di x={500} y={1010} w={520} s={{ background: "#fff", borderRadius: "44px 44px 44px 12px", padding: "34px 40px", fontSize: 50, lineHeight: 1.12, fontWeight: 500, transform: "rotate(5deg)", boxShadow: "0 36px 60px rgba(20,30,60,.28)" }}>
            Kak, aku sudah transfer ya
          </Di>
        ))}
        {banting(40, 760, 1280, -20, 2, (
          <Di x={560} y={1212} w={410} s={{ background: BIRU, color: "#fff", borderRadius: "44px 44px 12px 44px", padding: "32px 40px", fontSize: 50, lineHeight: 1.12, fontWeight: 500, transform: "rotate(-3deg)", boxShadow: "0 36px 60px rgba(20,30,60,.3)" }}>
            Yang tanggal berapa?
          </Di>
        ))}
        {banting(58, 630, 1480, 24, 3, (
          <Di x={330} y={1400} w={600} s={{ background: "#fff", padding: "26px 34px", fontSize: 38, fontWeight: 500, transform: "rotate(3deg)", boxShadow: "0 30px 60px rgba(20,30,60,.3)", borderTop: `10px solid ${TINTA}` }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span>Transfer masuk</span>
              <b>Rp 700.000</b>
            </div>
            <div style={{ color: "#d6293e", marginTop: 8 }}>Tanpa nama pengirim</div>
          </Di>
        ))}
      </Gerak>
      {f > 12 && f < 78 ? <Contoh y={1630} /> : null}
      <Bola x={b.x} y={b.y} d={b.d} />
      {[6, 28, 58].map((d) => (
        <Bunyi key={d} di={d} f="kardus" v={0.6} />
      ))}
      <Bunyi di={40} f="pop" />
      <Bunyi di={76} f="whoosh" />
    </Latar>
  );
};

/* 3 · Perkenalan (150 frame) */
export const Halo: React.FC = () => {
  const f = useCurrentFrame();
  const d = pantul(f, 2, 12);
  const wajah = ip(f, 28, 50, 0, 1);
  // Titik jatuh, mengorbit D satu putaran, lalu mendarat sebagai tanda titik.
  const sudut = ip(f, 12, 62, Math.PI * 0.5, Math.PI * 2.62, (t) => t);
  const miring = (-24 * Math.PI) / 180;
  const ox = Math.cos(sudut) * 560;
  const oy = Math.sin(sudut) * 230;
  const orbit = { x: 540 + ox * Math.cos(miring) - oy * Math.sin(miring), y: 640 + ox * Math.sin(miring) + oy * Math.cos(miring) };
  const mendarat = jalur(f, [
    [62, orbit.x, orbit.y, 84],
    [77, 966, 1472, 50, 260],
  ]);
  const b =
    f < 5 ? { x: 540, y: ip(f, 0, 5, 120, 640, masuk), d: 96 } : f < 14 ? { x: ip(f, 5, 14, 540, orbit.x), y: ip(f, 5, 14, 640, orbit.y), d: 90 } : f < 62 ? { ...orbit, d: 74 + Math.sin(sudut) * 20 } : mendarat;
  const belakang = f >= 14 && f < 62 && Math.sin(sudut) < 0;
  const bola = <Bola x={b.x} y={b.y} d={b.d} s={f >= 77 && f < 84 ? { transform: `scale(${ip(f, 77, 84, 1.45, 1)},${ip(f, 77, 84, 0.6, 1)})` } : undefined} />;
  const dekat = ip(f, 96, 112, 0, 1);
  const pergi = ip(f, 92, 104, 0, 1, masuk); // judul turun sebelum kamera mendekat
  const tembus = ip(f, 122, 150, 0, 1, masuk);
  return (
    <Latar bg="radial-gradient(800px 800px at 52% 40%, #ffffff 0%, #eef0f6 55%, #dcdfe8 100%)">
      <Gerak ox={575} oy={600} t={`scale(${(ip(f, 0, 70, 1.12, 1) + dekat * 0.42) * (1 + tembus * 5)}) rotate(${dekat * -3}deg)`} blur={tembus * 14}>
        <svg viewBox="0 0 1080 1920" style={penuh}>
          <ellipse cx="540" cy="640" rx="560" ry="230" transform="rotate(-24 540 640)" fill="none" stroke="#8ea2ff" strokeWidth="3" pathLength={1} strokeDasharray={1} strokeDashoffset={ip(f, 12, 62, 1, 0, (t) => t)} />
        </svg>
        {belakang ? bola : null}
        <Gerak ox={540} oy={640} t={`perspective(1600px) scale(${d}) rotateY(${(1 - d) * -130 + ayun(f, 4, 110)}deg) rotate(${(1 - d) * 25}deg)`}>
          <Di x={352} y={330} w={466} h={715} s={{ overflow: "hidden", borderRadius: "40px 300px 300px 40px" }}>
            <Img src={aset("dewo.webp")} style={{ position: "absolute", width: 820, left: -190, top: 92 + (1 - wajah) * 640, filter: "grayscale(1) contrast(1.08)" }} />
          </Di>
          <Gambar f="01-Chrome-Dewo-D.webp" x={40} y={130} w={1000} s={{ filter: "drop-shadow(0 50px 50px rgba(20,30,70,.28))" }} />
        </Gerak>
        <Gambar f="03-Chrome-Star.webp" x={880} y={170} w={165} s={{ transform: `scale(${pantul(f, 45)}) rotate(${ip(f, 45, 80, -160, 0) + ayun(f, 8, 80)}deg)` }} />
        <Gerak ox={540} oy={1400} t={`translateY(${pergi * 800}px)`}>
        <Judul y={1150} ukuran={184}>
          <Kata f={f} di={38}>Halo,</Kata>
          <br />
          <Kata f={f} di={52}>{"saya "}</Kata>
          <Kata f={f} di={58}>Dewo</Kata>
        </Judul>
        {belakang ? null : bola}
        </Gerak>
      </Gerak>
      <Di x={0} y={0} w={1080} h={1920} s={{ background: "linear-gradient(165deg,#dfe9ff 0%,#9dbcff 48%,#4d7bf5 100%)", opacity: ip(f, 138, 149, 0, 1, (t) => t) }} />
      <Bunyi di={3} f="kardus" v={0.6} />
      <Bunyi di={95} f="whoosh" v={0.25} />
      <Bunyi di={12} f="whoosh" v={0.3} />
      <Bunyi di={45} f="koin" v={0.3} />
      <Bunyi di={77} f="pop" v={0.5} />
      <Bunyi di={122} f="whoosh" v={0.5} />
    </Latar>
  );
};

/* 4 · Kos Hunian (240 frame; contoh gerak selesai di frame ±110) */
export const Kos: React.FC = () => {
  const f = useCurrentFrame();
  const hp = pantul(f, -3, 16);
  const lahir = ip(f, -3, 8, 0, 1);
  const kamera = ip(f, 30, 40, 0, 1) - ip(f, 62, 74, 0, 1);
  const kamera2 = ip(f, 78, 92, 0, 1);
  /** Kartu lahir dari kotaknya di layar HP, lalu membesar ke posisinya. */
  const keluar = (di: number, dx: number, dy: number, ox: number, oy: number, isi: React.ReactNode) => {
    const p = pantul(f, di, 13);
    return (
      <Gerak ox={ox} oy={oy} o={ip(f, di, di + 3, 0, 1)} t={`translate(${(1 - p) * dx}px, ${(1 - p) * dy + ayun(f, 7, 70, di)}px) scale(${0.45 + p * 0.55}) rotate(${(1 - p) * 12}deg)`}>
        {isi}
      </Gerak>
    );
  };
  const b = jalur(f, [
    [0, 540, 640, 40],
    [16, 540, 760, 92],
    [30, 410, 1050, 92, 120],
    [40, 318, 1008, 92, 80],
    [60, 318, 1008, 92],
    [74, 760, 1040, 92, 170],
    [88, 890, 1310, 92, 60],
  ]);
  const ketuk = [30, 74].some((d) => f >= d && f < d + 5) ? 0.78 : 1;
  return (
    <Latar bg="linear-gradient(165deg,#dfe9ff 0%,#9dbcff 48%,#4d7bf5 100%)">
      <Gerak ox={540} oy={1000} o={lahir} t={`scale(${0.72 + lahir * 0.28 + kamera * 0.08 + kamera2 * 0.08}) translate(${kamera * 30}px, ${-kamera * 10 - kamera2 * 80}px)`}>
        <Nama>Kos Hunian</Nama>
        <Contoh />
        <Judul y={306} ukuran={128}>
          <Kata f={f} di={4}>{"Jadi "}</Kata>
          <Kata f={f} di={8}>{"saya "}</Kata>
          <Kata f={f} di={12}>bikin</Kata>
          <br />
          <Kata f={f} di={18}>aplikasinya.</Kata>
        </Judul>
        <Gerak ox={600} oy={1130} t={`translateY(${(1 - hp) * 1100}px) rotate(${(1 - hp) * 22 + ip(f, 30, 38, 0, -2, halus) + ip(f, 74, 82, 0, 3, halus)}deg)`}>
          <HP x={300} y={690} w={610} rasio={1.46} putar={`rotateX(14deg) rotateY(${-20 + (1 - hp) * -30 + ayun(f, 4, 120)}deg) rotate(5deg)`}>
            <Img src={aset("kos-kamar.webp")} style={penuh} />
          </HP>
        </Gerak>
        {keluar(32, 130, -10, 320, 1130, (
          <Kartu x={64} y={1010} w={520} putar="rotateY(12deg) rotate(-4deg)" s={{ border: "4px solid #27955a", background: "#e3f5ea" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 72, fontWeight: 700 }}>
              A01 <span style={{ fontSize: 60, color: "#157a43", display: "inline-block", transform: `scale(${pantul(f, 44, 9)})` }}>✓</span>
            </div>
            <div style={{ fontSize: 44, fontWeight: 500 }}>Rina Lestari</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#157a43", marginTop: 8 }}>Sudah dibayar</div>
          </Kartu>
        ))}
        {keluar(76, 80, -330, 690, 1420, (
          <Kartu x={420} y={1300} w={540} putar="rotateY(-10deg) rotate(3deg)">
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>A02</div>
            <div style={{ fontSize: 44, fontWeight: 500 }}>Budi Santoso</div>
            <div style={{ fontSize: 44, fontWeight: 700, color: "#c81e3a", marginTop: 8 }}>Tunggak Rp 750.000</div>
          </Kartu>
        ))}
        <Bola x={b.x} y={b.y} d={b.d} pijar={0.7} s={{ transform: `scale(${ketuk})` }} />
      </Gerak>
      <Bunyi di={30} f="tik" v={0.6} />
      <Bunyi di={32} f="pop" v={0.5} />
      <Bunyi di={44} f="koin" v={0.3} />
      <Bunyi di={74} f="tik" v={0.6} />
      <Bunyi di={76} f="bip" v={0.3} />
    </Latar>
  );
};
