import { loadFont } from "@remotion/fonts";
import React from "react";
import { Composition, staticFile, Still } from "remotion";
import { KartuTokoh, Pelanggan } from "./Kartu";
import { Film, Gambar } from "./Film";
import { DURASI as LAMA } from "./naskah";
import { DURASI, Keluarga, UjiGerak } from "./UjiGerak";

const muat = (family: string, weight: string, file: string, style = "normal") => loadFont({ family, weight, style, url: staticFile(`fonts/${file}.woff2`) });
muat("Jakarta", "800", "plus-jakarta-sans-latin-800-normal");
muat("Jakarta", "600", "plus-jakarta-sans-latin-600-normal");
muat("Playfair", "600", "playfair-display-latin-600-italic", "italic");

const U = { width: 1080, height: 1920 };
export const Root: React.FC = () => (
  <>
    <Composition id="Gambar" component={Gambar} fps={30} durationInFrames={LAMA} {...U} />
    <Composition id="Film" component={Film} fps={30} durationInFrames={LAMA} defaultProps={{ musik: true }} {...U} />
    <Composition id="UjiGerak" component={UjiGerak} fps={30} durationInFrames={DURASI} {...U} />
    <Still id="Keluarga" component={Keluarga} {...U} />
    <Still id="Narator" component={KartuTokoh} defaultProps={{ siapa: "narator" as const }} {...U} />
    <Still id="Kamu" component={KartuTokoh} defaultProps={{ siapa: "kamu" as const }} {...U} />
    <Still id="Tetangga" component={KartuTokoh} defaultProps={{ siapa: "tetangga" as const }} {...U} />
    <Still id="TukangEs" component={KartuTokoh} defaultProps={{ siapa: "es" as const }} {...U} />
    <Still id="Pelanggan" component={Pelanggan} {...U} />
  </>
);
