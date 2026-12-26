import { loadFont } from "@remotion/fonts";
import { Composition, staticFile } from "remotion";
import { Kita } from "./Kita";

for (const f of ["sans", "sans5", "script", "Miring", "mono", "logo"]) {
  loadFont({ family: f, url: staticFile(`fonts/${f.toLowerCase()}.woff2`) });
}

export const Root: React.FC = () => (
  <Composition id="Kita" component={Kita} durationInFrames={1176} fps={30} width={1080} height={1920} />
);
