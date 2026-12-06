import React from "react";

/** Ikon garis sederhana buatan sendiri (viewBox 24×24), tanpa pustaka/merek pihak lain. */
const P: Record<string, React.ReactNode> = {
  palet: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2s-.8-1.6-.8-2.6c0-1.2 1-2 2.2-2H17a4 4 0 0 0 4-4c0-4.1-4-7.4-9-7.4Z" />
      <circle cx="7.5" cy="11" r="1.2" /><circle cx="10" cy="7" r="1.2" /><circle cx="15" cy="7.5" r="1.2" />
    </>
  ),
  koleksi: (
    <>
      <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
      <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
    </>
  ),
  chat: (
    <>
      <path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
      <path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3" />
    </>
  ),
  bintang: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7Z" />,
  jam: (
    <>
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" />
    </>
  ),
  hati: <path d="M12 20s-7.5-4.6-9-9.2C2 7.6 4 5 6.8 5c2 0 3.6 1.2 5.2 3 1.6-1.8 3.2-3 5.2-3C20 5 22 7.6 21 10.8 19.5 15.4 12 20 12 20Z" />,
  orang: (
    <>
      <circle cx="12" cy="8" r="4" /><path d="M4 21c.6-4.2 4-6.5 8-6.5s7.4 2.3 8 6.5" />
    </>
  ),
  senyum: (
    <>
      <circle cx="12" cy="12" r="9" /><path d="M8 14.5c1 1.4 2.4 2 4 2s3-.6 4-2" /><path d="M9 9.5h.01M15 9.5h.01" />
    </>
  ),
  stik: (
    <>
      <path d="M7 8h10a5 5 0 0 1 4.8 6.3l-.6 2.4a2.3 2.3 0 0 1-4 .8L15.5 16h-7l-1.7 1.5a2.3 2.3 0 0 1-4-.8l-.6-2.4A5 5 0 0 1 7 8Z" />
      <path d="M8 11v3M6.5 12.5h3M15.5 12h.01M17.5 13.5h.01" />
    </>
  ),
  mangkuk: (
    <>
      <path d="M3 11h18a9 9 0 0 1-18 0Z" /><path d="M8 7c0-1.5 1-1.5 1-3M12 7c0-1.5 1-1.5 1-3M16 7c0-1.5 1-1.5 1-3" />
    </>
  ),
  sepatu: <path d="M3 17V8l5 2 3 3 7 1.5c2 .4 3 1.6 3 3.5H3Z M3 20h18" />,
  koin: (
    <>
      <circle cx="12" cy="12" r="9" /><path d="M14.8 9.2C14.2 8.4 13.2 8 12 8c-1.7 0-3 .9-3 2s1.3 1.6 3 2 3 .9 3 2-1.3 2-3 2c-1.3 0-2.4-.5-3-1.4M12 6.5v11" />
    </>
  ),
  struk: (
    <>
      <path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21Z" /><path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  keranjang: (
    <>
      <path d="M3 5h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.4-1.1L21 8H6" />
      <circle cx="9.5" cy="20" r="1.3" /><circle cx="17" cy="20" r="1.3" />
    </>
  ),
  kotak: (
    <>
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z" /><path d="m4 7.5 8 4.5 8-4.5M12 12v9" />
    </>
  ),
  kalender: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
  megafon: (
    <>
      <path d="M3 10v4h3l7 4V6l-7 4H3Z" /><path d="M17 9a4 4 0 0 1 0 6M6 14l1 5h2.5l-1-4.4" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" />
    </>
  ),
  ulang: (
    <>
      <path d="M20 11a8 8 0 0 0-14.5-4.5L3 9" /><path d="M3 4v5h5M4 13a8 8 0 0 0 14.5 4.5L21 15" /><path d="M21 20v-5h-5" />
    </>
  ),
  tanya: (
    <>
      <circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01" />
    </>
  ),
  pabrik: (
    <>
      <path d="M3 21V10l5 3V10l5 3V5h4l1 16Z" /><path d="M3 21h18" />
    </>
  ),
  bahan: (
    <>
      <path d="M4 7h16v12H4Z" /><path d="M4 7l2-3h12l2 3M9 11h6" />
    </>
  ),
  centang: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  silang: <path d="M6 6l12 12M18 6 6 18" />,
};

export type NamaIkon = keyof typeof P;

export const Ikon: React.FC<{ nama: NamaIkon | string; ukuran?: number; warna?: string; tebal?: number; style?: React.CSSProperties }> = ({
  nama,
  ukuran = 48,
  warna = "currentColor",
  tebal = 2,
  style,
}) => (
  <svg width={ukuran} height={ukuran} viewBox="0 0 24 24" fill="none" stroke={warna} strokeWidth={tebal} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {P[nama]}
  </svg>
);
