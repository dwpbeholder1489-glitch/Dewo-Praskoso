import React from "react";
const K = "#2B2438";
/** Kasir alien: (0,0) = telapak kaki, tinggi ±525 satuan. */
export const Alien: React.FC<{ f: number; bicara?: number; lambai?: number; kedip?: number }> = ({ f, bicara = 0, lambai = 1 }) => {
  const k = (f + 9) % 67 < 5 ? 0.12 : 1;
  const g = Math.sin(f * 0.5) * 22 * lambai;
  return (
    <g>
      {[-1, 1].map((s) => <g key={s}><path d={`M${s * 34} -130L${s * 38} -14`} stroke="#22325F" strokeWidth={40} strokeLinecap="round" /><path d={`M${s * 40 - 34} 4q0 -34 36 -34t36 34z`} fill="#1B1C24" /></g>)}
      <path d="M-78 -300Q0 -330 78 -300L92 -120Q0 -96 -92 -120Z" fill="#0A66B2" />
      <path d="M-82 -236Q0 -218 82 -236L86 -204Q0 -186 -86 -204Z" fill="#D81828" /><path d="M-86 -204Q0 -186 86 -204L89 -172Q0 -154 -89 -172Z" fill="#FFCB1F" />
      <path d="M-34 -312L0 -262L34 -312Z" fill="#fff" /><rect x={22} y={-286} width={48} height={26} rx={5} fill="#fff" /><text x={46} y={-267} fontFamily="Jakarta" fontWeight={800} fontSize={18} textAnchor="middle" fill={K}>ZORP</text>
      <path d={`M-78 -286Q-150 -240 -128 -176`} stroke="#0A66B2" strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={-126} cy={-164} r={24} fill="#8EDB6A" />
      <g transform={`rotate(${g} 78 -286)`}><path d="M78 -286Q150 -320 146 -396" stroke="#0A66B2" strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M146 -410L128 -452M146 -410L148 -462M146 -410L170 -450" stroke="#8EDB6A" strokeWidth={17} strokeLinecap="round" /><circle cx={146} cy={-410} r={25} fill="#8EDB6A" /></g>
      <g transform={`translate(0 -318) rotate(${Math.sin(f * 0.17) * 4})`}>
        <path d="M0 6C-70 6 -124 -70 -118 -134C-112 -204 -60 -232 0 -232S112 -204 118 -134C124 -70 70 6 0 6Z" fill="#8EDB6A" />
        <path d="M-96 -170Q-74 -214 -26 -219" stroke="#D6FFB8" strokeWidth={13} fill="none" strokeLinecap="round" />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 50} -108) rotate(${s * -22})`}><ellipse rx={33} ry={46 * k} fill={K} />{k > 0.5 ? <><ellipse cx={8} cy={-16} rx={11} ry={14} fill="#fff" /><circle cx={-9} cy={15} r={5} fill="#fff" opacity={0.8} /></> : null}</g>)}
        <path d={`M-26 -36Q0 ${-22 + bicara * 14} 26 -36Q14 ${-14 + bicara * 30} 0 ${-14 + bicara * 30}T-26 -36Z`} fill={K} />
        {[-1, 1].map((s) => <g key={s}><path d={`M${s * 46} -248Q${s * 56} -290 ${s * 74 + Math.sin(f * 0.3 + s) * 7} -304`} stroke="#6DB94C" strokeWidth={9} fill="none" /><circle cx={s * 74 + Math.sin(f * 0.3 + s) * 7} cy={-308} r={14} fill="#FFCB1F" /></g>)}
        <path d="M-92 -192Q-84 -262 0 -264T92 -192Q0 -222 -92 -192Z" fill="#0A66B2" /><path d="M-96 -190Q0 -226 96 -190Q128 -178 124 -166Q0 -204 -96 -178Z" fill="#D81828" /><path d="M-90 -200Q0 -234 90 -200L91 -193Q0 -226 -92 -192Z" fill="#FFCB1F" />
      </g>
    </g>
  );
};
export const Helm: React.FC = () => (
  <g>
    <ellipse cx={0} cy={-262} rx={226} ry={236} fill="#BFE9FF" opacity={0.16} /><ellipse cx={0} cy={-262} rx={226} ry={236} fill="none" stroke="#EAF8FF" strokeWidth={9} opacity={0.75} />
    <path d="M-168 -350Q-130 -452 -28 -474" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} /><path d="M176 -190Q160 -130 118 -94" stroke="#fff" strokeWidth={11} fill="none" strokeLinecap="round" opacity={0.5} />
    <path d="M-122 -60Q0 -18 122 -60L116 -30Q0 12 -116 -30Z" fill="#E9ECF2" /><circle cx={0} cy={-24} r={9} fill="#D81828" />
  </g>
);
