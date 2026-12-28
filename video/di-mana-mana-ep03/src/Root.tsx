import { loadFont } from "@remotion/fonts";
import React from "react";
import { Still, staticFile } from "remotion";
import { Contoh, Gaya } from "./Gaya";

loadFont({ family: "Jakarta", weight: "800", url: staticFile("fonts/plus-jakarta-sans-latin-800-normal.woff2") });
const A: Contoh = { plat: "plat/utama.png", x: 700, y: 1492, s: 0.86, mood: "pikir", lihat: -0.7, kiri: [-215, 95], kanan: [120, 118], miring: -3, pantul: false, judul: ["kenapa ada", "DI MANA-MANA?"], ty: 118, besar: 112 };
const B: Contoh = { plat: "plat/rendah.png", x: 380, y: 1690, s: 1.3, mood: "kaget", lihat: 0.6, kiri: [-190, -150], kanan: [190, -150], miring: 4, pantul: false, judul: ["ini minimarket, apa", "PENJAJAHAN BUMI?"], ty: 210, besar: 100 };
export const Root: React.FC = () => (
  <>
    <Still id="GayaA" component={Gaya} defaultProps={A} width={1080} height={1920} />
    <Still id="GayaB" component={Gaya} defaultProps={B} width={1080} height={1920} />
  </>
);
