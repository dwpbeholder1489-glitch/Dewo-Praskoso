import React from "react";
import { Composition } from "remotion";
import { DURASI_DETIK, Ep01 } from "./ep01/Ep01";
import { muatFont, VIDEO } from "./seri/tema";

muatFont();

export const RemotionRoot: React.FC = () => (
  <Composition id="TernyataEp01" component={Ep01} durationInFrames={DURASI_DETIK * VIDEO.fps} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
