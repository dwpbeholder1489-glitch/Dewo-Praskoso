import React from "react";
import { AbsoluteFill } from "remotion";
import { Karakter } from "../seri/Karakter";
import { Latar, TandaSeri } from "../seri/Latar";
import { IlustrasiHarga, LabelHarga } from "../seri/LabelHarga";
import { Objek3D } from "../seri/Objek3D";
import { Subtitle } from "../seri/Subtitle";

/** Contoh gaya untuk disetujui pemilik: 1 gambar 3D dus + karakter + label harga + subtitle. */
export const ContohGaya: React.FC = () => (
  <AbsoluteFill>
    <Latar lantai={1150}>
      <TandaSeri episode="Bagaimana & Mengapa? · Ep 01" />
      <Objek3D nama="dus_tertutup" lebar={720} x={620} y={870} masuk={-60} lantai={0.33} />
      <Karakter peran="pemilik" tinggi={760} tunjukMulai={-60} sudutTunjuk={-14} style={{ position: "absolute", left: 10, top: 440 }} />
      <div style={{ position: "absolute", left: 470, top: 360 }}>
        <LabelHarga judul="1 dus · isi 40 bungkus" harga={100000} catatan="= Rp2.500 per bungkus" mulai={-60} />
      </div>
      <IlustrasiHarga style={{ position: "absolute", left: 80, top: 310 }} />
      <Subtitle potongan={[{ dari: -1, sampai: 99, teks: "Satu dus isi 40 bungkus, harganya *seratus ribu rupiah*." }]} />
    </Latar>
  </AbsoluteFill>
);
