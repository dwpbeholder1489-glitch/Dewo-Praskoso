/** Si Revisi, digambar ulang sebagai vektor dari episode 1–2 (karakter milik Dewo). Kanvas 600×900. */
const TUA = "#c0335f";
const MUDA = "#f07a9c";

const Bunga: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) scale(${r})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d="M0 0C-34 -22 -26 -72 0 -92C26 -72 34 -22 0 0Z" fill={i % 2 ? MUDA : TUA} transform={`rotate(${i * 72 - 6})`} />
    ))}
    <circle r="16" fill="#ffd45e" />
  </g>
);

/** Lengan/kaki bergaris: deret trapesium sepanjang kurva kuadratik. */
const Ruas: React.FC<{ a: number[]; b: number[]; c: number[]; tebal: number; n: number }> = ({ a, b, c, tebal, n }) => {
  const titik = (t: number) => [0, 1].map((k) => (1 - t) ** 2 * a[k] + 2 * t * (1 - t) * b[k] + t * t * c[k]);
  const sisi = (t: number, m: number) => {
    const [x, y] = titik(t);
    const dx = 2 * (1 - t) * (b[0] - a[0]) + 2 * t * (c[0] - b[0]);
    const dy = 2 * (1 - t) * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
    const p = Math.hypot(dx, dy);
    return [`${x - (dy / p) * m},${y + (dx / p) * m}`, `${x + (dy / p) * m},${y - (dx / p) * m}`];
  };
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const [p1, p2] = sisi(i / n, tebal * (i % 2 ? 0.92 : 1));
        const [q1, q2] = sisi((i + 1.04) / n, tebal * (i % 2 ? 1 : 0.92));
        return <polygon key={i} points={`${p1} ${p2} ${q2} ${q1}`} fill={i % 2 ? "#fbc0d0" : MUDA} stroke="#d95d82" strokeWidth="1.5" />;
      })}
    </>
  );
};

export const Revisi: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 600 900" style={{ position: "absolute", overflow: "visible", ...style }}>
    <ellipse cx="300" cy="882" rx="190" ry="20" fill="#4a0a25" opacity=".28" />
    <Ruas a={[238, 770]} b={[232, 815]} c={[240, 862]} tebal={27} n={6} />
    <Ruas a={[362, 770]} b={[368, 815]} c={[360, 862]} tebal={27} n={6} />
    <path d="M170 880C170 838 280 830 292 880Z" fill={TUA} />
    <path d="M308 880C320 830 430 838 430 880Z" fill={TUA} />
    <path d="M322 182C326 130 316 100 306 70" stroke="#6b9a5f" strokeWidth="13" fill="none" strokeLinecap="round" />
    <Bunga x={304} y={62} r={0.72} />
    {/* bagian dalam amplop */}
    <path d="M96 520L300 380L504 520V600H96Z" fill="#8f1f45" />
    {/* kertas */}
    <path d="M134 178L418 172L486 236L492 690L140 700Z" fill="#fffaf0" />
    <path d="M134 178L300 174.500L312 700L140 700Z" fill="#f4ecd6" />
    <path d="M418 172L486 236L424 246Z" fill={MUDA} />
    <path d="M166 640V206L390 202M456 280V600" fill="none" stroke="#c9a045" strokeWidth="6" />
    {/* wajah */}
    <path d="M206 366Q236 322 266 366M342 366Q372 322 402 366" stroke="#2c1a26" strokeWidth="13" fill="none" strokeLinecap="round" />
    <ellipse cx="184" cy="420" rx="32" ry="20" fill="#f7a9b8" />
    <ellipse cx="424" cy="420" rx="32" ry="20" fill="#f7a9b8" />
    <path d="M258 408H350C350 480 258 480 258 408Z" fill="#2c1a26" />
    <path d="M278 452Q304 432 330 452Q304 472 278 452Z" fill={MUDA} />
    {/* amplop */}
    <path d="M96 520L300 668L504 520V752Q504 776 480 776H120Q96 776 96 752Z" fill={TUA} />
    <path d="M96 520L300 668L104 768Q96 762 96 752Z" fill="#fff" opacity=".07" />
    <path d="M504 520L300 668L496 768Q504 762 504 752Z" fill="#000" opacity=".07" />
    <path d="M104 768L282 654Q300 644 318 654L496 768" fill="none" stroke="#8f1f45" strokeWidth="3" opacity=".5" />
    <circle cx="300" cy="664" r="41" fill="#c9a045" />
    <circle cx="300" cy="664" r="34" fill="#ffd45e" />
    <Bunga x={300} y={667} r={0.28} />
    {/* lengan kiri di pinggang, kanan melambai */}
    <Ruas a={[112, 528]} b={[10, 560]} c={[68, 668]} tebal={27} n={8} />
    <circle cx="74" cy="684" r="34" fill={TUA} stroke="#fff" strokeWidth="5" />
    <circle cx="84" cy="672" r="10" fill="#e4688c" />
    <Ruas a={[490, 545]} b={[640, 490]} c={[634, 342]} tebal={27} n={10} />
    <circle cx="634" cy="318" r="36" fill={TUA} stroke="#fff" strokeWidth="5" />
    <circle cx="645" cy="305" r="10" fill="#e4688c" />
  </svg>
);
