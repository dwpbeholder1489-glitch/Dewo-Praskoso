import { Bagian, Bentuk } from "./Orang";

/* ---------- CALON PENGUSAHA: jas kebesaran, dasi panjang, percaya diri tidak masuk akal ---------- */
const RambutJuna: Bagian = ({ goyang, lihat }) => (
  <g transform={`translate(${lihat * 4} 0)`}>
    <path d="M-88 -2C-104 -70 -70 -116 -8 -118C58 -122 104 -76 88 -2C84 -24 78 -38 66 -46C40 -30 -18 -34 -46 -62C-58 -40 -80 -30 -88 -2Z" fill="#2A1C30" />
    <path d="M-50 -66C-34 -44 30 -34 68 -48C84 -74 70 -104 40 -112C6 -122 -44 -104 -50 -66Z" fill="#3D2A45" />
    <path d="M-34 -78Q-8 -58 44 -62M-22 -94Q8 -80 52 -82" stroke="#6B4F74" strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* jambul per: ikut memantul */}
    <path d="M-10 -112C-22 -136 -4 -142 0 -128S16 -150 24 -132" stroke="#2A1C30" strokeWidth={9} fill="none" strokeLinecap="round" transform={`rotate(${goyang * 2.4} 0 -110)`} />
  </g>
);
export const JUNA: Bentuk = {
  nama: "Juna",
  kulit: "#E9AE82", teduh: "#CC8B62", baju: "#3A4FA3", bajuT: "#283875", bajuK: "#5870CB",
  celana: "#2F3F86", celanaT: "#222E66", alas: "#3B2A3F",
  bahu: 80, pinggul: 52, torso: 152, kaki: 122, perut: 4, rx: 86, ry: 94, tebal: 36,
  lengan: "panjang", bawah: "celana", alis: "#2A1C30", tebalAlis: 14,
  Depan: RambutJuna,
  Baju: ({ goyang }) => (
    <g>
      <path d="M-34 -166L0 -52L34 -166Z" fill="#FFFDF6" />
      <path d="M-36 -168L-62 -118L-34 -104L-4 -40L0 -58Z" fill="#5870CB" stroke="#283875" strokeWidth={3} strokeLinejoin="round" />
      <path d="M36 -168L62 -118L34 -104L4 -40L0 -58Z" fill="#4A61BB" stroke="#283875" strokeWidth={3} strokeLinejoin="round" />
      <path d="M2 -44V24" stroke="#283875" strokeWidth={4} />
      <circle cx={14} cy={-26} r={6} fill="#FFCF4D" /><circle cx={14} cy={0} r={6} fill="#FFCF4D" />
      <path d="M42 -88h30v8h-30z" fill="#283875" /><path d="M46 -88l6 -14l8 10l8 -8l2 12z" fill="#FFD9DE" />
      <g transform={`rotate(${goyang * 1.6} 0 -146)`}>
        <path d="M-11 -152H11L8 -132H-8Z" fill="#C22F3D" />
        <path d="M-8 -132H8L17 -44L0 -22L-17 -44Z" fill="#EF4B55" />
        <path d="M-12 -104L12 -118M-14 -78L15 -94M-16 -52L16 -70" stroke="#FFD0B8" strokeWidth={6} />
      </g>
    </g>
  ),
};
/* ---------- PELANGGAN: ikut ke mana pun yang gratis ---------- */
export const IBU: Bentuk = {
  nama: "Ibu",
  kulit: "#F0BD95", teduh: "#D99A72", baju: "#F2B63D", bajuT: "#D4932A", bajuK: "#FFD06B",
  celana: "#8A5A73", celanaT: "#6C4259", alas: "#6C4259",
  bahu: 62, pinggul: 58, torso: 146, kaki: 120, perut: 10, rx: 82, ry: 84,
  lengan: "panjang", bawah: "rok", alis: "#5A3A33", tebalAlis: 7,
  Belakang: ({ goyang }) => <path d={`M-98 0C-104 -76 -60 -112 0 -112S104 -76 98 0C100 50 92 90 78 116H-78C-92 90 -100 50 -98 0Z`} fill="#C95B7B" transform={`skewX(${goyang * 0.2})`} />,
  Leher: ({ goyang }) => (
    <g transform={`skewX(${goyang * 0.4})`}>
      <path d="M-74 -152Q0 -176 74 -152Q96 -100 66 -84Q20 -52 0 -58Q-24 -52 -66 -84Q-96 -100 -74 -152Z" fill="#E0708F" />
      <path d="M-40 -130Q0 -96 44 -130M-52 -108Q-6 -76 56 -106" stroke="#C95B7B" strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  ),
  Depan: ({ lihat }) => (
    <g transform={`translate(${lihat * 4} 0)`}>
      <path fillRule="evenodd" d="M0 -112C64 -112 104 -74 98 2C98 62 60 104 0 106C-60 104 -98 62 -98 2C-104 -74 -64 -112 0 -112ZM0 -58C-46 -58 -70 -30 -69 8C-68 52 -38 80 0 80C38 80 68 52 69 8C70 -30 46 -58 0 -58Z" fill="#E0708F" />
      <path d="M-74 -56Q-44 -96 6 -97" stroke="#F6A3B8" strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M0 -58C46 -58 70 -30 69 8" stroke="#C95B7B" strokeWidth={5} fill="none" />
    </g>
  ),
  Baju: () => (
    <g fill="#FFE7A8">
      {[[-52, -40], [-18, -20], [22, -44], [54, -18], [-40, -4], [4, -62], [46, -66]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5.5} />
      ))}
    </g>
  ),
};
export const BOCAH: Bentuk = {
  nama: "Bocah",
  kulit: "#D9A077", teduh: "#BC7F58", baju: "#FFFDF6", bajuT: "#D8D4D2", bajuK: "#FFFFFF",
  celana: "#D8432F", celanaT: "#B03323", alas: "#2B2438",
  bahu: 48, pinggul: 42, torso: 104, kaki: 84, perut: 4, rx: 80, ry: 80, tebal: 26,
  lengan: "pendek", bawah: "pendek", alis: "#2B1F24", tebalAlis: 8,
  Depan: ({ goyang, lihat }) => (
    <g transform={`translate(${lihat * 4} 0) skewX(${goyang * 0.4})`}>
      <path d="M-82 4C-96 -66 -54 -100 0 -100S96 -66 82 4C80 -18 76 -28 70 -36Q42 -20 20 -40Q-4 -18 -28 -38Q-48 -20 -70 -34C-76 -26 -80 -14 -82 4Z" fill="#2B1F24" />
      <path d="M-8 -98q2 -26 20 -28M4 -98q8 -18 24 -14" stroke="#2B1F24" strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M-52 -70Q-32 -86 -6 -86" stroke="#59434B" strokeWidth={8} strokeLinecap="round" fill="none" />
    </g>
  ),
  Baju: () => (
    <g>
      <path d="M-24 -112L0 -84L24 -112Z" fill="#D9A077" />
      <path d="M-30 -112L-2 -80L-16 -70L-38 -100ZM30 -112L2 -80L16 -70L38 -100Z" fill="#fff" stroke="#D8D4D2" strokeWidth={3} />
      <path d="M0 -82L-9 -42L0 -28L9 -42Z" fill="#D8432F" />
      <rect x={16} y={-58} width={24} height={24} rx={4} fill="#F1EEEA" stroke="#D8D4D2" strokeWidth={3} />
    </g>
  ),
};
export const MAS: Bentuk = {
  nama: "Mas",
  kulit: "#D59C70", teduh: "#B87B52", baju: "#7D8FD6", bajuT: "#5C6CB2", bajuK: "#A0AFEA",
  celana: "#3E3A4C", celanaT: "#2B2838", alas: "#F4C95D",
  bahu: 66, pinggul: 50, torso: 160, kaki: 146, perut: 2, rx: 82, ry: 90,
  lengan: "panjang", bawah: "celana", alis: "#3B2320", tebalAlis: 9,
  Depan: ({ goyang, lihat }) => (
    <g transform={`translate(${lihat * 4} 0)`}>
      <path d="M-84 0C-96 -62 -70 -108 -10 -112C50 -116 96 -78 84 0C80 -26 72 -38 60 -46C20 -34 -20 -50 -34 -66C-44 -44 -70 -40 -84 0Z" fill="#5B332B" transform={`skewX(${goyang * 0.5})`} />
      <path d="M-46 -88Q-20 -102 14 -98" stroke="#8B5A4B" strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M-88 6C-104 -128 104 -128 88 6" stroke="#2F2B3D" strokeWidth={12} fill="none" />
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 88} 14)`}>
          <rect x={-15} y={-26} width={30} height={52} rx={14} fill="#2F2B3D" />
          <rect x={s > 0 ? 2 : -15} y={-20} width={13} height={40} rx={7} fill="#F4C95D" />
        </g>
      ))}
    </g>
  ),
  Baju: ({ goyang }) => (
    <g>
      <path d="M-44 -48H44L54 -6H-54Z" fill="#6C7DC6" />
      <g transform={`skewX(${goyang})`} stroke="#fff" strokeWidth={6} strokeLinecap="round">
        <path d="M-16 -140v40M16 -140v34" />
      </g>
    </g>
  ),
  Leher: () => <path d="M-60 -160Q0 -110 60 -160Q50 -182 0 -166Q-50 -182 -60 -160Z" fill="#6C7DC6" />,
};
export const KAKEK: Bentuk = {
  nama: "Kakek",
  kulit: "#C48F6C", teduh: "#A4704F", baju: "#B9C9A2", bajuT: "#93A67B", bajuK: "#D2DEBF",
  celana: "#6D6459", celanaT: "#534B42", alas: "#7A4B35",
  bahu: 54, pinggul: 46, torso: 142, kaki: 112, perut: 6, rx: 78, ry: 86, tebal: 28,
  lengan: "panjang", bawah: "celana", sandal: true, alis: "#EFEAE4", tebalAlis: 11,
  Depan: ({ lihat }) => (
    <g transform={`translate(${lihat * 4} 0)`}>
      <path d="M-72 -40L-66 -108Q0 -124 66 -108L72 -40Q0 -62 -72 -40Z" fill="#2E2A38" />
      <path d="M34 -114L66 -108L72 -40L44 -48Z" fill="#1E1B27" />
      <path d="M-66 -108Q0 -124 66 -108Q0 -98 -66 -108Z" fill="#4A4558" />
      <path d="M-78 -26q-6 20 2 40l10 -40zM78 -26q6 20 -2 40l-10 -40z" fill="#EFEAE4" />
    </g>
  ),
  Muka: () => (
    <g>
      <path d="M-26 62Q-34 92 0 116Q34 92 26 62Q0 78 -26 62Z" fill="#EFEAE4" />
      <path d="M-12 76Q-10 92 -2 102M10 76Q10 90 6 98" stroke="#CFC8BF" strokeWidth={4} strokeLinecap="round" fill="none" />
      <path d="M-22 -38Q0 -44 22 -38" stroke="#A4704F" strokeWidth={4} strokeLinecap="round" fill="none" />
    </g>
  ),
  Baju: () => (
    <g>
      <path d="M0 -140V20" stroke="#93A67B" strokeWidth={5} />
      {[-104, -72, -40].map((y) => (
        <circle key={y} cx={8} cy={y} r={5} fill="#FFF7E6" />
      ))}
      <path d="M-28 -146Q0 -122 28 -146" stroke="#FFF7E6" strokeWidth={9} fill="none" />
    </g>
  ),
};
/* ---------- PEMILIK WARUNG: sabar, jujur, handuk kecil di pundak ---------- */
export const PAK: Bentuk = {
  ...KAKEK, nama: "Pak Warung", kulit: "#C98B62", teduh: "#A86E4B", baju: "#2E9C8A", bajuT: "#1F7567", bajuK: "#4BBBA8", celana: "#5A4A6B", celanaT: "#43364F",
  bahu: 66, perut: 14, rx: 84, ry: 88, tebal: 32, lengan: "pendek", alis: "#2B2438", tebalAlis: 10,
  Depan: ({ lihat }) => <g transform={`translate(${lihat * 4} 0)`}><path d="M-80 -34L-74 -96Q0 -128 74 -96L80 -34Q0 -58 -80 -34Z" fill="#20202E" /><path d="M-72 -92Q0 -120 72 -92Q0 -100 -72 -92Z" fill="#41415A" /><path d="M-84 -32q-4 16 2 30l9 -28zM84 -32q4 16 -2 30l-9 -28z" fill="#6B6478" /></g>,
  Muka: () => <path d="M-34 34Q-16 20 0 30Q16 20 34 34Q18 44 0 38Q-18 44 -34 34Z" fill="#2B2438" />,
  Baju: () => <g><path d="M-30 -150Q0 -118 30 -150" stroke="#1F7567" strokeWidth={9} fill="none" /><path d="M34 -150Q58 -154 66 -136L74 -34L42 -28L36 -120Z" fill="#FFF4DC" /><path d="M42 -58L72 -62M43 -46L73 -50" stroke="#D81828" strokeWidth={6} /></g>,
};
