import { loadFont } from "@remotion/fonts";
import React from "react";
import { Composition, Still, staticFile } from "remotion";
import { Film } from "./Film";
import { DURASI, FPS } from "./naskah";
import { Sampul } from "./Sampul";


const muat = (family: string, weight: string, file: string, style = "normal") => loadFont({ family, weight, style, url: staticFile(`fonts/${file}.woff2`) });
muat("Jakarta", "800", "plus-jakarta-sans-latin-800-normal");
muat("Jakarta", "600", "plus-jakarta-sans-latin-600-normal");
muat("Playfair", "600", "playfair-display-latin-600-italic", "italic");
export const Root: React.FC = () => (
  <>
    <Composition id="Film" component={Film} defaultProps={{ suara: true, musik: true, draf: false }} fps={FPS} durationInFrames={DURASI} width={1080} height={1920} />
    <Still id="Sampul" component={Sampul} defaultProps={{ draf: false }} width={1080} height={1920} />
  </>
);
