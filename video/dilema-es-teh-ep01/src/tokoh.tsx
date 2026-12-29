import { Bagian, Bentuk } from "./Orang";

/* ---------- KAMU: optimis, idenya selalu kelihatan bagus di awal ---------- */
const RambutKamu: Bagian = ({ goyang, lihat }) => (
  <g>
    <path
      transform={`translate(${lihat * 4} 0) skewX(${goyang * 0.6})`}
      d="M-88 -8C-100 -50 -90 -84 -68 -98C-74 -112 -72 -122 -66 -132C-58 -120 -48 -114 -38 -114C-38 -134 -26 -152 -4 -160C-10 -142 -4 -128 6 -120C18 -136 38 -144 60 -142C46 -130 44 -118 50 -108C64 -114 80 -112 92 -102C78 -100 76 -92 80 -82C92 -62 94 -36 88 -8L76 -40H-76Z"
      fill="#2C2130"
      stroke="#2C2130"
      strokeWidth={7}
      strokeLinejoin="round"
    />
    <path d="M-60 -94Q-34 -110 -10 -109M10 -108q16 1 26 8" stroke="#5B4660" strokeWidth={8} strokeLinecap="round" fill="none" />
    <path d="M-88 -8q-3 18 4 30l8 -34zM88 -8q3 18 -4 30l-8 -34z" fill="#2C2130" />
    {/* ikat kepala */}
    <g transform={`translate(86 -48) rotate(${8 + goyang * 2})`}>
      <path d="M0 0q28 -14 42 6q-20 14 -42 4z" fill="#C93A2C" />
      <path d="M0 2q22 10 24 34q-22 -6 -28 -28z" fill="#E4513D" />
    </g>
    <path d="M-90 -46Q0 -84 90 -46L90 -24Q0 -62 -90 -24Z" fill="#EE5B45" />
    <path d="M-90 -46Q0 -84 90 -46L90 -40Q0 -78 -90 -40Z" fill="#FF8A70" />
    <circle cx={84} cy={-38} r={11} fill="#C93A2C" />
  </g>
);
const CelemekKamu: Bagian = ({ goyang }) => (
  <g>
    <path d="M-44 -190L-34 -112M44 -190L34 -112" stroke="#C93A2C" strokeWidth={12} />
    <path d={`M-42 -116Q0 -106 42 -116L50 -74Q70 -60 72 30H-72Q-70 -60 -50 -74Z`} fill="#EE5B45" transform={`skewX(${goyang * 0.3})`} />
    <path d="M-42 -116Q0 -106 42 -116L43 -107Q0 -97 -43 -107Z" fill="#FF8A70" />
    <path d="M-30 -56H30V-26Q30 -14 18 -14H-18Q-30 -14 -30 -26Z" fill="#D4452F" />
    <path d="M-30 -56H30" stroke="#FFB59F" strokeWidth={4} strokeDasharray="7 5" />
  </g>
);
export const KAMU: Bentuk = {
  nama: "Kamu",
  kulit: "#EDB488", teduh: "#D4926A", baju: "#FFF3DF", bajuT: "#E8CFAF", bajuK: "#FFFBF0",
  celana: "#4B5A86", celanaT: "#37446C", alas: "#EE5B45",
  bahu: 64, pinggul: 52, torso: 158, kaki: 142, perut: 2, rx: 88, ry: 92,
  lengan: "pendek", bawah: "celana", alis: "#2C2130", tebalAlis: 9,
  Depan: RambutKamu, Baju: CelemekKamu,
  Bawahan: () => <path d="M-60 -8H60L66 58Q0 72 -66 58Z" fill="#EE5B45" />,
};

/* ---------- TETANGGA: diam, mengamati, lalu menghitung ---------- */
const RambutTetangga: Bagian = ({ goyang, lihat }) => (
  <g transform={`translate(${lihat * 4} 0) skewX(${goyang * 0.3})`}>
    {[[-88, -26, 24], [-82, -58, 28], [-58, -84, 30], [-26, -98, 31], [8, -102, 32], [42, -94, 31], [72, -70, 29], [88, -38, 25], [-40, -62, 26], [-6, -72, 28], [30, -68, 26], [58, -50, 20]].map(([x, y, r], i) => (
      <circle key={i} cx={x} cy={y} r={r} fill="#3A2A22" />
    ))}
    {[[-62, -90], [-28, -106], [8, -110], [44, -100]].map(([x, y], i) => (
      <path key={i} d={`M${x - 12} ${y + 4}q8 -15 22 -8`} stroke="#6E5140" strokeWidth={6} strokeLinecap="round" fill="none" />
    ))}
    {/* pensil di telinga */}
    <g transform="translate(96 -14) rotate(-24)">
      <rect x={-6} y={-52} width={13} height={64} fill="#FFC93F" />
      <rect x={2} y={-52} width={5} height={64} fill="#E3A21F" />
      <path d="M-6 -52L0.5 -72L7 -52Z" fill="#F6D9B0" />
      <path d="M-2 -64L0.5 -72L3 -64Z" fill="#2B2438" />
      <rect x={-6} y={8} width={13} height={11} rx={3} fill="#F08A8A" />
    </g>
  </g>
);
export const TETANGGA: Bentuk = {
  nama: "Tetangga",
  kulit: "#C98B61", teduh: "#A96C47", baju: "#2F9C95", bajuT: "#1F7672", bajuK: "#4DBBB0",
  celana: "#6A5246", celanaT: "#503C33", alas: "#1F5F66",
  bahu: 76, pinggul: 64, torso: 158, kaki: 112, perut: 30, rx: 98, ry: 88, rahang: 5, tebal: 36,
  lengan: "pendek", bawah: "celana", alis: "#3A2A22", tebalAlis: 13, rona: 0.2,
  Depan: RambutTetangga,
  Muka: ({ lihat }) => (
    <g fill="none">
      {[-1, 1].map((s) => (
        <g key={s}>
          <circle cx={s * 36} cy={9} r={27} fill="#fff" opacity={0.2} />
          <circle cx={s * 36} cy={9} r={27} stroke="#33405C" strokeWidth={6} />
          <path d={`M${s * 36 - 15} -2q4 -10 13 -11`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
          <path d={`M${s * 63} 4L${s * 92 - lihat * 15} -2`} stroke="#33405C" strokeWidth={6} />
        </g>
      ))}
      <path d="M-10 6Q0 0 10 6" stroke="#33405C" strokeWidth={6} />
    </g>
  ),
  Baju: ({ goyang }) => (
    <g>
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${s * 82} -170V20`} stroke="#8FD9CC" strokeWidth={6} opacity={0.65} />
          <path d={`M${s * 64} -170V20`} stroke="#8FD9CC" strokeWidth={6} opacity={0.65} />
        </g>
      ))}
      <path d="M-46 -190L-38 -104M46 -190L38 -104" stroke="#E7D3AE" strokeWidth={12} />
      <path d={`M-46 -108Q0 -98 46 -108Q88 -60 86 30H-86Q-88 -60 -46 -108Z`} fill="#FBEBCB" transform={`skewX(${goyang * 0.25})`} />
      <path d="M34 -104Q88 -60 86 30H58Q70 -46 34 -104Z" fill="#E7D3AE" />
      <path d="M-34 -52H26V-16Q26 -4 14 -4H-22Q-34 -4 -34 -16Z" fill="#F1DCB4" stroke="#D3B884" strokeWidth={4} />
    </g>
  ),
  Bawahan: () => <path d="M-78 -8H78L74 44Q0 60 -74 44Z" fill="#FBEBCB" />,
};

/* ---------- TUKANG ES BATU: pelan, sedikit bicara, selalu untung ---------- */
const TopiEs: Bagian = ({ goyang, lihat }) => (
  <g transform={`translate(${lihat * 4} ${-20}) rotate(${-4 + goyang * 0.4})`}>
    <path d="M-74 -44C-78 -104 -50 -122 0 -122C50 -122 78 -104 74 -44Z" fill="#8C7BB8" />
    <path d="M30 -118C62 -110 78 -92 74 -44H42C50 -76 46 -100 30 -118Z" fill="#6F5F9C" />
    <path d="M-76 -58Q0 -42 76 -58L75 -40Q0 -22 -75 -40Z" fill="#F4C95D" />
    <path d="M-112 -28Q-86 -52 -74 -46Q0 -28 74 -46Q86 -52 112 -28Q60 -10 0 -10T-112 -28Z" fill="#9D8CCB" />
    <path d="M-112 -28Q-60 -6 0 -6T112 -28Q60 -20 0 -20T-112 -28Z" fill="#5E4F8A" />
    <path d="M-52 -92Q-40 -110 -14 -111" stroke="#C7BAE6" strokeWidth={8} strokeLinecap="round" fill="none" />
  </g>
);
export const TUKANG_ES: Bentuk = {
  nama: "TukangEs",
  kulit: "#A96F4B", teduh: "#875236", baju: "#F6F4EE", bajuT: "#CFCFD6", bajuK: "#FFFFFF",
  celana: "#7461A6", celanaT: "#54447F", alas: "#3F7F6B",
  bahu: 58, pinggul: 46, torso: 172, kaki: 158, perut: 0, rx: 78, ry: 94, rahang: -3, tebal: 28,
  lengan: "buntung", bawah: "sarung", sandal: true, alis: "#D8D2CC", tebalAlis: 10, rona: 0.14,
  Depan: TopiEs,
  Belakang: () => <path d="M-78 -20Q-90 20 -74 40L-60 10ZM78 -20Q90 20 74 40L60 10Z" fill="#B9B2AE" />,
  Muka: () => (
    <g>
      <path d="M0 33C-10 26 -26 30 -38 43C-26 45 -14 45 0 40C14 45 26 45 38 43C26 30 10 26 0 33Z" fill="#CFC9C4" />
      <path d="M-24 37Q-12 32 -4 36M24 37Q12 32 4 36" stroke="#F1EDE8" strokeWidth={3.5} strokeLinecap="round" fill="none" />
      <path d="M-60 12l-9 -5M-60 19l-9 1M60 12l9 -5M60 19l9 1" stroke="#875236" strokeWidth={3.5} strokeLinecap="round" />
    </g>
  ),
  Baju: () => (
    <g>
      <path d="M-70 -190H-36Q-42 -120 -66 -104ZM70 -190H36Q42 -120 66 -104Z" fill="#A96F4B" />
      <path d="M-36 -186Q0 -110 36 -186Z" fill="#A96F4B" />
      <path d="M-37 -186Q0 -106 37 -186" stroke="#CFCFD6" strokeWidth={5} fill="none" />
      <path d="M-52 -60Q0 -48 52 -62M-50 -30Q0 -20 50 -32" stroke="#DADAE0" strokeWidth={4} fill="none" strokeLinecap="round" />
    </g>
  ),
  Leher: ({ goyang }) => (
    <g>
      <path d="M-50 -178Q0 -138 50 -178L42 -194Q0 -164 -42 -194Z" fill="#F7D774" />
      <g transform={`translate(36 -172) rotate(${goyang * 1.4})`}>
        <path d="M-15 -8H15L17 84H-15Z" fill="#F7D774" />
        <path d="M-15 52H16.5M-15 66H17" stroke="#E5794B" strokeWidth={7} />
        <path d="M-12 84v9M-4 84v9M4 84v9M12 84v9" stroke="#D9B44C" strokeWidth={4} />
      </g>
      <path d="M-50 -178Q-54 -150 -46 -118H-20Q-22 -146 -26 -164Z" fill="#EBC65C" />
      <path d="M-49 -132H-20" stroke="#E5794B" strokeWidth={7} />
    </g>
  ),
  Bawahan: () => (
    <g>
      <g stroke="#B9A7E0" strokeWidth={5} opacity={0.75} fill="none">
        <path d="M-30 -6L-34 126M6 -4L6 130M38 -8L44 126" />
        <path d="M-50 28Q0 38 50 28M-52 66Q0 76 52 66M-54 104Q0 114 54 104" />
      </g>
      <path d="M-52 -16Q0 -4 52 -16L51 6Q0 18 -51 6Z" fill="#8F7CC4" />
      <path d="M-8 -6q14 -10 24 2q-6 14 -20 10z" fill="#A897D8" />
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
