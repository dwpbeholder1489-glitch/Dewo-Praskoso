import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export type PromoProps = {
  readonly logoText: string;
  readonly judul: string;
  readonly warnaLatar: string;
  readonly warnaAksen: string;
};

const FONT = "Inter, 'DejaVu Sans', sans-serif";

// Waktu (dalam frame, 30 fps): logo 0–2,5 dtk, lalu naik; judul mulai 3,3 dtk.
const LOGO_NAIK = 75;
const JUDUL_MULAI = 100;

export const PromoStory: React.FC<PromoProps> = ({
  logoText,
  judul,
  warnaLatar,
  warnaAksen,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  // Fade out lembut di 0,5 detik terakhir
  const akhir = interpolate(
    frame,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 40%, ${warnaLatar} 0%, #2A0A0A 75%)`,
        fontFamily: FONT,
      }}
    >
      <Kilau warna={warnaAksen} />
      <AbsoluteFill style={{ opacity: akhir }}>
        <Logo teks={logoText} warna={warnaAksen} />
        <Sequence from={JUDUL_MULAI} layout="none">
          <JudulMemantul teks={judul} warna={warnaAksen} />
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Titik-titik kilau yang berkelip pelan di latar. */
const Kilau: React.FC<{ warna: string }> = ({ warna }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {new Array(40).fill(0).map((_, i) => {
        const x = random(`x${i}`) * 1080;
        const y0 = random(`y${i}`) * 1920;
        const size = 4 + random(`s${i}`) * 8;
        const y = (y0 + frame * (0.6 + random(`v${i}`))) % 1960;
        const kedip =
          0.25 + 0.5 * Math.abs(Math.sin(frame / 18 + random(`p${i}`) * 6));
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y - 20,
              width: size,
              height: size,
              borderRadius: size,
              background: i % 3 === 0 ? warna : "#FFFFFF",
              opacity: kedip,
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};

/** Logo muncul (membesar + berputar sedikit), lalu naik ke atas. */
const Logo: React.FC<{ teks: string; warna: string }> = ({ teks, warna }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const muncul = spring({ frame, fps, config: { damping: 11, mass: 0.8 } });
  const naik = interpolate(frame, [LOGO_NAIK, LOGO_NAIK + 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const skala = muncul * interpolate(naik, [0, 1], [1, 0.62]);
  const y = interpolate(naik, [0, 1], [0, -520]);
  const putar = interpolate(muncul, [0, 1], [-25, 0]);
  const cincin = interpolate(frame, [6, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div
        style={{
          transform: `translateY(${y}px) scale(${skala}) rotate(${putar}deg)`,
          position: "relative",
          width: 420,
          height: 420,
        }}
      >
        {/* Gelombang cincin saat logo muncul */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            border: `6px solid ${warna}`,
            transform: `scale(${1 + cincin * 0.6})`,
            opacity: 1 - cincin,
          }}
        />
        {/* Logo sementara — ganti dengan gambar logo asli bila sudah ada */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: "50%",
            background: warna,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            boxShadow: "0 30px 80px rgba(0,0,0,0.45)",
          }}
        >
          <span
            style={{
              fontSize: 110,
              fontWeight: 900,
              color: "#3B0A0A",
              letterSpacing: 4,
            }}
          >
            {teks}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Judul jatuh dan memantul per kata, lalu terus memantul ringan. */
const JudulMemantul: React.FC<{ teks: string; warna: string }> = ({
  teks,
  warna,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const kata = teks.split(" ");

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: 10,
        paddingTop: 200,
      }}
    >
      {kata.map((k, i) => {
        // Urutan dari bawah ke atas agar kata yang jatuh tidak melintasi kata lain
        const mulai = (kata.length - 1 - i) * 10;
        // Jatuh seperti bola: memantul di lantai, tidak pernah lewat ke bawah
        const jatuh = interpolate(frame - mulai, [0, 30], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bounce,
        });
        // Pantulan terus-menerus setelah mendarat
        const t = Math.max(0, frame - (kata.length - 1) * 10 - 36);
        const lompat = -Math.abs(Math.sin((t / fps) * Math.PI * 1.2)) * 40;
        const y = interpolate(jatuh, [0, 1], [-240, 0]) + lompat;
        // Sedikit "squash" saat menyentuh lantai
        const tekan = interpolate(lompat, [-40, -6, 0], [1, 1, 0.93], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const tampak = interpolate(frame - mulai, [0, 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              opacity: tampak,
              transform: `translateY(${y}px) scale(${1 + (1 - tekan) * 0.6}, ${tekan})`,
              transformOrigin: "50% 100%",
              fontSize: i === kata.length - 1 ? 200 : 170,
              fontWeight: 900,
              lineHeight: 1.05,
              color: i === kata.length - 1 ? warna : "#FFFFFF",
              textShadow: "0 12px 0 rgba(0,0,0,0.25)",
              textTransform: "uppercase",
              letterSpacing: -2,
            }}
          >
            {k}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
