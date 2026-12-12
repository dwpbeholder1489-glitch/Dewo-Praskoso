import React from "react";
import { AbsoluteFill } from "remotion";
import { Latar } from "./alat";
import { Barang, Dompet, Kardus, Keranjang, Label, Meja, Mi, Panci, Rak, Stick, Uap } from "./rig";
import { C } from "./tema";

export const Gaya: React.FC = () => (
  <AbsoluteFill>
    <Latar>
      {(["pede", "datar", "kaget", "senyum", "sedih", "curiga"] as const).map((e, i) => (
        <Mi key={e} x={180 + (i % 3) * 360} y={260 + Math.floor(i / 3) * 360} s={0.72} ekspresi={e} tangan={i === 4 ? "bahu" : i === 1 ? "pinggang" : "none"} pose={i === 5 ? "tq" : "depan"} />
      ))}
      <Stick x={160} y={1280} s={0.8} apron={C.zaitun} rambut pose="bangga" wajah="lebar" />
      <Stick x={420} y={1280} s={0.8} apron={C.abuBiru} pose="scan1" wajah="datar" />
      <Stick x={680} y={1280} s={0.8} pose="ambil" wajah="o" />
      <Stick x={930} y={1280} s={0.8} apron={C.zaitun} rambut pose="angkat" wajah="senyum" />
      <Rak x={270} y={1900} s={0.68} isi={4} harga={<Label harga="Rp2.500" coret="Rp3.000" promo s={0.8} />} />
      <Meja x={780} y={1700} s={0.75} sinar layar="Rp2.500" />
      <Keranjang x={800} y={1800} s={0.5}><Barang x={60} y={60} jenis="kopi" w={70} /><Barang x={150} y={70} jenis="telur" w={70} /></Keranjang>
      <Dompet x={980} y={1500} s={0.5} layu={1} />
      <Kardus x={560} y={1880} s={0.5} tutup={0.5} />
      <Panci x={980} y={1880} s={0.25} />
      <Uap x={980} y={1820} s={0.4} />
    </Latar>
  </AbsoluteFill>
);
