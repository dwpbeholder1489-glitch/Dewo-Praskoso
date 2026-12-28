import { loadFont } from "@remotion/fonts";
import React from "react";
import { Composition, staticFile } from "remotion";
import { Film } from "./Film";
import { Sampul } from "./Sampul";
import { DURASI, FPS } from "./naskah";

const muat = (family: string, weight: string, file: string, style = "normal") => loadFont({ family, weight, style, url: staticFile(`fonts/${file}.woff2`) });
muat("Jakarta", "800", "plus-jakarta-sans-latin-800-normal");
muat("Jakarta", "600", "plus-jakarta-sans-latin-600-normal");
muat("Playfair", "600", "playfair-display-latin-600-italic", "italic");

export const Root: React.FC = () => (
  <>
    <Composition id="Gambar" component={Film} defaultProps={{ suara: false, musik: false }} fps={FPS} durationInFrames={DURASI} width={1080} height={1920} />
    <Composition id="Film" component={Film} defaultProps={{ suara: true, musik: true }} fps={FPS} durationInFrames={DURASI} width={1080} height={1920} />
    <Composition id="Sampul" component={Sampul} fps={FPS} durationInFrames={DURASI} width={1080} height={1920} />
  </>
);
