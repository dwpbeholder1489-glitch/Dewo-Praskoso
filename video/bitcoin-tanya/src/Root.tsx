import { loadFont } from "@remotion/fonts";
import { Composition, staticFile } from "remotion";
import { UjiGaya } from "./UjiGaya";
import { DURASI } from "./waktu";

const muat = (family: string, weight: string, file: string, style = "normal") =>
  loadFont({ family, weight, style, url: staticFile(`fonts/${file}.woff2`) });
muat("Jakarta", "800", "plus-jakarta-sans-latin-800-normal");
muat("Jakarta", "600", "plus-jakarta-sans-latin-600-normal");
muat("Playfair", "600", "playfair-display-latin-600-italic", "italic");

export const Root = () => (
  <Composition
    id="UjiGaya"
    component={UjiGaya}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={DURASI}
  />
);
