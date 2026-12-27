import { loadFont } from "@remotion/fonts";
import { Composition, Series, staticFile } from "remotion";
import { ADEGAN } from "./adegan";

const huruf: [string, string, string][] = [
  ["Instrument", "instrument.woff2", "400 700"],
  ["Playfair", "pfi.woff2", "400 900"],
  ["Caveat", "caveat.woff2", "700"],
];
for (const [family, file, weight] of huruf) {
  loadFont({ family, url: staticFile("aset/" + file), weight });
}

export const FPS = 30;

const Portofolio: React.FC = () => (
  <Series>
    {ADEGAN.map(({ id, detik, Isi }) => (
      <Series.Sequence key={id} name={id} durationInFrames={detik * FPS}>
        <Isi />
      </Series.Sequence>
    ))}
  </Series>
);

export const Root: React.FC = () => (
  <Composition
    id="Portofolio"
    component={Portofolio}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={ADEGAN.reduce((n, a) => n + a.detik, 0) * FPS}
  />
);
