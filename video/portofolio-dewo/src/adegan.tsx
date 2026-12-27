import { Img } from "remotion";
import { BIRU, Bola, Contoh, Di, Gambar, HP, Judul, Kartu, Latar, Nama, penuh, TINTA, aset } from "./bahan";
import { Catatan, Halo, Kos, Pertanyaan } from "./awal";
import { Revisi } from "./Revisi";

/* 5 · PRASARA Business */
const Angka: React.FC<{ nama: string; nilai: string; ket: string }> = ({ nama, nilai, ket }) => (
  <>
    <div style={{ fontSize: 38, fontWeight: 600, color: "#4e665c" }}>{nama}</div>
    <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: "-0.055em", lineHeight: 1.1, whiteSpace: "nowrap" }}>{nilai}</div>
    <div style={{ fontSize: 36, fontWeight: 600, color: "#15803d" }}>{ket}</div>
  </>
);
const Prasara: React.FC = () => (
  <Latar bg="linear-gradient(165deg,#0c7a54 0%,#064e3b 55%,#03291f 100%)">
    <HP x={560} y={640} w={500} putar="rotateX(16deg) rotateY(-24deg) rotate(9deg)" s={{ opacity: 0.96 }}>
      <Img src={aset("analisis.webp")} style={penuh} />
    </HP>
    <HP x={20} y={760} w={470} putar="rotateX(16deg) rotateY(20deg) rotate(-9deg)">
      <Img src={aset("kas.webp")} style={penuh} />
    </HP>
    <Di x={0} y={560} w={1080} h={1360} s={{ background: "linear-gradient(180deg,rgba(4,52,39,0) 0%,rgba(4,52,39,.55) 40%,rgba(3,41,31,.96) 100%)" }} />
    <Nama warna="#fff" titik="#7ee2a8">
      PRASARA Business
    </Nama>
    <Judul y={306} ukuran={128} warna="#fff">
      Satu transaksi. <span style={{ color: "#7ee2a8" }}>Semua ikut.</span>
    </Judul>
    <svg viewBox="0 0 1080 1920" style={penuh}>
      {["M540 880C540 1010 260 960 250 1130", "M540 880C540 1060 820 1080 800 1230", "M540 880C500 1130 470 1240 390 1450"].map((d) => (
        <path key={d} d={d} fill="none" stroke="#7ee2a8" strokeWidth="10" strokeLinecap="round" />
      ))}
    </svg>
    <Kartu x={90} y={660} w={900} s={{ borderRadius: 48 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 54, fontWeight: 700, whiteSpace: "nowrap" }}>Mi Instan Goreng</div>
          <div style={{ fontSize: 40, color: "#4e665c", fontWeight: 500 }}>2 bungkus terjual</div>
        </div>
        <div style={{ fontSize: 62, fontWeight: 700, whiteSpace: "nowrap" }}>Rp 6.000</div>
      </div>
    </Kartu>
    <Bola x={540} y={878} d={88} pijar={0.9} />
    <Kartu x={64} y={1080} w={470} putar="rotateY(10deg) rotate(-3deg)">
      <Angka nama="Stok" nilai="−2" ket="sisa 3 dus 10 bungkus" />
    </Kartu>
    <Kartu x={530} y={1210} w={500} putar="rotateY(-10deg) rotate(3deg)">
      <Angka nama="Kas" nilai="+6.000" ket="saldo Rp 6.856.000" />
    </Kartu>
    <Kartu x={130} y={1420} w={560} putar="rotateY(8deg) rotate(-2deg)">
      <Angka nama="Pembukuan" nilai="Laba +1.000" ket="jurnal tercatat otomatis" />
    </Kartu>
    <Contoh warna="#d8f5e4" />
  </Latar>
);

/* 6 · Invitation Studio */
const Sampul: React.FC<{ f: string; x: number; y: number; w: number; putar: string; s?: React.CSSProperties }> = ({ f, x, y, w, putar, s }) => (
  <Img
    src={aset(`sampul/${f}.webp`)}
    style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 26, border: "8px solid #fffaf3", transform: `perspective(1500px) ${putar}`, boxShadow: "0 50px 80px rgba(110,45,30,.34)", ...s }}
  />
);
const Undangan: React.FC = () => (
  <Latar bg="linear-gradient(170deg,#fff0e4 0%,#fbd0b8 50%,#ee9f8c 100%)">
    <Nama titik="#c0335f">Invitation Studio</Nama>
    <Judul y={306} ukuran={126}>
      Undangan yang terasa{" "}
      <span style={{ fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, color: "#b32a57", letterSpacing: "-0.03em" }}>hidup.</span>
    </Judul>
    <Sampul f="segara-asih" x={-130} y={960} w={440} putar="rotateY(42deg) rotate(-6deg)" />
    <Sampul f="puri-rembulan" x={770} y={960} w={440} putar="rotateY(-42deg) rotate(6deg)" />
    <Sampul f="asmaradana" x={30} y={890} w={500} putar="rotateY(26deg) rotate(-4deg)" />
    <Sampul f="sekar-surya" x={550} y={890} w={500} putar="rotateY(-26deg) rotate(4deg)" />
    <Sampul f="kalangwan" x={215} y={810} w={650} putar="rotateX(4deg)" />
    <Gambar f="obj/bunga-00.webp" x={-70} y={1480} w={360} s={{ filter: "drop-shadow(0 26px 26px rgba(110,30,40,.3))", transform: "rotate(-14deg)" }} />
    <Gambar f="obj/bunga-08.webp" x={745} y={1540} w={300} s={{ filter: "drop-shadow(0 26px 26px rgba(110,30,40,.3))", transform: "rotate(18deg)" }} />
    <Gambar f="obj/kelopak-08.webp" x={800} y={650} w={190} />
    <Gambar f="obj/kelopak-24.webp" x={20} y={690} w={210} s={{ transform: "rotate(50deg)" }} />
    <Gambar f="obj/kelopak-16.webp" x={440} y={1660} w={200} s={{ transform: "rotate(80deg)" }} />
    <Bola x={840} y={812} d={76} />
  </Latar>
);

/* 7 · Si Revisi */
const Serial: React.FC = () => (
  <Latar bg="#f58fb0">
    <svg viewBox="0 0 1080 1920" style={penuh}>
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M540 1140L430 -900H650Z" fill="#f9adc5" transform={`rotate(${i * 30} 540 1140)`} />
      ))}
      <path d="M0 1500L1080 1450V1920H0Z" fill="#bd2f60" />
      <path d="M0 1500L1080 1450" stroke="#ffe9f0" strokeWidth="8" />
    </svg>
    <Nama titik="#fff">Si Revisi · 5 episode, 2 drama</Nama>
    <Judul y={306} ukuran={122}>
      Kertas pun punya{" "}
      <span style={{ fontFamily: "Playfair", fontStyle: "italic", fontWeight: 600, color: "#fff", letterSpacing: "-0.03em" }}>pendapat.</span>
    </Judul>
    <HP x={215} y={690} w={540} rasio={1.76} putar="rotateX(8deg) rotateY(-14deg) rotate(-5deg)">
      <svg viewBox="0 0 500 880" style={{ ...penuh, height: "100%", background: "#f6cf5b" }}>
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d="M250 480L190 -500H310Z" fill="#fbe08c" transform={`rotate(${i * 30 + 12} 250 480)`} />
        ))}
      </svg>
    </HP>
    <Revisi style={{ left: 296, top: 792, width: 610 }} />
    <Bola x={236} y={850} d={84} />
  </Latar>
);

/* 8 · Satu arah */
const Orbit: React.FC = () => {
  const kartu = [
    { f: "sampul/candrakirana.webp", sudut: 205, bg: "#f6c9b4" },
    { f: "kas.webp", sudut: 262, bg: "#0c7a54" },
    { f: "film/ep3.webp", sudut: 322, bg: "#f58fb0" },
    { f: "kos-kamar.webp", sudut: 30, bg: "#9dbcff" },
    { f: "film/drama1.webp", sudut: 88, bg: "#f58fb0" },
    { f: "analisis.webp", sudut: 148, bg: "#0c7a54" },
  ].map((k) => {
    const a = (k.sudut * Math.PI) / 180;
    const dalam = Math.sin(a); // -1 belakang, 1 depan
    return { ...k, x: 540 + Math.cos(a) * 400, y: 1060 + dalam * 390 - Math.cos(a) * 120, dalam };
  });
  const lukis = (depan: boolean) =>
    kartu
      .filter((k) => k.dalam > 0 === depan)
      .map((k) => {
        const w = 232 + k.dalam * 66;
        return (
          <Di
            key={k.f}
            x={k.x - w / 2}
            y={k.y - w * 0.8}
            w={w}
            h={w * 1.6}
            s={{
              borderRadius: 30,
              overflow: "hidden",
              border: `7px solid ${k.bg}`,
              filter: depan ? undefined : `blur(${-k.dalam * 3}px) brightness(.72)`,
              boxShadow: "0 40px 70px rgba(0,0,0,.55)",
              transform: `perspective(1400px) rotateY(${(k.x - 540) / -16}deg) rotate(${(k.x - 540) / 60}deg)`,
            }}
          >
            <Img src={aset(k.f)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
          </Di>
        );
      });
  const cincin = <ellipse cx="540" cy="1060" rx="430" ry="375" transform="rotate(-14 540 1060)" fill="none" stroke="#4d6dff" strokeWidth="3" />;
  return (
    <Latar bg="radial-gradient(760px 760px at 50% 56%, #1a2a86 0%, #0b0f28 55%, #06070b 100%)">
      <svg viewBox="0 0 1080 1920" style={penuh}>{cincin}</svg>
      {lukis(false)}
      <Gambar f="01-Chrome-Dewo-D.webp" x={210} y={740} w={640} s={{ filter: "drop-shadow(0 30px 50px rgba(0,0,0,.6)) brightness(1.12)" }} />
      {lukis(true)}
      <Judul y={236} ukuran={158} warna="#fff">
        Banyak AI.
        <br />
        Satu arah
      </Judul>
      <Bola x={772} y={510} d={44} pijar={0.9} />
      <Contoh warna="#fff" y={1700} />
    </Latar>
  );
};

/* 9 · Ajakan */
const Ajakan: React.FC = () => (
  <Latar bg="radial-gradient(900px 700px at 50% 100%, #c8d4ff 0%, #eef0f6 50%, #f7f7f5 100%)">
    <Gambar f="02-Chrome-Infinity.webp" x={230} y={130} w={620} s={{ filter: "drop-shadow(0 50px 50px rgba(20,30,70,.25))" }} />
    <Judul y={740} ukuran={192} s={{ textAlign: "center", whiteSpace: "nowrap" }} x={60}>
      Punya ide<span style={{ color: BIRU }}>?</span>
    </Judul>
    <Di x={84} y={1010} w={912} h={136} s={{ background: "#fff", borderRadius: 136, display: "flex", alignItems: "center", gap: 26, padding: "0 46px", fontSize: 54, fontWeight: 600, boxShadow: "0 30px 70px rgba(30,50,120,.18), inset 0 0 0 3px #e1e5ef" }}>
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke={TINTA} strokeWidth="2.4" strokeLinecap="round">
        <circle cx="10.500" cy="10.500" r="7" />
        <path d="M16 16l5 5" />
      </svg>
      dewo-prakoso.vercel.app
      <span style={{ width: 5, height: 62, background: BIRU, marginLeft: -16 }} />
    </Di>
    <Di x={210} y={1196} w={660} h={136} s={{ background: BIRU, color: "#fff", borderRadius: 136, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, fontWeight: 600, boxShadow: "0 34px 70px rgba(40,79,255,.42)" }}>
      Diskusi via WhatsApp
    </Di>
    <Bola x={846} y={1340} d={84} s={{ border: "6px solid #fff" }} />
    <Di x={0} y={1420} w={1080} s={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, fontSize: 60, fontWeight: 700 }}>
      <Img src={aset("tanda.svg")} style={{ width: 58 }} />
      dewo.
    </Di>
  </Latar>
);

export const ADEGAN: { id: string; detik: number; Isi: React.FC }[] = [
  { id: "1-pertanyaan", detik: 4, Isi: Pertanyaan },
  { id: "2-catatan", detik: 3, Isi: Catatan },
  { id: "3-halo", detik: 5, Isi: Halo },
  { id: "4-kos-hunian", detik: 8, Isi: Kos },
  { id: "5-prasara", detik: 10, Isi: Prasara },
  { id: "6-undangan", detik: 9, Isi: Undangan },
  { id: "7-si-revisi", detik: 7, Isi: Serial },
  { id: "8-satu-arah", detik: 6, Isi: Orbit },
  { id: "9-ajakan", detik: 8, Isi: Ajakan },
];
